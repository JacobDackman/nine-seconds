package nine.web

import nine.CIRCLE
import nine.LIGHTS
import nine.MAPS
import nine.Runner
import nine.World
import org.w3c.dom.CENTER
import org.w3c.dom.CanvasLineJoin
import org.w3c.dom.CanvasTextAlign
import org.w3c.dom.HTMLCanvasElement
import org.w3c.dom.LEFT
import org.w3c.dom.RIGHT
import org.w3c.dom.ROUND
import kotlin.random.Random

private const val WIDE = 1080
private const val HIGH = 1350

/** A run as one picture to keep and to post: the paths of all five, the score, and the code that lets others play against it. */
fun photo(run: Entry, stage: Stage, code: HTMLCanvasElement?): HTMLCanvasElement {
    val map = MAPS[run.replay.map]
    val reel = Reel(map, run.replay.tracks)
    val frame = reel.photo()
    return canvas(WIDE, HIGH).also { it.pen().run {
        val middle = WIDE / 2.0
        fillStyle = createLinearGradient(0.0, 0.0, 0.0, HIGH.toDouble()).apply {
            addColorStop(0.0, "#1a1c4e")
            addColorStop(0.5, "#5a4a9c")
            addColorStop(0.8, "#e58a8a")
            addColorStop(1.0, "#ffc98a")
        }
        fillRect(0.0, 0.0, WIDE.toDouble(), HIGH.toDouble())
        val random = Random(9)
        fillStyle = "rgba(255,255,255,.8)"
        repeat(70) { fillRect(random.nextDouble() * WIDE, random.nextDouble() * 420, 3.0, 3.0) }

        lineJoin = CanvasLineJoin.ROUND
        title("${run.lights} of $LIGHTS", middle, 176.0, 170, GLOW, 30.0)
        title(run.crew, middle, 250.0, 60, PAPER, 14.0)
        font = "800 34px Figtree"
        fillStyle = "#fff"
        fillText(boast(run), middle, 312.0)

        val tile = (WIDE - 70.0) / map.width
        stage.exposure(this, (WIDE - map.width * tile) / 2, 374.0, tile, frame, reel.trails())

        // Who lit how many.
        val bottom = 1165.0
        val step = if (code == null) 200.0 else 148.0
        val first = if (code == null) middle - 2 * step else 95.0
        for (who in Runner.entries) {
            val x = first + who.ordinal * step
            at(x, bottom, 150.0) { runner(who.ordinal, CIRCLE / 8, 0.0, false) }
            title(who.label, x, bottom + 54, 42, TINTS[who.ordinal], 11.0)
            val lit = frame.takenBy.indices.count { frame.takenAt[it] >= 0 && frame.takenBy[it] == who.ordinal }
            for (k in 0 until lit) at(x + (k - (lit - 1) / 2.0) * 34, bottom + 92) {
                inked(GLOW, 5.0) { oval(0.0, 0.0, 12.0) }
            }
        }
        if (code != null) {
            asDynamic().imageSmoothingEnabled = false
            val side = code.width * maxOf(1, 262 / code.width).toDouble()
            drawImage(code, WIDE - 45 - side, HIGH - 62 - side, side, side)
        }
        font = "800 34px Figtree"
        fillStyle = INK
        textAlign = CanvasTextAlign.LEFT
        fillText("Nine Seconds, ${map.name}", 45.0, HIGH - 30.0)
        textAlign = CanvasTextAlign.RIGHT
        fillText("Can you beat it?", WIDE - 45.0, HIGH - 30.0)
    } }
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

private fun Pen.title(text: String, x: Double, y: Double, size: Int, color: String, edge: Double) {
    font = "${size}px 'Lilita One'"
    textAlign = CanvasTextAlign.CENTER
    strokeStyle = INK
    lineWidth = edge
    strokeText(text, x, y)
    fillStyle = color
    fillText(text, x, y)
}
