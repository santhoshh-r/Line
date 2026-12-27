package com.aura.phone.core.contacts

import com.aura.phone.core.model.ContactItem
import com.aura.phone.core.model.ContactPhone
import com.aura.phone.core.screening.PhoneNumberNormalizer
import com.aura.phone.core.telecom.PhoneNumberSanitizer
import com.aura.phone.ui.contacts.indexContactPhones
import org.junit.Assert.*
import org.junit.Test

class IndiaPhoneTest {
    @Test fun indianNumbersMatchWithoutDependingOnSimOrLanguage() {
        val owner = ContactItem(1L, "key", "Owner", phones = listOf(
            ContactPhone("98765 43210", "+19876543210")
        ))
        val index = indexContactPhones(listOf(owner))
        for (input in listOf("09876543210", "919876543210", "+91-98765-43210",
            "00919876543210", "+91 (0) 9876543210", "९८७६५४३२१०", "૯૮૭૬૫૪૩૨૧૦", "9876543210,123")) {
            val key = ContactWriteOperations.validateNumberForSave(input)!!.canonicalKey
            assertEquals(input, "+919876543210", key)
            assertEquals(owner, index[key])
        }
        assertNull(index[PhoneNumberNormalizer.contactKey("+1 9876543210")])
        assertNull(index[PhoneNumberNormalizer.contactKey("+44 9876543210")])
        assertEquals("+919123456789", PhoneNumberNormalizer.contactKey("9123456789"))
        assertEquals("+911123456789", PhoneNumberNormalizer.contactKey("011 2345 6789"))
    }

    @Test fun formattingKeepsDialPrefixesAndControlSequences() {
        for (prefix in listOf("", "0", "91 ", "+91 ", "0091 ")) {
            val raw = prefix.trim() + "9876543210"
            assertEquals(prefix + "98765 43210", PhoneNumberSanitizer.formatDisplayNumber(raw))
            assertEquals(raw, PhoneNumberNormalizer.normalize(raw).originalDialString)
        }
        assertEquals("080 2345 6789", PhoneNumberSanitizer.formatDisplayNumber("08023456789"))
        assertEquals("011 2345 6789", PhoneNumberSanitizer.formatDisplayNumber("01123456789"))
        for (raw in listOf("112", "100", "108", "1909", "*123#", "*#06#", "9876543210;42", "9876543210,2")) {
            assertEquals(raw, PhoneNumberSanitizer.formatDisplayNumber(raw))
        }
    }
}
