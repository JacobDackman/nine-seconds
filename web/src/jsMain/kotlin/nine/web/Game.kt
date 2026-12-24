package nine.web

import nine.GameMap
import nine.LIGHTS
import nine.MAPS
import nine.MATCHES
import nine.Replay
import nine.Runner
import nine.TICKS_PER_SECOND
import nine.TURN_TICKS
import nine.Track
import nine.WARM_UP

/** One go at a rooftop, from the first runner to the replay everybody watches. With no [mapNumber] it is the warm-up. */
class Game(private val mapNumber: Int?, private val crew: Int, private val side: Int, private val input: Input, private val sound: Sound) {
    enum class Phase { READY, PLAY, REWIND, SHOW, END }

    var phase = Phase.READY
        private set

    /** The runner being played, or -1 once all five have run. */
    var me = 0
        private set
    val warmUp get() = mapNumber == null
    private var reel = Reel(if (mapNumber == null) WARM_UP else MAPS[mapNumber], listOf(Track()))

    /** Ticks the turn just played took. Only a turn of the warm-up ends early. */
    private var length = TURN_TICKS
    private var spare = 0

    /** Ticks since the phase began. */
    private var since = 0

    /** Seconds without a hand on the controls. */
    val idle get() = if (phase == Phase.READY || phase == Phase.END) since / TICKS_PER_SECOND else 0
    val frame get() = reel.frame
    val replay get() = Replay(mapNumber!!, crew, reel.tracks, side)

    /** Where each earlier runner went, for planning the next turn. */
    var trails = emptyList<List<Pair<Int, Int>>>()
        private set

    /** Where the owls caught any of them. */
    var catches = emptyList<Frame.Runner>()
        private set

    /** How the turn before this one ended: the lanterns that are sure to be lit. */
    var before: Frame? = null
        private set

    /** What the last turn changed about that. */
    var news = News()
        private set

    /** Each crew may take one turn again. */
    var redos = if (mapNumber == null) 0 else 1
        private set
    private var held = 0

    /** How far the button has been held down for a redo, from 0 to 1. */
    val redoing get() = held.toDouble() / HOLD_TICKS
    val mayRedo get() = redos > 0 && !news.all && (phase == Phase.REWIND || (phase == Phase.READY && me > 0))

    /** The warm-up is done: its last turn stays as it ended, for a moment. */
    val over get() = warmUp && me == reel.map.starts.lastIndex && (phase == Phase.REWIND || phase == Phase.END)

    private var still = 0
    private var ran = false

    /** The tick that lights the ninth lantern in the replay, or -1 if none does. */
    private var peak = -1

    /** The lantern lit at that tick. */
    var best = -1
        private set

    /** The replay takes its time around the ninth lantern. */
    val slow get() = phase == Phase.SHOW && peak >= 0 && frame.tick in peak - SLOW_BEFORE..peak + SLOW_AFTER
    private var step = 0

    /** While time is slow, runners are on their way from the frame before: this far, from 0 to 1. */
    val part get() = if (slow) (step + 1.0) / SLOW else 1.0
    val earlier get() = reel.earlier
    private var after = 0

    /** Nothing left to do for this runner, so time may fly. But nobody gets caught in a blur. */
    val hurry: Boolean
        get() {
            if (phase != Phase.PLAY || warmUp) return false
            if (frame.runners.any { if (it.caughtAt < 0) it.seen > 0 else frame.tick - it.caughtAt < CAUGHT_TICKS }) return false
            val b = frame.runners.last()
            val timing = b.usesLeft > 0 && (me == Runner.MIST.ordinal || me == Runner.JIG.ordinal)
            return still > STILL_TICKS && (frame.asleep || b.caughtAt >= 0 || (b.matches == 0 && !timing))
        }

    fun tick() {
        since++
        // Whoever has read enough moves on by moving.
        val eager = input.way > 0 && !ran
        ran = input.way > 0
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
                if (!over) reel.windTo((length * (1 - t * t * (3 - 2 * t))).toInt())
                if ((since >= READ_TICKS + (if (news.out) MORE_TICKS else 0) || (eager && since > REWIND_TICKS)) && held == 0) next()
            }
            Phase.SHOW -> if (reel.done) {
                if (++after > LINGER) enter(Phase.END)
            } else {
                step = (step + 1) % if (slow) SLOW else 1
                if (step == 0) advance()
            }
            Phase.END -> {}
        }
    }

    private fun play() {
        still = if (input.way == 0 && !input.button) still + 1 else 0
        reel.tracks.last().add(input.way, input.button)
        advance()
        // The warm-up doesn't keep anybody waiting.
        val finished = warmUp && (frame.takenAt.none { it < 0 } || frame.runners.last().matches == 0)
        if (finished) spare++
        if (!reel.done && spare < WARM_LINGER) return
        spare = 0
        length = frame.tick
        trails = reel.trails()
        catches = reel.catches()
        news = News(before, frame)
        enter(Phase.REWIND)
        if (!over) sound.rewind()
    }

    private fun advance() {
        reel.advance()
        sound.hear(reel.frame)
    }

    private fun next() {
        before = reel.last
        if (me < reel.map.starts.lastIndex) {
            me++
            reel = Reel(reel.map, reel.tracks + Track())
            sound.ready()
            enter(Phase.READY)
        } else if (warmUp) enter(Phase.END) else {
            me = -1
            before!!.takenAt.let {
                if (it.all { t -> t >= 0 }) {
                    peak = it.max()
                    best = it.indexOf(peak)
                }
            }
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
        val rest = if (me == 0) null else Reel(reel.map, reel.tracks.take(me)).also { while (!it.done) it.advance() }
        before = rest?.last
        catches = rest?.catches().orEmpty()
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
        const val REWIND_TICKS = TICKS_PER_SECOND

        /** Long enough to read what comes next. */
        const val READ_TICKS = 5 * TICKS_PER_SECOND / 2
        const val MORE_TICKS = 3 * TICKS_PER_SECOND / 2

        /** Ticks that time stays slow after somebody was caught. */
        const val CAUGHT_TICKS = 45
        const val LINGER = TICKS_PER_SECOND
        const val WARM_LINGER = TICKS_PER_SECOND / 2
        const val HOLD_TICKS = 3 * TICKS_PER_SECOND / 4
        /** How many times slower the replay gets, and for which ticks around the ninth lantern. */
        const val SLOW = 4
        const val SLOW_BEFORE = 34
        const val SLOW_AFTER = 8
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

    /** Whoever just ran was caught. */
    val out = now != null && now.runners.last().caughtAt >= 0

    /** That cost lanterns. */
    val cost = out && now!!.runners.last().matches < MATCHES
    val saved = changed(caught = false)
    val lost = changed(caught = true)
    val all = now?.takenAt?.count { it >= 0 } == LIGHTS
}
