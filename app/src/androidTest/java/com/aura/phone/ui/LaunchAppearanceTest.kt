package com.aura.phone.ui

import android.content.Intent
import android.graphics.Bitmap
import android.graphics.drawable.AdaptiveIconDrawable
import android.os.Build
import androidx.activity.ComponentActivity
import androidx.compose.ui.test.junit4.createAndroidComposeRule
import androidx.core.graphics.drawable.toBitmap
import androidx.test.platform.app.InstrumentationRegistry
import com.aura.phone.core.designsystem.theme.ThemeMode
import androidx.compose.ui.test.assertIsEnabled
import androidx.compose.ui.test.assertIsNotEnabled
import androidx.compose.ui.test.assertIsSelected
import androidx.compose.ui.test.onNodeWithContentDescription
import androidx.compose.ui.test.onNodeWithText
import androidx.compose.ui.test.performClick
import androidx.compose.ui.test.performScrollTo
import com.aura.phone.core.designsystem.theme.AuraTheme
import com.aura.phone.core.settings.AppIconShape
import com.aura.phone.ui.settings.IconShapeDialog
import com.aura.phone.core.settings.LocalSettingsRepository
import java.io.File
import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Rule
import org.junit.Test

class LaunchAppearanceTest {
    @get:Rule val rule = createAndroidComposeRule<ComponentActivity>()

    @Test
    fun previewChangesImmediatelyAndOnlyApplyCommits() {
        var saved: AppIconShape? = null
        var cancelled = false
        rule.setContent {
            AuraTheme(themeMode = ThemeMode.ARCTIC_GLOW) {
                IconShapeDialog(ThemeMode.ARCTIC_GLOW, AppIconShape.SYSTEM_DEFAULT, { cancelled = true }) {
                    saved = it
                }
            }
        }
        rule.onNodeWithText("Apply").assertIsNotEnabled()
        for (shape in AppIconShape.entries) {
            rule.onNodeWithText(shape.label).performScrollTo().performClick().assertIsSelected()
            rule.onNodeWithContentDescription("Preview of ${shape.label}").assertExists()
            rule.runOnIdle { assertEquals(null, saved) }
        }
        rule.onNodeWithText("Cancel").performClick()
        rule.runOnIdle {
            assertTrue(cancelled)
            assertEquals(null, saved)
        }
        rule.onNodeWithText("Apply").assertIsEnabled().performClick()
        rule.runOnIdle { assertEquals(AppIconShape.ROUNDED_HEXAGON, saved) }
    }

    @Test
    fun switchesLauncherWithoutChangingDialerAndRestoresSavedTheme() {
        val context = rule.activity
        val pm = context.packageManager
        val original = LocalSettingsRepository(context)
        val launcher = Intent(Intent.ACTION_MAIN).addCategory(Intent.CATEGORY_LAUNCHER)
            .setPackage(context.packageName)
        val dial = Intent(Intent.ACTION_DIAL).setPackage(context.packageName)
        val images = mutableMapOf<Pair<ThemeMode, AppIconShape>, Bitmap>()
        try {
            val combinations = ThemeMode.entries.flatMap { mode -> AppIconShape.entries.map { mode to it } }
            assertEquals(49, combinations.size)
            for ((mode, shape) in combinations + combinations.first()) {
                rule.runOnUiThread { context.applyLaunchAppearance(mode, shape) }
                val appearance = mode.launchAppearance
                val entry = pm.queryIntentActivities(launcher, 0).single().activityInfo
                assertEquals(appearance.component(context, shape).className, entry.name)
                assertEquals(LauncherActivity::class.java.name, entry.targetActivity)
                assertEquals(MainActivity::class.java.name, pm.resolveActivity(dial, 0)?.activityInfo?.name)
                assertEquals(mode.launchIcon(shape), entry.iconResource)
                val icon = entry.loadIcon(pm)
                assertEquals(shape == AppIconShape.SYSTEM_DEFAULT, icon is AdaptiveIconDrawable)
                val bitmap = icon.toBitmap(192, 192)
                // The system mask may match a custom shape. Compare the foreground independently.
                val reference = images[mode to AppIconShape.SYSTEM_DEFAULT] ?: bitmap
                var differences = 0
                for (y in 0 until 192) for (x in 0 until 192) {
                    fun ink(image: Bitmap) = (image.getPixel(x, y) shr 16 and 255) > 64
                    if (ink(reference) != ink(bitmap)) differences++
                }
                // Allow slight differences in edge antialiasing between framework renderers.
                assertTrue("$mode $shape mark changed by $differences pixels", differences < 200)
                if (shape != AppIconShape.SYSTEM_DEFAULT) {
                    assertEquals(0, bitmap.getPixel(0, 0) ushr 24)
                    for ((x, y) in listOf(96 to 0, 96 to 191, 0 to 96, 191 to 96)) {
                        assertTrue("$mode $shape edge", bitmap.getPixel(x, y) ushr 24 > 127)
                    }
                }
                if (shape == AppIconShape.TEARDROP) {
                    assertEquals(0, bitmap.getPixel(180, 12) ushr 24)
                    assertEquals(255, bitmap.getPixel(180, 180) ushr 24)
                }
                if (images.size < combinations.size) {
                    assertTrue(images.none { (key, image) ->
                        (key.first != mode || key.second != AppIconShape.SYSTEM_DEFAULT) && image.sameAs(bitmap)
                    })
                    images[mode to shape] = bitmap
                } else {
                    assertTrue(images.getValue(mode to shape).sameAs(bitmap))
                }

                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
                    val theme = context.resources.newTheme().apply {
                        applyStyle(if (mode.isOled) appearance.splash else context.applicationInfo.theme, true)
                    }
                    val iconAttr = android.util.TypedValue()
                    assertTrue(theme.resolveAttribute(android.R.attr.windowSplashScreenAnimatedIcon, iconAttr, true))
                    assertEquals(appearance.mark, iconAttr.resourceId)
                }
                if (InstrumentationRegistry.getArguments().getString("capturePrefix") != null) {
                    val dir = File(context.getExternalFilesDir(null), "launch").apply { mkdirs() }
                    File(dir, "${mode}_$shape.png").outputStream().use {
                        bitmap.compress(Bitmap.CompressFormat.PNG, 100, it)
                    }
                }
            }
        } finally {
            rule.runOnUiThread { context.applyLaunchAppearance(original.currentTheme, original.currentIconShape) }
        }
    }
}
