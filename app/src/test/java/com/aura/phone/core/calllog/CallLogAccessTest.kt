package com.aura.phone.core.calllog

import android.Manifest.permission.READ_CALL_LOG
import android.Manifest.permission.READ_CONTACTS
import android.Manifest.permission.WRITE_CALL_LOG
import android.app.role.RoleManager
import android.content.Context
import android.content.pm.PackageManager
import com.aura.phone.core.permissions.allowedForDialerRole
import com.aura.phone.core.permissions.canReadCallLog
import com.aura.phone.core.permissions.canWriteCallLog
import io.mockk.every
import io.mockk.mockk
import io.mockk.verify
import kotlinx.coroutines.test.runTest
import org.junit.Assert.*
import org.junit.Test

internal fun Context.stubDefaultDialer() {
    val roles = mockk<RoleManager>()
    every { getSystemService(RoleManager::class.java) } returns roles
    every { roles.isRoleHeld(RoleManager.ROLE_DIALER) } returns true
}

class CallLogAccessTest {
    @Test
    fun deniedRoleStillAllowsContactsButExcludesBothLogPermissions() {
        val permissions = arrayOf(READ_CALL_LOG, READ_CONTACTS, WRITE_CALL_LOG)
        assertArrayEquals(arrayOf(READ_CONTACTS), permissions.allowedForDialerRole(false))
        assertArrayEquals(permissions, permissions.allowedForDialerRole(true))
    }

    @Test
    fun losingRoleBlocksProviderEvenWithGrants() = runTest {
        val context = mockk<Context>(relaxed = true)
        val roles = mockk<RoleManager>()
        var held = true
        every { context.getSystemService(RoleManager::class.java) } returns roles
        every { roles.isRoleHeld(RoleManager.ROLE_DIALER) } answers { held }
        every { context.checkPermission(any(), any(), any()) } returns PackageManager.PERMISSION_GRANTED
        assertTrue(context.canReadCallLog())
        assertTrue(context.canWriteCallLog())
        held = false
        assertFalse(context.canReadCallLog())
        assertFalse(context.canWriteCallLog())
        val repo = SystemCallLogRepository(context)
        assertFalse(repo.deleteCall(1L))
        assertFalse(repo.deleteCalls(listOf(1L, 2L)))
        assertTrue(repo.getCallsForNumbers(listOf("123")).isEmpty())
        assertEquals(CallStatisticsLoadState.PermissionDenied, queryRawCallStatistics(context))
        verify(exactly = 0) { context.contentResolver }
    }
}
