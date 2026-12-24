package nine.web

import nine.LIGHTS
import nine.MAPS
import nine.Replay
import nine.Runner
import nine.TICKS_PER_SECOND
import nine.TURN_TICKS
import nine.Track

/** One go at a rooftop, from the first runner to the replay everybody watches. */
class Game(val mapNumber: Int, private val crew: Int, private val side: Int, private val input: Input, private val sound: Sound) {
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
    val replay get() = Replay(mapNumber, crew, reel.tracks, side)

    /** Where each earlier runner went, for planning the next turn. */
    var trails = emptyList<List<Pair<Int, Int>>>()
        private set

    /** How the turn before this one ended, and what the last turn changed about it. */
    private var before: Frame? = null
    var news = News()
        private set

    /** Each crew may take one turn again. */
    var redos = 1
        private set
    private var held = 0

    /** How far the button has been held down for a redo, from 0 to 1. */
    val redoing get() = held.toDouble() / HOLD_TICKS
    val mayRedo get() = redos > 0 && (phase == Phase.REWIND || (phase == Phase.READY && me > 0))

    private var still = 0

    /** Nothing left to do for this runner, so time may fly. */
    val hurry: Boolean
        get() {
            if (phase != Phase.PLAY) return false
            val b = frame.runners.last()
            val timing = b.usesLeft > 0 && (me == Runner.MIST.ordinal || me == Runner.JIG.ordinal)
            return still > STILL_TICKS && (frame.asleep || b.caughtAt >= 0 || (b.matches == 0 && !timing))
        }

    fun tick() {
        since++
        if (mayRedo) {
            held = if (input.button && (held > 0 || input.pressed)) held + 1 else 0
            if (held >= HOLD_TICKS) return redo()
        }
        when (phase) {
            Phase.READY -> if (input.way > 0 && since > SETTLE) {
                enter(Phase.PLAY)
                still = 0
                play()
            }
            Phase.PLAY -> play()
            Phase.REWIND -> {
                // Slow at both ends, fast in between.
                val t = minOf(1.0, since.toDouble() / REWIND_TICKS)
                reel.windTo((TURN_TICKS * (1 - t * t * (3 - 2 * t))).toInt())
                if (since >= READ_TICKS && held == 0) next()
            }
            Phase.SHOW -> if (reel.done) {
                if (since > TURN_TICKS + LINGER) enter(Phase.END)
            } else advance()
            Phase.END -> {}
        }
    }

    private fun play() {
        still = if (input.way == 0 && !input.button) still + 1 else 0
        reel.tracks.last().add(input.way, input.button)
        advance()
        if (!reel.done) return
        trails = reel.trails()
        news = News(before, frame)
        sound.rewind()
        enter(Phase.REWIND)
    }

    private fun advance() {
        reel.advance()
        sound.hear(reel.frame)
    }

    private fun next() {
        before = reel.last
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

    /** Forgets the last turn that was run and lets the same runner have it again. */
    private fun redo() {
        redos--
        if (phase == Phase.READY) me--
        reel = Reel(reel.map, reel.tracks.take(me) + Track())
        // What the turns before that one came to can be worked out again.
        before = if (me == 0) null else Reel(reel.map, reel.tracks.take(me)).also { while (!it.done) it.advance() }.last
        trails = trails.take(me)
        sound.ready()
        enter(Phase.READY)
    }

    private fun enter(p: Phase) {
        phase = p
        since = 0
        held = 0
    }

    private companion object {
        const val REWIND_TICKS = 5 * TICKS_PER_SECOND / 4

        /** Long enough to read what comes next. */
        const val READ_TICKS = 5 * TICKS_PER_SECOND / 2
        const val LINGER = TICKS_PER_SECOND
        const val HOLD_TICKS = 3 * TICKS_PER_SECOND / 4
        const val STILL_TICKS = 2 * TICKS_PER_SECOND / 3

        /** Ticks before a new turn takes input, so that a key still held from the last one doesn't start it. */
        const val SETTLE = 24
    }
}

/** What a turn changed for the runners before it: whom it saved from the owls, and whom it gave away. */
class News(private val before: Frame? = null, private val now: Frame? = null) {
    private fun changed(caught: Boolean) = if (before == null || now == null) emptyList() else before.runners.filter { b ->
        (b.caughtAt >= 0) != caught && (now.runners[b.who].caughtAt >= 0) == caught
    }.map { Runner.entries[it.who].label }

    val saved = changed(caught = false)
    val lost = changed(caught = true)
    val all = now?.takenAt?.count { it >= 0 } == LIGHTS
}
