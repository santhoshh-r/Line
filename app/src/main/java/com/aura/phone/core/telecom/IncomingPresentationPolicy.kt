package com.aura.phone.core.telecom

/**
 * Best-effort classification of the active foreground UI context at the moment an
 * incoming call is evaluated.
 */
enum class ForegroundAppContext {
    HOME_LAUNCHER,
    DIALER_APP,
    OTHER_APP,
    UNKNOWN
}

/**
 * Deterministic three-mode (+ safe fallback) decision for how an incoming call
 * should be presented right now.
 */
enum class IncomingPresentationDecision {
    LOCKED_FULLSCREEN,
    UNLOCKED_HOME_FULLSCREEN,
    FOREGROUND_BANNER,
    SAFE_NOTIFICATION_FALLBACK
}

/**
 * Concrete banner host when [IncomingPresentationDecision] does not launch
 * full-screen [com.aura.phone.ui.call.CallActivity].
 */
enum class IncomingBannerTarget {
    NONE,
    APP_COMPOSE_BANNER,
    SYSTEM_NOTIFICATION_BANNER
}

data class IncomingPresentationPlan(
    val decision: IncomingPresentationDecision,
    val foregroundContext: ForegroundAppContext,
    val bannerTarget: IncomingBannerTarget,
    val useFullScreenIntent: Boolean,
    val reason: String
)

fun interface ForegroundContextDetector {
    fun detectForegroundContext(): ForegroundAppContext
}

internal data class UsageActivitySample(
    val packageName: String,
    val eventType: Int,
    val timeStampMillis: Long
)

/**
 * Pure heuristic classifier over recent Android [UsageEvents] samples.
 * Evaluated strictly on demand and fails safe to [ForegroundAppContext.UNKNOWN]
 * whenever timestamps are stale, ambiguous, or belong to SystemUI overlays.
 */
internal fun classifyUsageEvents(
    samples: Sequence<UsageActivitySample>,
    selfPackageName: String,
    homeLauncherPackages: Set<String>,
    nowMillis: Long,
    maxStaleAgeMs: Long = DEFAULT_USAGE_STALE_MS
): ForegroundAppContext {
    var latestResumedPackage: String? = null
    var latestResumedAt = -1L

    for (sample in samples) {
        val pkg = sample.packageName.trim()
        if (pkg.isEmpty()) continue
        when (sample.eventType) {
            USAGE_EVENT_ACTIVITY_RESUMED -> {
                if (sample.timeStampMillis >= latestResumedAt) {
                    latestResumedAt = sample.timeStampMillis
                    latestResumedPackage = pkg
                }
            }
            USAGE_EVENT_ACTIVITY_PAUSED,
            USAGE_EVENT_ACTIVITY_STOPPED -> {
                if (pkg == latestResumedPackage && sample.timeStampMillis >= latestResumedAt) {
                    latestResumedPackage = null
                }
            }
        }
    }

    val activePackage = latestResumedPackage ?: return ForegroundAppContext.UNKNOWN
    if (latestResumedAt <= 0L || (nowMillis - latestResumedAt) > maxStaleAgeMs) {
        return ForegroundAppContext.UNKNOWN
    }
    if (activePackage == SYSTEM_UI_PACKAGE || activePackage.startsWith("$SYSTEM_UI_PACKAGE.")) {
        return ForegroundAppContext.UNKNOWN
    }
    return when {
        activePackage == selfPackageName -> ForegroundAppContext.DIALER_APP
        activePackage in homeLauncherPackages -> ForegroundAppContext.HOME_LAUNCHER
        else -> ForegroundAppContext.OTHER_APP
    }
}

/**
 * Pure presentation policy mapping device lock state, interactivity, optional
 * foreground app context, and OS FSI capability into a single incoming call decision.
 */
fun classifyIncomingPresentation(
    isDeviceLocked: Boolean,
    isScreenInteractive: Boolean,
    isDialerInForeground: Boolean,
    canUseFullScreenIntent: Boolean,
    hasActiveFullScreenCall: Boolean = false,
    detectedForegroundContext: ForegroundAppContext = ForegroundAppContext.UNKNOWN
): IncomingPresentationPlan {
    val resolvedContext = when {
        isDialerInForeground -> ForegroundAppContext.DIALER_APP
        else -> detectedForegroundContext
    }

    if (isDeviceLocked || !isScreenInteractive) {
        return if (canUseFullScreenIntent) {
            IncomingPresentationPlan(
                decision = IncomingPresentationDecision.LOCKED_FULLSCREEN,
                foregroundContext = resolvedContext,
                bannerTarget = IncomingBannerTarget.NONE,
                useFullScreenIntent = true,
                reason = "locked_or_screen_off"
            )
        } else {
            IncomingPresentationPlan(
                decision = IncomingPresentationDecision.SAFE_NOTIFICATION_FALLBACK,
                foregroundContext = resolvedContext,
                bannerTarget = IncomingBannerTarget.SYSTEM_NOTIFICATION_BANNER,
                useFullScreenIntent = false,
                reason = "locked_fsi_denied_fallback"
            )
        }
    }

    if (hasActiveFullScreenCall) {
        return IncomingPresentationPlan(
            decision = IncomingPresentationDecision.UNLOCKED_HOME_FULLSCREEN,
            foregroundContext = resolvedContext,
            bannerTarget = IncomingBannerTarget.NONE,
            useFullScreenIntent = false,
            reason = "active_call_waiting_fullscreen"
        )
    }

    if (isDialerInForeground) {
        return IncomingPresentationPlan(
            decision = IncomingPresentationDecision.FOREGROUND_BANNER,
            foregroundContext = ForegroundAppContext.DIALER_APP,
            bannerTarget = IncomingBannerTarget.APP_COMPOSE_BANNER,
            useFullScreenIntent = false,
            reason = "dialer_foreground_in_app_banner"
        )
    }

    return when (resolvedContext) {
        ForegroundAppContext.HOME_LAUNCHER -> {
            if (canUseFullScreenIntent) {
                IncomingPresentationPlan(
                    decision = IncomingPresentationDecision.UNLOCKED_HOME_FULLSCREEN,
                    foregroundContext = ForegroundAppContext.HOME_LAUNCHER,
                    bannerTarget = IncomingBannerTarget.NONE,
                    useFullScreenIntent = true,
                    reason = "unlocked_home_launcher_fullscreen"
                )
            } else {
                IncomingPresentationPlan(
                    decision = IncomingPresentationDecision.SAFE_NOTIFICATION_FALLBACK,
                    foregroundContext = ForegroundAppContext.HOME_LAUNCHER,
                    bannerTarget = IncomingBannerTarget.SYSTEM_NOTIFICATION_BANNER,
                    useFullScreenIntent = false,
                    reason = "unlocked_home_fsi_denied_fallback"
                )
            }
        }
        ForegroundAppContext.OTHER_APP -> IncomingPresentationPlan(
            decision = IncomingPresentationDecision.FOREGROUND_BANNER,
            foregroundContext = ForegroundAppContext.OTHER_APP,
            bannerTarget = IncomingBannerTarget.SYSTEM_NOTIFICATION_BANNER,
            useFullScreenIntent = false,
            reason = "unlocked_other_app_banner"
        )
        ForegroundAppContext.DIALER_APP,
        ForegroundAppContext.UNKNOWN -> IncomingPresentationPlan(
            decision = IncomingPresentationDecision.SAFE_NOTIFICATION_FALLBACK,
            foregroundContext = resolvedContext,
            bannerTarget = IncomingBannerTarget.SYSTEM_NOTIFICATION_BANNER,
            useFullScreenIntent = false,
            reason = "unlocked_context_uncertain_fallback"
        )
    }
}

private const val SYSTEM_UI_PACKAGE = "com.android.systemui"
private const val DEFAULT_USAGE_STALE_MS = 5 * 60_000L
private const val USAGE_EVENT_ACTIVITY_RESUMED = 1
private const val USAGE_EVENT_ACTIVITY_PAUSED = 2
private const val USAGE_EVENT_ACTIVITY_STOPPED = 23
