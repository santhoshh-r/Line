package com.aura.phone.ui.contacts

import android.Manifest
import android.content.ContentUris
import android.provider.ContactsContract
import androidx.test.ext.junit.runners.AndroidJUnit4
import androidx.test.platform.app.InstrumentationRegistry
import com.aura.phone.core.contacts.*
import org.junit.Assert.*
import org.junit.Test
import org.junit.runner.RunWith

@RunWith(AndroidJUnit4::class)
class IndiaContactWriteTest {
    @Test fun duplicateWritesAreRejectedWithoutChangingTheOriginal() {
        val instrumentation = InstrumentationRegistry.getInstrumentation()
        val context = instrumentation.targetContext
        for (permission in listOf(Manifest.permission.READ_CONTACTS, Manifest.permission.WRITE_CONTACTS)) {
            instrumentation.uiAutomation.grantRuntimePermission(context.packageName, permission)
        }
        val writes = ContactWriteOperations
        val suffix = kotlin.random.Random.nextInt(10000000, 99999999)
        val number = "98" + suffix
        val other = "87" + suffix
        val rawIds = mutableListOf<Long>()
        fun create(name: String, phone: String): EditableContactDraft {
            val id = checkNotNull(writes.createContact(context, EditableContactDraft(
                firstName = name + suffix, phones = listOf(EditableContactPhone(phone))
            )))
            val draft = checkNotNull(writes.loadFullContactDetails(context, id)).draft
            rawIds.add(checkNotNull(draft.rawContactId))
            return draft
        }
        try {
            val first = create("First", number)
            val second = create("Second", other)
            val duplicate = EditableContactPhone("+91 " + number)
            assertNull(writes.createContact(context, EditableContactDraft(firstName = "Third",
                phones = listOf(duplicate))))
            assertFalse(writes.updateContact(context, second.copy(phones = listOf(duplicate))))
            assertTrue(writes.appendPhoneNumberToContact(context, second.contactId!!,
                second.rawContactId, EditableContactPhone("0" + number)) is AddPhoneResult.Failed)
            assertEquals(other, writes.loadFullContactDetails(context, second.contactId!!)!!.draft.phones.single().number)
            assertTrue(writes.updateContact(context, first.copy(firstName = "Renamed", phones = listOf(duplicate))))
            assertFalse(writes.updateContact(context, first.copy(phones = first.phones + duplicate)))
        } finally {
            rawIds.forEach { id ->
                context.contentResolver.delete(ContentUris.withAppendedId(ContactsContract.RawContacts.CONTENT_URI, id), null, null)
            }
        }
    }
}
