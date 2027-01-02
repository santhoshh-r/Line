package com.aura.phone.core.permissions

import android.Manifest.permission.READ_CALL_LOG
import android.Manifest.permission.WRITE_CALL_LOG
import android.content.Context
import android.content.pm.PackageManager
import androidx.core.content.ContextCompat

// Android permission grants can outlive the dialer role.
internal fun Array<String>.allowedForDialerRole(held: Boolean): Array<String> =
    if (held) this else filterNot { it == READ_CALL_LOG || it == WRITE_CALL_LOG }.toTypedArray()

internal fun Context.canReadCallLog(): Boolean =
    RoleManagerHelper(this).isDefaultDialer() &&
        ContextCompat.checkSelfPermission(this, READ_CALL_LOG) == PackageManager.PERMISSION_GRANTED

internal fun Context.canWriteCallLog(): Boolean =
    RoleManagerHelper(this).isDefaultDialer() &&
        ContextCompat.checkSelfPermission(this, WRITE_CALL_LOG) == PackageManager.PERMISSION_GRANTED
