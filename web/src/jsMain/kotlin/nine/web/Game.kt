package nine.web

import nine.GameMap
import nine.LIGHTS
import nine.Runner
import nine.TICKS_PER_SECOND
import nine.TURN_TICKS
import nine.Track
import nine.World

/** One go at a map, from the first runner to the replay everybody watches. */
class Game(val map: GameMap, private val input: Input, private val hear: (Frame) -> Unit) {
    enum class Phase { READY, PLAY, REWIND, SHOW, END }

    var phase = Phase.READY
        private set

    /** The runner being played, or -1 once all five have run. */
    var me = 0
        private set
    val tracks = mutableListOf(Track())
    private var world = World(map, tracks)
    private val film = mutableListOf(Frame(world))
    private var shown = 0

    /** Ticks since the phase began. */
    var since = 0
        private set
    val frame get() = film[shown]
    val score get() = frame.takenAt.count { it >= 0 }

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
                shown = ((TURN_TICKS) * (1 - t * t * (3 - 2 * t))).toInt().coerceIn(0, film.lastIndex)
                if (since >= REWIND_TICKS) next()
            }
            Phase.SHOW -> if (world.done) {
                if (since > TURN_TICKS + LINGER) enter(Phase.END)
            } else advance()
            Phase.END -> {}
        }
    }

    private fun play() {
        tracks.last().add(input.way, input.button)
        advance()
        if (world.done) {
            trails = world.bodies.map { b -> film.filterIndexed { i, _ -> i % 6 == 0 }.map { it.runners[b.who].x to it.runners[b.who].y } }
            enter(Phase.REWIND)
        }
    }

    private fun advance() {
        world.step()
        film += Frame(world)
        shown = film.lastIndex
        hear(frame)
    }

    private fun next() {
        if (me < Runner.entries.lastIndex) {
            me++
            tracks += Track()
            enter(Phase.READY)
        } else {
            me = -1
            enter(Phase.SHOW)
        }
        world = World(map, tracks)
        film.clear()
        film += Frame(world)
        shown = 0
    }

    private fun enter(p: Phase) {
        phase = p
        since = 0
    }

    companion object {
        const val REWIND_TICKS = 5 * TICKS_PER_SECOND / 4
        const val LINGER = TICKS_PER_SECOND

        /** Ticks before a new turn takes input, so that a key still held from the last one doesn't start it. */
        const val SETTLE = 24
        const val ALL = LIGHTS
    }
}
