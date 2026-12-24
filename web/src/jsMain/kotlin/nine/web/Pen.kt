package nine.web

import org.w3c.dom.CanvasRenderingContext2D
import org.w3c.dom.HTMLCanvasElement
import kotlinx.browser.document
import kotlin.math.PI

typealias Pen = CanvasRenderingContext2D

const val INK = "#1b2140"
const val PAPER = "#fff8ea"
const val DANGER = "#ff5247"
const val GLOW = "#ffd23f"

/** The team's colors, in playing order. */
val TINTS = listOf("#f5822a", "#27a567", "#2979e6", "#8d55d8", "#ea4397")

/** Plates and gates: each pair has a color and a mark of its own, so color is never the only clue. */
val PAIRS = listOf("#12a5a5", "#c0469b", "#6b7f1f", "#4d63d8")

fun canvas(width: Int, height: Int) = (document.createElement("canvas") as HTMLCanvasElement).also {
    it.width = width
    it.height = height
}

fun HTMLCanvasElement.pen() = getContext("2d") as Pen

/** Draws in a frame of its own and puts everything back after. */
inline fun Pen.at(x: Double, y: Double, scale: Double = 1.0, draw: Pen.() -> Unit) {
    save()
    translate(x, y)
    if (scale != 1.0) scale(scale, scale)
    draw()
    restore()
}

inline fun Pen.fill(color: String, path: Pen.() -> Unit) {
    fillStyle = color
    beginPath()
    path()
    fill()
}

inline fun Pen.line(color: String, width: Double, path: Pen.() -> Unit) {
    strokeStyle = color
    lineWidth = width
    beginPath()
    path()
    stroke()
}

/** A shape in ink outline. */
inline fun Pen.inked(color: String, width: Double, path: Pen.() -> Unit) {
    beginPath()
    path()
    fillStyle = color
    fill()
    strokeStyle = INK
    lineWidth = width
    stroke()
}

fun Pen.oval(x: Double, y: Double, rx: Double, ry: Double = rx) {
    moveTo(x + rx, y)
    ellipse(x, y, rx, ry, 0.0, 0.0, 2 * PI)
}

fun Pen.box(x: Double, y: Double, w: Double, h: Double, r: Double = 0.0) {
    if (r == 0.0) rect(x, y, w, h) else {
        moveTo(x + r, y)
        arcTo(x + w, y, x + w, y + h, r)
        arcTo(x + w, y + h, x, y + h, r)
        arcTo(x, y + h, x, y, r)
        arcTo(x, y, x + w, y, r)
        closePath()
    }
}

fun Pen.corners(vararg at: Double) {
    for (i in at.indices step 2) if (i == 0) moveTo(at[0], at[1]) else lineTo(at[i], at[i + 1])
    closePath()
}

/** The mark of a plate and its gate: circle, triangle, square, diamond. */
fun Pen.mark(pair: Int, r: Double) = when (pair) {
    0 -> oval(0.0, 0.0, r)
    1 -> corners(0.0, -r * 1.15, r * 1.1, r * 0.8, -r * 1.1, r * 0.8)
    2 -> box(-r * 0.9, -r * 0.9, r * 1.8, r * 1.8)
    else -> corners(0.0, -r * 1.25, r * 1.1, 0.0, 0.0, r * 1.25, -r * 1.1, 0.0)
}
