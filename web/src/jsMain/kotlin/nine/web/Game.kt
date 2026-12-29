package nine.web

import nine.*
import kotlin.math.abs

/**
 * One go at a rooftop, from the first runner to the replay everybody watches. With no [mapNumber] it is the warm-up.
 * [fresh] if it is the crew's first. A crew that is still [learning] gets time: to read what the cards say, and to think
 * while its runner stands. A [help]ful roof shows it what each runner could do.
 */
class Game(private val mapNumber: Int?, private val crew: Int, private val side: Int, private val input: Input, private val sound: Sound,
           val fresh: Boolean = false, val learning: Boolean = false, val help: Help = Help.NONE) {
    enum class Phase { READY, PLAY, REWIND, SHOW, END }

    var phase = Phase.READY
        private set

    /** The runner being played, or -1 once all five have run. */
    var me = 0
        private set
    val warmUp get() = mapNumber == null
    /** What the runner being played is shown to do. */
    var guide = guideFor(0)
        private set
    private fun guideFor(who: Int) = when (help) {
        Help.LINES -> Guide.line(mapNumber!!, who, before?.bridges.orEmpty())
        Help.PLACES -> Guide.places(mapNumber!!, who)
        Help.NONE -> null
    }
    private val lines get() = help == Help.LINES

    /** The button is wanted here and now. */
    val press get() = phase == Phase.PLAY && guide?.let { reel.press(it, !early) } == true
    private var reel = Reel(if (mapNumber == null) WARM_UP else MAPS[mapNumber], listOf(Track()))

    /** Ticks the turn just played took. Only a turn of the warm-up ends early. */
    private var length = TURN_TICKS
    private var spare = 0

    /** Ticks since the phase began. */
    private var since = 0

    /** The clock waits for this crew, which may be talking over a plan. */
    val waits get() = phase == Phase.READY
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

    /** How the turn just played ended. */
    val after get() = reel.last

    /** What the last turn changed about that. */
    var news = News()
        private set

    /** Every runner may take their turn again once. */
    private val redone = mutableSetOf<Int>()

    /** This turn is being taken again. For a moment a second press on the same key must not take the one before it, too. */
    private var anew = false
    private var held = 0

    /** On a gamepad: how far the button has been held down for a redo, from 0 to 1. */
    val redoing get() = held.toDouble() / HOLD_TICKS
    val mayRedo get() = !warmUp && !again && !(lines && (phase == Phase.READY || (phase != Phase.PLAY && news.well))) && (phase == Phase.PLAY || !news.all) && !(anew && phase == Phase.READY && since < ANEW_TICKS) && (if (phase == Phase.REWIND || phase == Phase.PLAY) me else if (phase == Phase.READY) me - 1 else -1).let { it >= 0 && it !in redone }

    /** All five have run and one turn may still be taken again: time to think. */
    val lastWord get() = phase == Phase.REWIND && !warmUp && me == Runner.entries.lastIndex && mayRedo

    /** Somebody pressed the button although only moving starts the clock. */
    var nudge = 0
        private set

    /** The turn just played left a lantern dark that was meant for it, so the same runner has another go: in the warm-up, and where there are lines. */
    var again = false
        private set
    private var goes = 0

    /** The warm-up is done: its last turn stays as it ended, for a moment. */
    val over get() = warmUp && !again && me == reel.map.starts.lastIndex && (phase == Phase.REWIND || phase == Phase.END)

    private var still = 0

    /** Ticks left to say that the button is for another spot. */
    var astray = 0
        private set
    private var ran = false

    /** A card that waits for the newcomers who are reading it. */
    val reading get() = phase == Phase.REWIND && learning

    /** It goes on at a press. The very first rewind has to be seen. */
    val onward get() = reading && since > if (warmUp) LEARNERS_REWIND_TICKS else SETTLE

    /** Somebody has seen enough of the rewind. */
    private var hasty = false

    /** What the replay takes its time for: the ninth lantern, or else the best thing the crew did together. */
    var moment: Moment? = null
        private set
    val slow get() = phase == Phase.SHOW && moment?.let { frame.tick in it.tick - SLOW_BEFORE..it.tick + SLOW_AFTER } == true

    /** That has just happened, so it may be told. */
    val telling get() = phase == Phase.SHOW && moment?.let { frame.tick >= it.tick } == true
    private var step = 0

    /** A newcomer stands around where an owl is going to look, and with no match left they think that they are done. */
    var doomed = false
        private set
    private var promised = emptyList<IntArray>()
    private var asked = false

    /** The runner being played is where somebody is still going to build a bridge. */
    var awaited: String? = null
        private set

    /** Ticks since the last bridge of the others was there, and ticks left to say so to whoever waited for it. */
    private var built = 0
    var crossing = 0
        private set

    /** What the others are going to build isn't all there yet. */
    private val early get() = learning && before != null && frame.bridges.size < before!!.bridges.size

    private fun awaited(): String? {
        val b = frame.runners.last()
        val then = before
        if (!learning || warmUp || then == null || !early || me == Runner.SPAN.ordinal || b.caughtAt >= 0 || (b.x != reel.earlier.runners.last().x || b.y != reel.earlier.runners.last().y)) return null
        fun close(x: Int, y: Int, reach: Double) = maxOf(abs(x - b.x), abs(y - b.y)) < reach * TILE
        val here = then.bridges.any { it !in frame.bridges && close(it.x, it.y, 2.2) } ||
            guide?.run { stops.indices.any { stops[it].late && open(it) && close(stops[it].at.x, stops[it].at.y, 0.8) } } == true
        return if (here) Runner.SPAN.label else null
    }

    /** Works out every now and then what comes of staying here. */
    private fun ahead() {
        val b = frame.runners.last()
        val soon = if (b.matches > 0 && !done && guide?.done != true) PONDER_TICKS else 1
        if (!learning || warmUp || frame.asleep || b.caughtAt >= 0 || (still in 1..<soon)) doomed = false
        else if ((still >= soon && !asked) || (doomed && still == 0 && frame.tick % 6 == 0)) {
            asked = still > 0
            doomed = reel.doomed(promised)
        }
        if (still == 0) asked = false
    }

    /** Whoever is done and doesn't want to wait has pressed the button once more. */
    private var rush = false

    /** The runner being played has nothing left to do, and time flies. */
    val idle get() = learning && hurry && !done

    /** Ticks for one. A newcomer who hasn't asked for it still wants to see what happens. */
    val pace get() = if (!hurry) 1 else if (rush) RUSH else if (learning && !done && !(lines && guide!!.done)) 2 else 4

    /** Whoever is learning stands and thinks, so time slows down. Nine seconds stay nine seconds: these are only longer ones. */
    val calm: Boolean
        get() {
            if (phase != Phase.PLAY || !learning || hurry || spare > 0 || frame.asleep || awaited != null) return false
            val b = frame.runners.last()
            // Without a match there is less to think about.
            return b.leap == 0 && guide?.stepping != true && still in CALM_AFTER..if (b.matches > 0 || doomed) Int.MAX_VALUE else 2 * PONDER_TICKS
        }

    /** On the very first rooftop the clock even waits while somebody stands and thinks, but not while they are waiting for the others. */
    val frozen: Boolean
        get() = calm && lines && (mapNumber == Guide.FIRST || me == 0) && still < FREEZE_TICKS && guide?.stepping != true && frame.runners.last().seen == 0 &&
            // A moment longer, so that the bridge is seen to be there.
            before.let { it == null || (frame.weights.size >= it.weights.size && (it.bridges.isEmpty() || built > BUILT_TICKS)) }

    /** Whether the line shows: on the first rooftop always, and after that before the turn, on a second try, and for the way back. */
    val leads get() = lines && (phase == Phase.READY || mapNumber == Guide.FIRST || goes > 0 || calm || awaited != null || guide?.run { next == stops.lastIndex && stops.last().kind == Stop.Kind.TURN } == true)

    /** While time is slow, runners are on their way from the frame before: this far, from 0 to 1. */
    val part get() = if (slow || calm) (step + 1.0) / SLOW else if (drag > 1) minOf(1.0, (step + 1.0) / drag) else 1.0

    /** Whoever is learning gets a moment to jump out of the light, and who has to run a line again runs it at half the speed. */
    val drag: Int
        get() {
            if (phase != Phase.PLAY || !learning || warmUp || hurry || frame.asleep || frame.runners.last().caughtAt >= 0) return 1
            return if (frame.runners.last().seen > 0) SLOW else if (lines && goes > 0) 2 else 1
        }
    val earlier get() = reel.earlier
    private var lingered = 0

    /** Whoever plays has said that this runner is done. Any move takes it back. */
    private var done = false

    /** An owl is looking at somebody, or has just caught them. Once all nine are lit the owls sleep. */
    private val tense get() = !frame.asleep && frame.runners.any { if (it.caughtAt < 0) it.seen > 0 else frame.tick - it.caughtAt < CAUGHT_TICKS }

    /** The runner stands still with a match or a power left. Only the player knows whether that is a plan. */
    val mayFinish get() = idle || phase == Phase.PLAY && !warmUp && !done && !hurry && !tense && !doomed && !early && still > if (lines && guide?.done != true && frame.runners.last().caughtAt < 0) 10 * PONDER_TICKS else if (learning) 2 * PONDER_TICKS else PONDER_TICKS

    fun finish() {
        if (idle) rush = true else if (mayFinish) done = true
    }

    /** Nothing left to do for this runner, so time may fly. But nobody gets caught in a blur. */
    val hurry: Boolean
        get() {
            if (phase != Phase.PLAY || warmUp || tense || doomed) return false
            if (done || (lines && guide?.done == true && still > STILL_TICKS / 2)) return true
            val b = frame.runners.last()
            // There is still something to press the button for, and then it must not mean: next runner.
            if (!frame.asleep && b.caughtAt < 0 && b.usesLeft > 0 && guide?.wanted == true) return false
            val timing = b.usesLeft > 0 && (me == Runner.MIST.ordinal || me == Runner.JIG.ordinal)
            // Brick may be waiting for the right moment to put one more brick on a plate.
            val brick = me == Runner.BRICK.ordinal && b.usesLeft > 0 && frame.weights.size < reel.map.plates
            return still > (if (brick) 4 * STILL_TICKS else if (learning) STILL_TICKS / 2 else STILL_TICKS) && (frame.asleep || b.caughtAt >= 0 || (b.matches == 0 && !timing))
        }

    fun tick() {
        since++
        // Whoever has read enough moves on by moving.
        val eager = (input.way > 0 && !ran) || (input.pressed && (input.kind != Input.Kind.PAD || !mayRedo))
        ran = input.way > 0
        if (nudge > 0) nudge--
        if (mayRedo && phase != Phase.PLAY && input.kind == Input.Kind.PAD) {
            // A short press goes on, a long one takes the turn again.
            if (reading && held > 0 && !input.button) hasty = true
            held = if (input.button && (held > 0 || input.pressed)) held + 1 else 0
            if (held >= HOLD_TICKS) return redo()
        }
        when (phase) {
            Phase.READY -> if (input.way > 0 && since > SETTLE) {
                enter(Phase.PLAY)
                if (learning) promised = reel.promises()
                still = 0
                play()
            } else if (input.pressed) nudge = NUDGE_TICKS
            Phase.PLAY -> if (calm && input.way == 0 && !input.button) {
                step = if (frozen) SLOW - 1 else (step + 1) % SLOW
                if (step == 0) play() else still++
            } else {
                val slower = if (calm || input.pressed) 1 else drag
                step = if (slower > 1) (step + 1) % slower else 0
                if (step == 0) play()
            }
            Phase.REWIND -> {
                // Slow at both ends, fast in between.
                val rewind = if (learning) LEARNERS_REWIND_TICKS else REWIND_TICKS
                val t = minOf(1.0, since.toDouble() / rewind)
                if (!over) reel.windTo((length * (1 - t * t * (3 - 2 * t))).toInt())
                val read = if (lastWord) LAST_WORD_TICKS else if (news.out) READ_TICKS + MORE_TICKS else if (me > 1 && !news.any) SHORT_TICKS else READ_TICKS
                // A thumb that is still on its way from the last turn is no sign that a newcomer has read the card.
                if (eager && (since > if (learning) rewind + SETTLE else rewind / 3)) hasty = true
                if (reading && input.pressed && (input.kind != Input.Kind.PAD || !mayRedo) && since > SETTLE) hasty = true
                if ((since >= (if (reading) LEARNERS_READ_TICKS else read) || (hasty && (since > rewind || (reading && !warmUp)))) && held == 0) next()
            }
            Phase.SHOW -> if (reel.over) {
                if (++lingered > LINGER) enter(Phase.END)
            } else {
                step = (step + 1) % if (slow) SLOW else 1
                if (step == 0) advance()
            }
            Phase.END -> {}
        }
    }

    private fun play() {
        if (idle && input.way == 0 && input.pressed) rush = true
        else if (input.way > 0) rush = false
        still = if (input.way == 0 && (!input.button || rush)) still + 1 else 0
        if (still == 0) done = false
        // In the first turn of the warm-up nobody has heard of a button yet.
        val button = input.button && !rush && !(warmUp && me == 0)
        val way = if (help == Help.NONE) input.way else reel.around(input.way)
        val move = guide?.let { reel.move(it, !early, way, button, input.pressed && button) } ?: Guide.Move(way, button)
        astray = if (move.nothing) ASTRAY_TICKS else maxOf(0, astray - 1)
        reel.tracks.last().add(move.way, move.button)
        advance()
        ahead()
        built = if (early) 0 else built + 1
        crossing = if (awaited != null && !early) CROSSING_TICKS else maxOf(0, crossing - 1)
        awaited = awaited()
        // The warm-up doesn't keep anybody waiting.
        val finished = warmUp && (frame.takenAt.none { it < 0 } ||
            (frame.runners.last().matches == 0 && frame.tick > (before?.takenAt?.max() ?: 0) + 1))
        if (finished) spare++
        if (!reel.done && spare < WARM_LINGER) return
        spare = 0
        length = frame.tick
        trails = reel.trails()
        catches = reel.catches()
        news = News(before, frame, reel.cost(me))
        val due = if (warmUp) MATCHES * (me + 1) else if (lines) (0..me).sumOf { Guide.line(mapNumber!!, it).lanterns } else 0
        // The others also count on Brick's brick and Span's bridge.
        val owed = lines && me <= Runner.SPAN.ordinal && guide?.wanted == true
        again = due > 0 && ++goes < MOST_GOES && (owed || frame.takenAt.count { it >= 0 } < due)
        enter(Phase.REWIND)
        if (!over) sound.rewind()
    }

    private fun advance() {
        reel.advance()
        sound.hear(reel.frame)
        if (phase == Phase.PLAY) guide?.let { reel.follow(it, !early) }
        if (phase == Phase.PLAY && before != null && frame.runners.any { frame.safe(it, before!!) == SAVED_AFTER }) sound.saved()
    }

    /** Enough read: on to the next runner or the replay. */
    fun go() {
        if (lastWord || onward) hasty = true
    }

    /** Straight to the score. */
    fun skip() {
        if (phase != Phase.SHOW) return
        while (!reel.done) reel.advance()
        enter(Phase.END)
    }

    private fun next() {
        if (again) {
            again = false
            return retake()
        }
        goes = 0
        anew = false
        before = reel.last
        if (me < reel.map.starts.lastIndex) {
            me++
            guide = guideFor(me)
            reel = Reel(reel.map, reel.tracks + Track())
            sound.ready()
            enter(Phase.READY)
        } else if (warmUp) enter(Phase.END) else {
            me = -1
            moment = Moment.of(reel.map, reel.tracks).climax()
            reel = Reel(reel.map, reel.tracks)
            enter(Phase.SHOW)
        }
    }

    /** Forgets the last turn that was run and lets the same runner have it again. */
    fun redo() {
        if (!mayRedo) return
        if (phase == Phase.READY) me--
        redone += me
        anew = true
        retake()
    }

    /** The same runner once more, as if that turn had not been. */
    private fun retake() {
        reel = Reel(reel.map, reel.tracks.take(me) + Track())
        // What the turns before that one came to can be worked out again.
        val rest = if (me == 0) null else Reel(reel.map, reel.tracks.take(me)).also { while (!it.done) it.advance() }
        before = rest?.last
        guide = guideFor(me)
        catches = rest?.catches().orEmpty()
        trails = trails.take(me)
        sound.ready()
        enter(Phase.READY)
    }

    private fun enter(p: Phase) {
        phase = p
        since = 0
        held = 0
        hasty = false
        done = false
        rush = false
        doomed = false
        awaited = null
        built = 0
        crossing = 0
        astray = 0
    }

    private companion object {
        const val REWIND_TICKS = TICKS_PER_SECOND
        const val LEARNERS_REWIND_TICKS = 3 * TICKS_PER_SECOND / 2

        /** After this long nobody is reading any more. */
        const val LEARNERS_READ_TICKS = 15 * TICKS_PER_SECOND

        /** Ticks for one, for whoever doesn't want to wait. */
        const val RUSH = 16

        /** Long enough to read what comes next. */
        const val READ_TICKS = 5 * TICKS_PER_SECOND / 2
        const val SHORT_TICKS = 7 * TICKS_PER_SECOND / 4
        const val LAST_WORD_TICKS = 8 * TICKS_PER_SECOND
        const val NUDGE_TICKS = 30
        const val MORE_TICKS = 3 * TICKS_PER_SECOND / 2

        /** Ticks that time stays slow after somebody was caught. */
        const val CAUGHT_TICKS = 45
        const val LINGER = TICKS_PER_SECOND / 2

        /** After this many goes at a turn of the warm-up it moves on anyway. */
        const val MOST_GOES = 3
        const val WARM_LINGER = TICKS_PER_SECOND / 2
        const val ANEW_TICKS = 2 * TICKS_PER_SECOND
        const val HOLD_TICKS = 3 * TICKS_PER_SECOND / 4

        /** How many times slower time gets, in the replay for the ticks around its moment. */
        const val SLOW = 4
        const val SLOW_BEFORE = 34
        const val SLOW_AFTER = 8
        /** Standing still for so long is no turn on the way any more. */
        const val CALM_AFTER = 8
        const val STILL_TICKS = 2 * TICKS_PER_SECOND / 3

        /** So long the clock waits. Somebody may have left. */
        const val FREEZE_TICKS = 20 * TICKS_PER_SECOND

        const val ASTRAY_TICKS = TICKS_PER_SECOND
        const val BUILT_TICKS = TICKS_PER_SECOND / 2
        const val CROSSING_TICKS = 3 * TICKS_PER_SECOND / 4

        /** Standing still for so long looks like being done. */
        const val PONDER_TICKS = 3 * TICKS_PER_SECOND / 2

        /** Ticks before a new turn takes input, so that a key still held from the last one doesn't start it. */
        const val SETTLE = 24
    }
}

/** How much a roof shows a new crew: a line for every runner, the places to go to, or nothing. */
enum class Help { NONE, PLACES, LINES }

/** What a turn changed for the runners before it: whom it saved from the owls, and whom it gave away. */
class News(private val before: Frame? = null, private val now: Frame? = null, val cost: Boolean = false) {
    private fun changed(caught: Boolean) = if (before == null || now == null) emptyList() else before.runners.filter { b ->
        (b.caughtAt >= 0) != caught && (now.runners[b.who].caughtAt >= 0) == caught
    }.map { Runner.entries[it.who].label }

    /** Whoever just ran was caught. */
    val out = now != null && now.runners.last().caughtAt >= 0

    /** Whoever just ran lit nothing and used nothing. */
    val idle = now != null && now.runners.last().let { it.matches == MATCHES && it.usesLeft == Runner.entries[it.who].uses }
    val saved = changed(caught = false)

    /** It was the ninth lantern that saved them: then the owls fall asleep. */
    val lullaby = saved.isNotEmpty() && now!!.asleep && before!!.runners.all { Runner.entries[it.who].label !in saved || it.caughtAt >= now.takenAt.max() }

    /** Whoever is caught now and wasn't before, or is caught sooner. */
    val lost = changed(caught = true) + sooner()

    private fun sooner() = if (before == null || now == null) emptyList() else before.runners.filter { b ->
        val at = now.runners[b.who].caughtAt
        at >= 0 && at + SAVED_AFTER < b.caughtAt
    }.map { Runner.entries[it.who].label }

    /** It was the dummy that made an owl look at one of them. */
    val dummy = now != null && (out || lost.isNotEmpty()) && now.runners.any { it.lured && (it.who == now.runners.last().who || Runner.entries[it.who].label in lost) }

    /** Saved for a moment, and then caught after all. */
    val again = if (before == null || now == null) emptyList() else before.runners.filter { b ->
        b.caughtAt >= 0 && now.runners[b.who].caughtAt > b.caughtAt + SAVED_AFTER
    }.map { Runner.entries[it.who].label }
    /** Nothing went wrong. */
    val well get() = !out && !idle && lost.isEmpty()
    val any = out || idle || saved.isNotEmpty() || lost.isNotEmpty() || again.isNotEmpty()
    val all = now?.takenAt?.count { it >= 0 } == LIGHTS
}
