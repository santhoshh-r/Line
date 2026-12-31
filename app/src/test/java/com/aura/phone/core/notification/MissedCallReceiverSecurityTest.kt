package com.aura.phone.core.notification

import android.content.Context
import android.content.Intent
import io.mockk.every
import io.mockk.mockk
import io.mockk.verify
import org.junit.Test

class MissedCallReceiverSecurityTest {

    @Test
    fun exportedReceiverIgnoresCallbackAndDismissActions() {
        val context = mockk<Context>(relaxed = true)
        val receiver = MissedCallReceiver()

        val callbackIntent = mockk<Intent>(relaxed = true)
        every { callbackIntent.action } returns MissedCallReceiver.ACTION_CALLBACK_MISSED
        receiver.onReceive(context, callbackIntent)

        val dismissIntent = mockk<Intent>(relaxed = true)
        every { dismissIntent.action } returns MissedCallReceiver.ACTION_DISMISS_MISSED
        receiver.onReceive(context, dismissIntent)

        verify(exactly = 0) { context.applicationContext }
    }
}
