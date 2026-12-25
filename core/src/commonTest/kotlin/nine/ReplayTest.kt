package nine

import kotlin.random.Random
import kotlin.test.Test
import kotlin.test.assertContentEquals
import kotlin.test.assertEquals
import kotlin.test.assertNotNull
import kotlin.test.assertNull
import kotlin.test.assertTrue

class ReplayTest {
    private val random = Random(3)
    private fun some() = Replay(7, 2025, Runner.entries.map { randomTrack(random) }, side = 2)

    @Test
    fun aRunComesBackAsItWas() = repeat(50) {
        val replay = some()
        val back = assertNotNull(Replay.decode(replay.encode()))
        assertEquals(replay.map, back.map)
        assertEquals(replay.crew, back.crew)
        assertEquals(replay.side, back.side)
        assertEquals(replay.tracks, back.tracks)
    }

    @Test
    fun aLinkNeverEndsInASignThatChatsLeaveOut() = repeat(200) {
        assertTrue(some().encode().last().isLetterOrDigit())
    }

    @Test
    fun everyCrewNameFitsIntoTheCode() {
        assertEquals(1 shl Replay.CREW_BITS, Crews.COUNT)
        assertEquals(Crews.COUNT, (0 until Crews.COUNT).map { Crews.name(it) }.toSet().size)
    }

    @Test
    fun aDamagedRunIsTurnedDownOrStillReadsAsARun() {
        val text = some().encode()
        var passed = 0
        repeat(2000) {
            val at = random.nextInt(text.length)
            val other = text.replaceRange(at, at + 1, "0123456789ABCDEFGHIJ".random(random).toString())
            if (other != text && Replay.decode(other) != null) passed++
        }
        assertTrue(passed < 40, "$passed of 2000 damaged runs passed for whole ones")
        for (junk in listOf("", "hello", "A", "ABCD", "/////////", text.dropLast(5), "é$text")) assertNull(Replay.decode(junk), junk)
    }

    @Test
    fun textKeepsEveryByte() {
        for (n in 0..40) {
            val bytes = random.nextBytes(n)
            assertContentEquals(bytes, Text41.decode(Text41.encode(bytes)))
        }
    }

    @Test
    fun aRunFitsACodeAPhoneCanRead() {
        val code = assertNotNull(QrCode.of("https://nine-seconds.example.com/#" + some().encode()))
        assertTrue(code.version <= 14, "version ${code.version}")
    }
}
