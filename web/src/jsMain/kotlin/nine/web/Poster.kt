package nine.web

import nine.*
import org.w3c.dom.*
import kotlin.random.Random

/**
 * A run as one picture to keep and to post: the paths of all five, the score, and the code that lets others play
 * against it. [cause] says for which team or at what event. The same picture can also be watched as it comes about. [scale] is its size, 1 being 1080 by 1350.
 */
class Poster(private val run: Entry, private val cause: String?, private val stage: Stage, private val code: HTMLCanvasElement?, private val scale: Double = 1.0) {
    private val map = MAPS[run.replay.map]
    private val reel = Reel(map, run.replay.tracks)
    private val best = reel.bestMoment()
    private val trails = reel.trails()
    private val said = boast(run)
    private val tile = (WIDE - 70.0) / map.width
    private val left = (WIDE - map.width * tile) / 2
    val width = (WIDE * scale).toInt()
    val height = (HIGH * scale).toInt()

    /** All that never changes. */
    private val ground = canvas(width, height).also { it.pen().run {
        val sky = createLinearGradient(0.0, 0.0, 0.0, height.toDouble())
        for ((at, color) in listOf(0.0 to "#1a1c4e", 0.5 to "#5a4a9c", 0.8 to "#e58a8a", 1.0 to "#ffc98a")) sky.addColorStop(at, color)
        fillStyle = sky
        fillRect(0.0, 0.0, width.toDouble(), height.toDouble())
        val random = Random(9)
        fillStyle = "rgba(255,255,255,.8)"
        repeat(70) { fillRect(random.nextDouble() * width, random.nextDouble() * 420 * scale, 3 * scale, 3 * scale) }
        drawImage(stage.night(map, this, left * scale, TOP * scale, tile * scale), 0.0, 0.0)
        if (code != null) {
            asDynamic().imageSmoothingEnabled = false
            // Every dot of the code gets the same whole number of points, or phones can't read it.
            val side = code.width * maxOf(1, (262 * scale).toInt() / code.width)
            drawImage(code, (width - (45 * scale).toInt() - side).toDouble(), (height - (62 * scale).toInt() - side).toDouble(), side.toDouble(), side.toDouble())
        }
        scale(scale, scale)
        font = "800 34px Figtree"
        fillStyle = INK
        textAlign = CanvasTextAlign.LEFT
        fillText("Nine Seconds, ${map.name}", 45.0, HIGH - 30.0)
        textAlign = CanvasTextAlign.RIGHT
        fillText("Can you beat it?", WIDE - 45.0, HIGH - 30.0)
    } }

    /** The finished picture. */
    fun finish(on: Pen) = paint(on, best, trails, said, live = false)

    /** The picture as it is at [tick] of the run. */
    fun watch(on: Pen, tick: Int) {
        val f = at(tick)
        val paths = trails.mapIndexed { who, trail -> trail.take(tick / Reel.TRAIL_TICKS + 1) + (f.runners[who].x to f.runners[who].y) }
        paint(on, f, paths, "${f.takenAt.count { it >= 0 }} lit, ${seconds(TURN_TICKS - 1 - if (f.asleep) f.takenAt.max() else minOf(tick, TURN_TICKS - 1))} s left", live = true)
    }

    /** Ticks worth filming. */
    val length = if (reel.last.asleep) minOf(TURN_TICKS, reel.last.takenAt.max() + Reel.JOY_TICKS) else TURN_TICKS

    fun at(tick: Int): Frame {
        reel.windTo(tick)
        return reel.frame
    }

    private fun paint(on: Pen, f: Frame, paths: List<List<Pair<Int, Int>>>, line: String, live: Boolean) = on.run {
        drawImage(ground, 0.0, 0.0)
        save()
        scale(scale, scale)
        lineJoin = CanvasLineJoin.ROUND
        val middle = WIDE / 2.0
        // While the run is still coming about, half a score beside the real one would only confuse.
        title(if (live) "Nine Seconds" else "${f.takenAt.count { it >= 0 }} of $LIGHTS", middle, 176.0, if (live) 150 else 170, GLOW, 30.0)
        title(listOfNotNull(run.crew, cause).joinToString(" "), middle, 250.0, 60, PAPER, 14.0, WIDE - 90.0)
        font = "800 34px Figtree"
        fillStyle = "#fff"
        fillText(line, middle, 312.0)
        stage.lightPaths(this, left, TOP, tile, f, paths, live)

        // Who lit how many.
        val bottom = 1165.0
        val step = if (code == null) 200.0 else 148.0
        val first = if (code == null) middle - 2 * step else 95.0
        for (who in Runner.entries) {
            val x = first + who.ordinal * step
            at(x, bottom, 150.0) { runner(who.ordinal, CIRCLE / 8, 0.0, false) }
            title(who.label, x, bottom + 54, 44, TINTS[who.ordinal], 8.0)
            val lit = f.takenBy.indices.count { f.takenAt[it] >= 0 && f.takenBy[it] == who.ordinal }
            for (k in 0 until lit) at(x + (k - (lit - 1) / 2.0) * 34, bottom + 92) {
                inked(GLOW, 5.0) { oval(0.0, 0.0, 12.0) }
            }
        }
        restore()
    }

    private companion object {
        const val WIDE = 1080
        const val HIGH = 1350

        /** Where the rooftop begins. */
        const val TOP = 374.0
    }
}

/** The best thing to say about a run: whom somebody saved, or who lit the last lantern. */
private fun boast(run: Entry): String {
    val map = MAPS[run.replay.map]
    val after = Runner.entries.map { World.play(map, run.replay.tracks.take(it.ordinal + 1)) }
    for (who in Runner.entries.drop(1).reversed()) {
        val saved = after[who.ordinal - 1].bodies.filter { it.caught && !after.last().bodies[it.who].caught && !after[who.ordinal].bodies[it.who].caught }
        if (saved.isNotEmpty()) return "${who.label} saved ${saved.joinToString(" and ") { Runner.entries[it.who].label }} from the owl"
    }
    val end = after.last()
    val last = Runner.entries.getOrNull(end.takenBy[end.takenAt.indexOf(end.lastLight)])?.label
    val caught = end.bodies.filter { it.caught }.map { Runner.entries[it.who].label }
    return when {
        run.lights == LIGHTS -> "$last lit the ninth with ${seconds(run.left)} s left"
        caught.isNotEmpty() -> "The owl got ${caught.joinToString(" and ")}"
        else -> "Five runs, one after another, all in the same nine seconds"
    }
}

/** Large words with an edge, made smaller if they would be wider than [most]. */
private fun Pen.title(text: String, x: Double, y: Double, size: Int, color: String, edge: Double, most: Double = Double.MAX_VALUE) {
    font = "${size}px 'Lilita One'"
    val wide = measureText(text).width
    if (wide > most) font = "${size * most / wide}px 'Lilita One'"
    textAlign = CanvasTextAlign.CENTER
    strokeStyle = INK
    lineWidth = edge
    strokeText(text, x, y)
    fillStyle = color
    fillText(text, x, y)
}
