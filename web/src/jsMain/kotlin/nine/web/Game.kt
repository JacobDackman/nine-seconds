package nine.web

import nine.*

/**
 * One go at a rooftop, from the first runner to the replay everybody watches. With no [mapNumber] it is the warm-up.
 * [fresh] if it is the crew's first. A crew that is still [learning] gets time: to read what the cards say, and to think
 * while its runner stands.
 */
class Game(private val mapNumber: Int?, private val crew: Int, private val side: Int, private val input: Input, private val sound: Sound,
           val fresh: Boolean = false, val learning: Boolean = false) {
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
    val mayRedo get() = !warmUp && (phase == Phase.PLAY || !news.all) && !(anew && phase == Phase.READY && since < ANEW_TICKS) && (if (phase == Phase.REWIND || phase == Phase.PLAY) me else if (phase == Phase.READY) me - 1 else -1).let { it >= 0 && it !in redone }

    /** All five have run and one turn may still be taken again: time to think. */
    val lastWord get() = phase == Phase.REWIND && !warmUp && me == Runner.entries.lastIndex && mayRedo

    /** Somebody pressed the button although only moving starts the clock. */
    var nudge = 0
        private set

    /** The turn of the warm-up just played left a lantern dark, so the same runner has another go. */
    var again = false
        private set
    private var goes = 0

    /** The warm-up is done: its last turn stays as it ended, for a moment. */
    val over get() = warmUp && !again && me == reel.map.starts.lastIndex && (phase == Phase.REWIND || phase == Phase.END)

    private var still = 0
    private var ran = false

    /** Somebody has seen enough of the rewind. */
    private var hasty = false

    /** What the replay takes its time for: the ninth lantern, or else the best thing the crew did together. */
    var moment: Moment? = null
        private set
    val slow get() = phase == Phase.SHOW && moment?.let { frame.tick in it.tick - SLOW_BEFORE..it.tick + SLOW_AFTER } == true

    /** That has just happened, so it may be told. */
    val telling get() = phase == Phase.SHOW && moment?.let { frame.tick >= it.tick } == true
    private var step = 0

    /** Ticks for one. A newcomer who hasn't asked for it still wants to see what happens. */
    val pace get() = if (!hurry) 1 else if (learning && !done) 2 else 4

    /** Whoever is learning stands and thinks, so time slows down. Nine seconds stay nine seconds: these are only longer ones. */
    val calm: Boolean
        get() {
            if (phase != Phase.PLAY || !learning || hurry || spare > 0 || frame.asleep) return false
            val b = frame.runners.last()
            // Without a match there is less to think about.
            return b.leap == 0 && still in CALM_AFTER..if (b.matches > 0) Int.MAX_VALUE else 2 * PONDER_TICKS
        }

    /** While time is slow, runners are on their way from the frame before: this far, from 0 to 1. */
    val part get() = if (slow || calm) (step + 1.0) / SLOW else 1.0
    val earlier get() = reel.earlier
    private var lingered = 0

    /** Whoever plays has said that this runner is done. Any move takes it back. */
    private var done = false

    /** An owl is looking at somebody, or has just caught them. Once all nine are lit the owls sleep. */
    private val tense get() = !frame.asleep && frame.runners.any { if (it.caughtAt < 0) it.seen > 0 else frame.tick - it.caughtAt < CAUGHT_TICKS }

    /** The runner stands still with a match or a power left. Only the player knows whether that is a plan. */
    val mayFinish get() = phase == Phase.PLAY && !warmUp && !done && !hurry && !tense && still > PONDER_TICKS

    fun finish() {
        if (mayFinish) done = true
    }

    /** Nothing left to do for this runner, so time may fly. But nobody gets caught in a blur. */
    val hurry: Boolean
        get() {
            if (phase != Phase.PLAY || warmUp || tense) return false
            if (done) return true
            val b = frame.runners.last()
            val timing = b.usesLeft > 0 && (me == Runner.MIST.ordinal || me == Runner.JIG.ordinal)
            // Brick may be waiting for the right moment to put one more brick on a plate.
            val brick = me == Runner.BRICK.ordinal && b.usesLeft > 0 && frame.weights.size < reel.map.plates
            return still > (if (brick) 4 * STILL_TICKS else STILL_TICKS) && (frame.asleep || b.caughtAt >= 0 || (b.matches == 0 && !timing))
        }

    fun tick() {
        since++
        // Whoever has read enough moves on by moving.
        val eager = (input.way > 0 && !ran) || (input.pressed && input.kind != Input.Kind.PAD)
        ran = input.way > 0
        if (nudge > 0) nudge--
        if (mayRedo && phase != Phase.PLAY && input.kind == Input.Kind.PAD) {
            held = if (input.button && (held > 0 || input.pressed)) held + 1 else 0
            if (held >= HOLD_TICKS) return redo()
        }
        when (phase) {
            Phase.READY -> if (input.way > 0 && since > SETTLE) {
                enter(Phase.PLAY)
                still = 0
                play()
            } else if (input.pressed) nudge = NUDGE_TICKS
            Phase.PLAY -> if (calm && input.way == 0 && !input.button) {
                step = (step + 1) % SLOW
                if (step == 0) play() else still++
            } else {
                step = SLOW - 1
                play()
            }
            Phase.REWIND -> {
                // Slow at both ends, fast in between.
                val rewind = if (learning) LEARNERS_REWIND_TICKS else REWIND_TICKS
                val t = minOf(1.0, since.toDouble() / rewind)
                if (!over) reel.windTo((length * (1 - t * t * (3 - 2 * t))).toInt())
                val read = if (lastWord) LAST_WORD_TICKS else if (news.out) READ_TICKS + MORE_TICKS else if (me > 1 && !news.any) SHORT_TICKS else READ_TICKS
                // A thumb that is still on its way from the last turn is no sign that a newcomer has read the card.
                if (eager && since > if (learning) rewind + SETTLE else rewind / 3) hasty = true
                if ((since >= (if (learning && !lastWord) 2 * read else read) || (hasty && since > rewind)) && held == 0) next()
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
        still = if (input.way == 0 && !input.button) still + 1 else 0
        if (still == 0) done = false
        // In the first turn of the warm-up nobody has heard of a button yet.
        reel.tracks.last().add(input.way, input.button && !(warmUp && me == 0))
        advance()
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
        again = warmUp && ++goes < MOST_GOES && frame.takenAt.count { it >= 0 } < MATCHES * (me + 1)
        enter(Phase.REWIND)
        if (!over) sound.rewind()
    }

    private fun advance() {
        reel.advance()
        sound.hear(reel.frame)
        if (phase == Phase.PLAY && before != null && frame.runners.any { frame.safe(it, before!!) == SAVED_AFTER }) sound.saved()
    }

    /** No more redo: on to the replay. */
    fun go() {
        if (lastWord) hasty = true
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
            reel = Reel(reel.map, reel.tracks.take(me) + Track())
            trails = trails.take(me)
            sound.ready()
            return enter(Phase.READY)
        }
        goes = 0
        anew = false
        before = reel.last
        if (me < reel.map.starts.lastIndex) {
            me++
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
        reel = Reel(reel.map, reel.tracks.take(me) + Track())
        // What the turns before that one came to can be worked out again.
        val rest = if (me == 0) null else Reel(reel.map, reel.tracks.take(me)).also { while (!it.done) it.advance() }
        before = rest?.last
        catches = rest?.catches().orEmpty()
        trails = trails.take(me)
        sound.ready()
        anew = true
        enter(Phase.READY)
    }

    private fun enter(p: Phase) {
        phase = p
        since = 0
        held = 0
        hasty = false
        done = false
    }

    private companion object {
        const val REWIND_TICKS = TICKS_PER_SECOND
        const val LEARNERS_REWIND_TICKS = 3 * TICKS_PER_SECOND / 2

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

        /** Standing still for so long looks like being done. */
        const val PONDER_TICKS = 3 * TICKS_PER_SECOND / 2

        /** Ticks before a new turn takes input, so that a key still held from the last one doesn't start it. */
        const val SETTLE = 24
    }
}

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
    val any = out || idle || saved.isNotEmpty() || lost.isNotEmpty() || again.isNotEmpty()
    val all = now?.takenAt?.count { it >= 0 } == LIGHTS
}
