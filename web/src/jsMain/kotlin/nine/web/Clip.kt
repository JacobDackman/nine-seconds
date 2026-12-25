package nine.web

import kotlinx.browser.window
import nine.TICKS_PER_SECOND
import org.w3c.files.Blob

/**
 * Films a run as it is drawn in light, for posting: the run until a moment after the ninth lantern, then the finished picture. The browser can only
 * record as fast as people watch, so this starts by itself behind the score and [done] is called when it is ready.
 */
class Clip private constructor(private val poster: Poster, private val lights: Int, private val type: String, sound: Sound, private val done: (Blob) -> Unit) {
    /** What is being filmed, as it stands. */
    val canvas = canvas(poster.width, poster.height)
    private val pen = canvas.pen()
    private val still = canvas(poster.width, poster.height).also { poster.finish(it.pen()) }
    private val band = sound.recorded()
    private val recorder: dynamic
    private var began = -1.0
    private var drawn = -1.0
    private var tick = 0
    private var over = false

    /** From 0 to 1. */
    var progress = 0.0
        private set

    init {
        poster.watch(pen, 0)
        val film = canvas.asDynamic().captureStream(FRAMES)
        band?.let { film.addTrack(it.stream.getAudioTracks()[0]) }
        val how = js("({})")
        how.mimeType = type
        how.videoBitsPerSecond = 5_000_000
        recorder = js("(s, o) => new MediaRecorder(s, o)")(film, how)
        val parts = js("[]")
        recorder.ondataavailable = { e: dynamic -> parts.push(e.data) }
        recorder.onstop = {
            for (t in film.getTracks()) t.stop()
            if (progress >= 1) done(js("(p, t) => new Blob(p, { type: t })")(parts, type.substringBefore(';')) as Blob)
        }
    }

    /** Draws what is due at [time], in seconds, and tells whether anything was. */
    fun show(time: Double): Boolean {
        if (over) return false
        // After a pause, such as a page in the background, it goes on where it was.
        if (drawn < 0) began = time + LEAD else if (time - drawn > MOST_WAIT) began += time - drawn - 1.0 / FRAMES
        if (time - drawn < 0.9 / FRAMES) return false
        // The finished picture hangs there for a moment first.
        if (time < began) {
            drawn = time
            return false
        }
        if (recorder.state == "inactive") recorder.start()
        drawn = time
        val now = ((time - began) * TICKS_PER_SECOND).toInt()
        while (tick < poster.length && tick < now) {
            // Outside the call below: without a band that isn't made at all, and this would never end.
            tick++
            band?.hear(poster.at(tick))
            if (tick == poster.length) band?.end(lights)
        }
        if (tick < poster.length) poster.watch(pen, tick) else {
            pen.globalAlpha = 0.2
            pen.drawImage(still, 0.0, 0.0)
            pen.globalAlpha = 1.0
        }
        progress = now.toDouble() / (poster.length + STILL_TICKS)
        if (progress >= 1) stop()
        return true
    }

    /** Ends it, finished or not. */
    fun stop() {
        if (over) return
        over = true
        if (recorder.state != "inactive") recorder.stop()
    }

    companion object {
        private const val FRAMES = 30
        private const val STILL_TICKS = 3 * TICKS_PER_SECOND
        private const val MOST_WAIT = 0.5

        /** Seconds before it begins. */
        private const val LEAD = 2.5

        /** The size of the picture, against the one to save. */
        private const val SIZE = 2.0 / 3

        /** What phones and networks take first. */
        private val TYPES = listOf("video/mp4;codecs=avc1.42E01F,mp4a.40.2", "video/webm;codecs=vp9,opus", "video/webm", "video/mp4")

        private val type = TYPES.firstOrNull { t ->
            val maker = window.asDynamic().MediaRecorder
            maker != undefined && maker.isTypeSupported(t) as Boolean
        }

        /** Whether this browser can film. */
        val possible get() = type != null

        /** Starts filming [run], if this browser can. */
        fun of(run: Entry, cause: String?, stage: Stage, code: org.w3c.dom.HTMLCanvasElement?, sound: Sound, done: (Blob) -> Unit): Clip? {
            return try {
                type?.let { Clip(Poster(run, cause, stage, code, SIZE), run.lights, it, sound, done) }
            } catch (_: Throwable) {
                null
            }
        }
    }
}
