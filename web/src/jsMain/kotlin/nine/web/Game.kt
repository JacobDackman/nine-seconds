package nine.web

import nine.MAPS
import nine.Replay
import nine.Runner
import nine.TICKS_PER_SECOND
import nine.TURN_TICKS
import nine.Track

/** One go at a rooftop, from the first runner to the replay everybody watches. */
class Game(val mapNumber: Int, var crew: Int, private val input: Input, private val sound: Sound) {
    enum class Phase { READY, PLAY, REWIND, SHOW, END }

    var phase = Phase.READY
        private set

    /** The runner being played, or -1 once all five have run. */
    var me = 0
        private set
    private var reel = Reel(MAPS[mapNumber], listOf(Track()))

    /** Ticks since the phase began. */
    private var since = 0

    /** Seconds without a hand on the controls. */
    val idle get() = if (phase == Phase.READY || phase == Phase.END) since / TICKS_PER_SECOND else 0
    val frame get() = reel.frame
    val replay get() = Replay(mapNumber, crew, reel.tracks)

    /** Where each earlier runner went, for planning the next turn. */
    var trails = emptyList<List<Pair<Int, Int>>>()
        private set

    fun tick() {
        since++
        when (phase) {
            Phase.READY -> if ((input.way > 0 || input.pressed) && since > SETTLE) {
                enter(Phase.PLAY)
                play()
            }
            Phase.PLAY -> play()
            Phase.REWIND -> {
                // Slow at both ends, fast in between.
                val t = since.toDouble() / REWIND_TICKS
                reel.windTo((TURN_TICKS * (1 - t * t * (3 - 2 * t))).toInt())
                if (since >= REWIND_TICKS) next()
            }
            Phase.SHOW -> if (reel.done) {
                if (since > TURN_TICKS + LINGER) enter(Phase.END)
            } else advance()
            Phase.END -> {}
        }
    }

    private fun play() {
        reel.tracks.last().add(input.way, input.button)
        advance()
        if (!reel.done) return
        trails = reel.trails()
        sound.rewind()
        enter(Phase.REWIND)
    }

    private fun advance() {
        reel.advance()
        sound.hear(reel.frame)
    }

    private fun next() {
        if (me < Runner.entries.lastIndex) {
            me++
            reel = Reel(reel.map, reel.tracks + Track())
            sound.ready()
            enter(Phase.READY)
        } else {
            me = -1
            reel = Reel(reel.map, reel.tracks)
            enter(Phase.SHOW)
        }
    }

    private fun enter(p: Phase) {
        phase = p
        since = 0
    }

    private companion object {
        const val REWIND_TICKS = 5 * TICKS_PER_SECOND / 4
        const val LINGER = TICKS_PER_SECOND

        /** Ticks before a new turn takes input, so that a key still held from the last one doesn't start it. */
        const val SETTLE = 24
    }
}
