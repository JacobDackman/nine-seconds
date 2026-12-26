package nine

/** What one player held down on each tick of a turn: a way to go and the button. */
class Track {
    private val ticks = ByteArray(TURN_TICKS)
    var length = 0
        private set

    /** The way held at a tick, 1 to [WAYS], or 0 for none. */
    fun way(tick: Int) = if (tick < length) ticks[tick].toInt() and WAY_BITS else 0
    fun button(tick: Int) = tick < length && ticks[tick] >= BUTTON_BIT

    fun add(way: Int, button: Boolean) {
        require(way in 0..WAYS)
        if (length < TURN_TICKS) ticks[length++] = (way + if (button) BUTTON_BIT else 0).toByte()
    }

    /** The same way, but nobody ever presses the button. */
    fun withoutButton() = Track().also { for (t in 0 until length) it.add(way(t), false) }

    override fun equals(other: Any?) = other is Track && length == other.length && ticks.contentEquals(other.ticks)
    override fun hashCode() = ticks.contentHashCode()

    private companion object {
        const val WAY_BITS = 31
        const val BUTTON_BIT = 32
    }
}
