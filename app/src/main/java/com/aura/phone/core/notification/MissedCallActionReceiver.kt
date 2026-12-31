package com.aura.phone.core.notification

import android.app.NotificationManager
import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import com.aura.phone.AuraApplication
import com.aura.phone.core.telecom.CallAction
import com.aura.phone.core.telecom.CallActionResult
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.launch
import kotlinx.coroutines.withTimeoutOrNull

/** Non-exported receiver for missed-call notification actions so external apps cannot place calls. */
class MissedCallActionReceiver : BroadcastReceiver() {

    private val scope = CoroutineScope(SupervisorJob() + Dispatchers.IO)

    override fun onReceive(context: Context, intent: Intent) {
        val app = context.applicationContext as? AuraApplication ?: return
        val number = intent.getStringExtra(MissedCallReceiver.EXTRA_NUMBER) ?: return
        val notificationId = intent.getIntExtra(MissedCallReceiver.EXTRA_NOTIFICATION_ID, 0)

        if (notificationId != 0) {
            val notificationManager = context.getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager
            notificationManager.cancel(notificationId)
        }

        when (intent.action) {
            MissedCallReceiver.ACTION_CALLBACK_MISSED -> {
                if (number.isBlank()) return
                val pendingResult = goAsync()
                scope.launch {
                    try {
                        withTimeoutOrNull(8_000L) {
                            val result = app.callActionDispatcher.dispatch(
                                CallAction.PlaceCall(number = number)
                            )
                            if (result is CallActionResult.Rejected) {
                                app.telecomController.openSystemDialer(number)
                            }
                        }
                    } finally {
                        pendingResult.finish()
                    }
                }
            }
            MissedCallReceiver.ACTION_DISMISS_MISSED -> {
                MissedCallReceiver.clearPersistedMissedSignature(context)
            }
        }
    }
}
