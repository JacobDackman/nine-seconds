package nine.web

import kotlinx.browser.window
import nine.LIGHTS
import nine.Runner
import nine.TICKS_PER_SECOND
import nine.TURN_TICKS
import kotlin.math.pow

/** Sixteenth notes in a turn: nine seconds are exactly four bars. */
private const val STEPS = 64
private const val BAR = 16

/** Milliseconds a browser gets to turn the sound on. */
private const val WAKING = 400

/**
 * All sound is made here from plain waves, nothing is recorded. A turn is a four bar loop and every runner is an
 * instrument that plays while they run and falls silent when they stand or get caught. So with every turn the band
 * grows, and the last replay is the tune the five runs make together.
 */
class Sound private constructor(private val context: dynamic, private val tape: dynamic) {
    constructor() : this(js("new (window.AudioContext || window.webkitAudioContext)()"), null)

    private val out: dynamic = context.createGain()
    private val hall: dynamic = context.createConvolver()
    private val hiss: dynamic
    private var lastStep = -1
    private val playing = DoubleArray(Runner.entries.size)

    var muted = tape == null && Store[MUTED] != null
        set(value) {
            field = value
            Store[MUTED] = if (value) "1" else null
            out.gain.setTargetAtTime(if (value) 0 else LOUDNESS, context.currentTime, 0.02)
        }

    init {
        val press = context.createDynamicsCompressor()
        out.gain.value = if (muted) 0 else LOUDNESS
        out.connect(press)
        press.connect(tape ?: context.destination)
        hiss = noise(1.0) { 1.0 }
        hall.buffer = noise(1.3) { (1 - it).pow(3) }
        val wet = context.createGain()
        wet.gain.value = 0.22
        hall.connect(wet)
        wet.connect(out)
        // Browsers keep quiet until the visitor does something.
        if (tape == null) for (e in listOf("pointerdown", "keydown")) window.addEventListener(e, { context.resume() })
    }

    /** Whether the browser still waits for a click, a key or a tap. A gamepad doesn't count for it. */
    val asleep get() = context.state != "running"

    /** Does [then] once there is sound, or a moment later if there is none. */
    fun wake(then: () -> Unit) {
        if (!asleep) return then()
        var waiting = true
        val go = {
            if (waiting) {
                waiting = false
                then()
            }
        }
        context.resume().then({ _: dynamic -> go() }, { _: dynamic -> go() })
        window.setTimeout(go, WAKING)
    }

    /** The same band once more, heard by nobody but a recorder. None while the browser keeps quiet. */
    fun recorded() = if (context.state == "running") Sound(context, context.createMediaStreamDestination()) else null

    /** What a recorder gets to hear. */
    val stream get() = tape.stream

    private fun noise(seconds: Double, shape: (Double) -> Double): dynamic {
        val rate = context.sampleRate as Int
        val n = (rate * seconds).toInt()
        val buffer = context.createBuffer(1, n, rate)
        val data = buffer.getChannelData(0)
        for (i in 0 until n) data[i] = (kotlin.random.Random.nextDouble() * 2 - 1) * shape(i.toDouble() / n)
        return buffer
    }

    /** A game without a sound is still a game. */
    private inline fun safely(play: () -> Unit) {
        try {
            play()
        } catch (_: Throwable) {
            // Then this one isn't heard.
        }
    }

    /** Plays what belongs to a tick: the band, and whatever just happened. */
    fun hear(f: Frame) = safely {
        // Before the first click nothing may sound, and what is asked for then would all come at once later.
        if (context.state != "running") return@safely
        for (b in f.runners) {
            // With all nine lit the whole band plays to the end.
            val on = f.asleep || (b.moving && b.caughtAt < 0)
            playing[b.who] = if (on) 1.0 else playing[b.who] * 0.9
        }
        val step = f.tick * STEPS / TURN_TICKS
        if (step != lastStep && step < STEPS) {
            lastStep = step
            for (b in f.runners) if (playing[b.who] > 0.15) part(b.who, step, playing[b.who])
            if (step % 4 == 0) tick(TURN_TICKS - f.tick <= 3 * TICKS_PER_SECOND)
        }
        for (e in f.events) when (e.kind) {
            nine.Event.Kind.LIGHT -> chime(f.takenAt.count { it >= 0 })
            nine.Event.Kind.CAUGHT -> hoot()
            nine.Event.Kind.GATE_OPEN -> {
                note(57, 0.12, 0.25, "square", cut = 900.0)
                note(64, 0.2, 0.25, "square", at = 0.09, cut = 1200.0)
            }
            nine.Event.Kind.GATE_SHUT -> note(45, 0.18, 0.3, "square", cut = 700.0)
            nine.Event.Kind.WEIGHT -> thud(0.7)
            nine.Event.Kind.BRIDGE -> for (i in 0..3) knock(i * 0.05, 900.0 + i * 160)
            nine.Event.Kind.LEAP -> breath(0.3, 500.0, 2600.0, 0.35)
            nine.Event.Kind.LAND -> thud(0.4)
            nine.Event.Kind.FOG -> breath(0.9, 2200.0, 300.0, 0.4)
            nine.Event.Kind.DECOY -> for (i in 0..5) note(88 + (i % 2) * 4, 0.1, 0.12, "triangle", at = i * 0.06)
            nine.Event.Kind.NOPE -> note(50, 0.07, 0.2, "square", cut = 500.0)
        }
    }

    /** What each runner adds to the tune at a step. */
    private fun part(who: Int, step: Int, loud: Double) {
        val bar = step / BAR
        val at = step % BAR
        val chord = CHORDS[bar]
        when (Runner.entries[who]) {
            Runner.BRICK -> when (at) {
                0, 6, 8 -> thud(0.55 * loud)
                4, 12 -> breath(0.12, 1800.0, 1400.0, 0.4 * loud)
                14 -> if (bar % 2 == 1) breath(0.06, 1800.0, 1400.0, 0.25 * loud)
                else -> if (at % 2 == 0) breath(0.03, 7000.0, 7000.0, 0.12 * loud)
            }
            Runner.SPAN -> BASS.getOrNull(at)?.let { note(chord[0] - 24 + it, 0.24, 0.42 * loud, "triangle", cut = 700.0) }
            Runner.BOLT -> if (at % 2 == 0 || at == 7 || at == 15) {
                note(chord[listOf(0, 2, 1, 3, 2, 1, 3, 2)[at / 2]] + 12, 0.13, 0.13 * loud, "square", cut = 2600.0, hall = true)
            }
            Runner.MIST -> if (at == 0 || at == 10) for (n in chord) note(n, if (at == 0) 1.3 else 0.8, 0.055 * loud, "sawtooth", cut = 1100.0, soft = 0.12, hall = true)
            Runner.JIG -> TUNE[bar].getOrNull(at)?.let { note(it + 12, 0.35, 0.2 * loud, "sine", hall = true, bell = true) }
        }
    }

    private fun tick(late: Boolean) = knock(0.0, if (late) 2400.0 else 1700.0, if (late) 0.22 else 0.09)

    /** Every lantern sounds a step higher than the one before. */
    private fun chime(count: Int) {
        val n = LADDER[(count - 1).coerceIn(0, LIGHTS - 1)]
        note(n, 0.5, 0.26, "triangle", hall = true, bell = true)
        note(n + 12, 0.6, 0.12, "sine", at = 0.05, hall = true)
    }

    private fun hoot() {
        for ((at, long) in listOf(0.0 to 0.13, 0.19 to 0.34)) slide(430.0, 330.0, long, 0.4, at)
    }

    /** The tape runs back. */
    fun rewind() = safely {
        lastStep = -1
        playing.fill(0.0)
        breath(1.15, 600.0, 4200.0, 0.3)
        slide(180.0, 1500.0, 0.6, 0.12, 0.0, "sawtooth")
        slide(1500.0, 240.0, 0.5, 0.12, 0.6, "sawtooth")
    }

    /** Somebody was kept from the owls. */
    fun saved() = safely {
        for ((i, n) in listOf(77, 81, 84).withIndex()) note(n, 0.35, 0.2, "triangle", at = i * 0.06, hall = true, bell = true)
    }

    fun ready() = safely { note(76, 0.14, 0.16, "triangle", hall = true) }

    /** The last word on a run. */
    fun end(score: Int) = safely {
        lastStep = -1
        playing.fill(0.0)
        val notes = if (score == LIGHTS) listOf(65, 69, 72, 77, 81, 84) else if (score > 5) listOf(65, 69, 72, 77) else listOf(65, 62, 57)
        for ((i, n) in notes.withIndex()) note(n + 12, 0.7, 0.24, "triangle", at = i * 0.11, hall = true, bell = true)
        if (score == LIGHTS) for (n in listOf(53, 60, 65, 69)) note(n, 2.2, 0.1, "sawtooth", at = 0.66, cut = 1800.0, soft = 0.05, hall = true)
    }

    private fun note(
        key: Int, long: Double, loud: Double, wave: String, at: Double = 0.0, cut: Double = 0.0,
        soft: Double = 0.004, hall: Boolean = false, bell: Boolean = false,
    ) {
        val start = context.currentTime as Double + at
        val gain = swell(start, long, loud, soft)
        val pitch = 440 * 2.0.pow((key - 69) / 12.0)
        voice(wave, pitch, start, long, if (cut > 0) filter("lowpass", cut, gain) else gain)
        if (bell) voice("sine", pitch * 4, start, long * 0.35, swell(start, long * 0.35, loud * 0.35, 0.002))
        if (hall) gain.connect(this.hall)
    }

    private fun slide(from: Double, to: Double, long: Double, loud: Double, at: Double, wave: String = "sine") {
        val start = context.currentTime as Double + at
        val o = voice(wave, from, start, long, swell(start, long, loud, 0.02))
        o.frequency.exponentialRampToValueAtTime(to, start + long)
    }

    private fun thud(loud: Double) {
        val start = context.currentTime as Double
        val o = voice("sine", 150.0, start, 0.2, swell(start, 0.2, loud, 0.002))
        o.frequency.exponentialRampToValueAtTime(45, start + 0.12)
    }

    private fun knock(at: Double, pitch: Double, loud: Double = 0.25) {
        val start = context.currentTime as Double + at
        voice("sine", pitch, start, 0.04, swell(start, 0.04, loud, 0.001))
    }

    private fun breath(long: Double, from: Double, to: Double, loud: Double) {
        val start = context.currentTime as Double
        val source = context.createBufferSource()
        source.buffer = hiss
        source.loop = true
        val band = filter("bandpass", from, swell(start, long, loud, minOf(0.05, long / 4)))
        band.frequency.exponentialRampToValueAtTime(to, start + long)
        source.connect(band)
        source.start(start)
        source.stop(start + long + 0.05)
    }

    private fun voice(wave: String, pitch: Double, start: Double, long: Double, into: dynamic): dynamic {
        val o = context.createOscillator()
        o.type = wave
        o.frequency.setValueAtTime(pitch, start)
        o.connect(into)
        o.start(start)
        o.stop(start + long + 0.05)
        return o
    }

    /** A gain that rises in [soft] seconds and dies away over [long]. */
    private fun swell(start: Double, long: Double, loud: Double, soft: Double): dynamic {
        val g = context.createGain()
        g.gain.setValueAtTime(0.0001, start)
        g.gain.linearRampToValueAtTime(loud, start + soft)
        g.gain.exponentialRampToValueAtTime(0.0001, start + long)
        g.connect(out)
        return g
    }

    private fun filter(type: String, pitch: Double, into: dynamic): dynamic {
        val f = context.createBiquadFilter()
        f.type = type
        f.frequency.setValueAtTime(pitch, context.currentTime)
        f.connect(into)
        return f
    }

    private companion object {
        const val MUTED = "nine.muted"
        const val LOUDNESS = 0.8

        /** One chord a bar, as MIDI keys: F, A minor, D minor, B flat. */
        val CHORDS = listOf(listOf(65, 69, 72, 76), listOf(64, 69, 72, 76), listOf(62, 65, 69, 72), listOf(62, 65, 70, 74))
        val BASS = listOf(0, null, null, 0, null, null, 7, null, 0, null, null, 12, null, 7, null, null)
        val TUNE = listOf(
            listOf(77, null, null, 76, null, null, 72, null, null, null, 69, null, 72, null, null, null),
            listOf(76, null, null, 74, null, null, 72, null, null, null, 69, null, 67, null, null, null),
            listOf(69, null, null, 72, null, null, 74, null, null, null, 77, null, 76, null, null, null),
            listOf(74, null, null, 72, null, null, 70, null, 72, null, 74, null, 77, null, 79, null),
        )
        val LADDER = listOf(65, 67, 69, 72, 74, 77, 79, 81, 84)
    }
}
