package com.aura.phone.core.notification

import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.os.SystemClock
import android.telecom.TelecomManager
import androidx.core.content.edit
import com.aura.phone.AuraApplication
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.launch
import kotlinx.coroutines.withTimeoutOrNull

/** Exported receiver strictly for Android Telecom's SHOW_MISSED_CALLS_NOTIFICATION broadcast. */
class MissedCallReceiver : BroadcastReceiver() {

    companion object {
        const val ACTION_CALLBACK_MISSED = "com.aura.phone.ACTION_CALLBACK_MISSED"
        const val ACTION_DISMISS_MISSED = "com.aura.phone.ACTION_DISMISS_MISSED"
        const val EXTRA_NUMBER = "extra_number"
        const val EXTRA_NOTIFICATION_ID = "extra_notif_id"
        private const val PREFS_NAME = "aura_missed_call_dedup"
        private const val KEY_LAST_SIGNATURE = "last_missed_signature"
        private const val KEY_LAST_BOOT_COUNT = "last_boot_count"

        internal fun clearPersistedMissedSignature(context: Context) {
            context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE).edit {
                remove(KEY_LAST_SIGNATURE)
            }
        }
    }

    private val scope = CoroutineScope(SupervisorJob() + Dispatchers.IO)

    override fun onReceive(context: Context, intent: Intent) {
        if (intent.action != TelecomManager.ACTION_SHOW_MISSED_CALLS_NOTIFICATION) return
        val app = context.applicationContext as? AuraApplication ?: return

        val count = intent.getIntExtra(TelecomManager.EXTRA_NOTIFICATION_COUNT, 0)
        val number = intent.getStringExtra(TelecomManager.EXTRA_NOTIFICATION_PHONE_NUMBER).orEmpty()
        if (count <= 0) {
            app.callNotificationManager.cancelAllMissedCallNotifications()
            clearPersistedMissedSignature(context)
            return
        }

        // Guard against Android Telecom replaying historical missed calls immediately after boot
        // with an identical count+number signature when the device already saw them before reboot.
        val prefs = context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
        val bootCount = android.provider.Settings.Global.getInt(
            context.contentResolver,
            android.provider.Settings.Global.BOOT_COUNT,
            -1
        )
        val signature = "$count|${number.trim()}"
        val prevSignature = prefs.getString(KEY_LAST_SIGNATURE, null)
        val prevBoot = prefs.getInt(KEY_LAST_BOOT_COUNT, -1)
        val uptimeMs = SystemClock.elapsedRealtime()
        if (bootCount != -1 && prevBoot != -1 && bootCount != prevBoot && signature == prevSignature && uptimeMs < 180_000L) {
            return
        }
        prefs.edit {
            putString(KEY_LAST_SIGNATURE, signature)
            putInt(KEY_LAST_BOOT_COUNT, bootCount)
        }

        val pendingResult = goAsync()
        scope.launch {
            try {
                withTimeoutOrNull(6_000L) {
                    val resolvedName = if (number.isNotBlank()) {
                        app.contactsRepository.findContactNameByNumber(number) ?: number
                    } else {
                        "Unknown Caller"
                    }
                    app.callNotificationManager.showMissedCallNotification(
                        number = number,
                        displayName = resolvedName,
                        count = count
                    )
                }
            } finally {
                pendingResult.finish()
            }
        }
    }
}
