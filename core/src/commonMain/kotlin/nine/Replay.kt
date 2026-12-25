package nine

/**
 * A finished run, small enough for a QR code. Only what the players pressed is kept; the lanterns, the owls
 * and the score all come back by playing it again, so a score can't be typed in. [side] is the team at an event
 * the crew played for, 1 or 2, or 0 for none.
 */
class Replay(val map: Int, val crew: Int, val tracks: List<Track>, val side: Int = 0) {
    init {
        require(side in 0..2)
        require(map in 0 until 256 && crew in 0 until (1 shl CREW_BITS) && tracks.size == Runner.entries.size)
    }

    fun encode(): String {
        val out = BitWriter()
        out.put(VERSION, 4)
        out.put(map, 8)
        out.put(crew, CREW_BITS)
        out.put(side, 2)
        for (track in tracks) {
            var tick = 0
            while (tick < TURN_TICKS) {
                val way = track.way(tick)
                val button = track.button(tick)
                val from = tick
                while (tick < TURN_TICKS && track.way(tick) == way && track.button(tick) == button) tick++
                out.put(way * 2 + if (button) 1 else 0, 6)
                val length = tick - from - 1
                if (length < 16) out.put(length, 5) else {
                    out.put(1, 1)
                    out.put(length, 10)
                }
            }
        }
        val bytes = out.toBytes()
        val text = Text41.encode(bytes + checksum(bytes))
        // Chat programs leave a sign at the end of a link out of it.
        return if (text.last().isLetterOrDigit()) text else text + END
    }

    companion object {
        private const val VERSION = 1
        const val CREW_BITS = 12
        private const val END = 'Z'

        /** Reads a run back. Null if the text isn't one, or was damaged on the way. */
        fun decode(text: String): Replay? = whole(text) ?: if (text.endsWith(END)) whole(text.dropLast(1)) else null

        private fun whole(text: String): Replay? {
            val all = Text41.decode(text) ?: return null
            if (all.size < 4) return null
            val bytes = all.copyOf(all.size - 1)
            if (checksum(bytes) != all.last()) return null
            return try {
                read(BitReader(bytes))
            } catch (_: IllegalArgumentException) {
                null
            }
        }

        private fun read(bits: BitReader): Replay {
            require(bits.take(4) == VERSION)
            val map = bits.take(8)
            val crew = bits.take(CREW_BITS)
            val side = bits.take(2)
            val tracks = Runner.entries.map {
                Track().apply {
                    while (length < TURN_TICKS) {
                        val held = bits.take(6)
                        val more = if (bits.take(1) == 0) bits.take(4) else bits.take(10)
                        require(length + more < TURN_TICKS)
                        repeat(more + 1) { add(held / 2, held % 2 == 1) }
                    }
                }
            }
            return Replay(map, crew, tracks, side)
        }

        private fun checksum(bytes: ByteArray) = bytes.fold(0x5A) { sum, b -> (sum * 31 + b) and 0xFF }.toByte()
    }
}

/**
 * Bytes as text for a link: every two bytes make three of the 41 characters below. All of them are safe in the
 * last part of a link, and all are in the QR alphabet that packs two characters into eleven bits, so next to
 * nothing is lost.
 */
object Text41 {
    private const val SIGNS = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ-:*$/"
    private const val BASE = SIGNS.length

    fun encode(bytes: ByteArray) = buildString {
        for (i in bytes.indices step 2) {
            val a = bytes[i].toInt() and 0xFF
            if (i + 1 < bytes.size) digits(a * 256 + (bytes[i + 1].toInt() and 0xFF), 3) else digits(a, 2)
        }
    }

    private fun StringBuilder.digits(value: Int, count: Int) {
        var v = value
        repeat(count) {
            append(SIGNS[v % BASE])
            v /= BASE
        }
    }

    fun decode(text: String): ByteArray? {
        if (text.length % 3 == 1) return null
        val out = mutableListOf<Byte>()
        for (part in text.chunked(3)) {
            val value = part.reversed().fold(0) { v, c -> v * BASE + SIGNS.indexOf(c).also { if (it < 0) return null } }
            if (part.length == 3) {
                if (value > 0xFFFF) return null
                out += (value shr 8).toByte()
            } else if (value > 0xFF) return null
            out += value.toByte()
        }
        return out.toByteArray()
    }
}
