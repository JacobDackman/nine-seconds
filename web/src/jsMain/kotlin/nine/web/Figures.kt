package nine.web

import nine.CIRCLE
import org.w3c.dom.CanvasLineCap
import org.w3c.dom.CanvasLineJoin
import org.w3c.dom.ROUND
import kotlin.math.PI
import kotlin.math.abs
import kotlin.math.cos
import kotlin.math.sin

/** The cast, drawn in tiles: 1.0 is the width of a tile and (0, 0) is where the feet are. */

private const val THIN = 0.045
private val SKINS = listOf("#f2c49b", "#8a5a3c", "#fbdcc0", "#c98d62", "#6b4430")
private val HAIR = listOf("#5a3a28", "#20222f", "#ffdf6b", "#3b2a4a", "#241a22")

private fun shade(color: String, by: Double): String {
    val n = color.drop(1).toInt(16)
    val parts = listOf(n shr 16, n shr 8 and 255, n and 255).map { c -> (if (by < 0) c * (1 + by) else c + (255 - c) * by).toInt() }
    return "rgb(${parts.joinToString(",")})"
}

/**
 * A runner. [stride] turns the legs, [facing] is an angle in steps, [air] is how high a leap is right now.
 */
fun Pen.runner(who: Int, facing: Int, stride: Double, moving: Boolean, air: Double = 0.0) {
    val tint = TINTS[who]
    val a = facing * 2 * PI / CIRCLE
    val side = cos(a)
    val away = sin(a) < -0.5
    val swing = if (moving) sin(stride) else 0.0
    val bounce = if (moving) abs(cos(stride)) * 0.05 else 0.0
    fill("rgba(27,33,64,.25)") { oval(0.0, 0.0, 0.3 - air * 0.08, 0.12 - air * 0.03) }
    at(0.0, -air - bounce) {
        lineCap = CanvasLineCap.ROUND
        lineJoin = CanvasLineJoin.ROUND
        for (s in doubleArrayOf(-1.0, 1.0)) {
            inked(shade(tint, -0.45), THIN) { oval(s * 0.11 + side * swing * s * 0.13, -0.05 - maxOf(0.0, swing * s) * 0.09, 0.095, 0.075) }
        }
        if (who == 1 && !away) plank(side)
        if (who == 3) cape(swing, side)
        // Body
        inked(tint, THIN) { box(-0.2, -0.42, 0.4, 0.36, 0.14) }
        fill(shade(tint, 0.35)) { box(-0.13, -0.34, 0.26, 0.09, 0.04) }
        if (who == 1 && away) plank(side)
        // Hands
        for (s in doubleArrayOf(-1.0, 1.0)) inked(SKINS[who], THIN) { oval(s * 0.23 - side * swing * s * 0.1, -0.25, 0.065) }
        at(side * 0.03, -0.62) {
            if (who == 2) spikes(side)
            inked(if (away) HAIR[who] else SKINS[who], THIN) { oval(0.0, 0.0, 0.27, 0.25) }
            if (!away) face(side)
            when (who) {
                0 -> helmet(tint, side)
                1 -> beanie(tint)
                2 -> headband(tint, side, swing)
                3 -> hood(tint, away)
                4 -> bells(tint, stride, moving)
            }
        }
    }
}

private fun Pen.face(side: Double) {
    for (s in doubleArrayOf(-1.0, 1.0)) {
        fill(INK) { oval(side * 0.1 + s * 0.085, 0.045, 0.034, 0.05) }
        fill("#fff") { oval(side * 0.1 + s * 0.085 + 0.01, 0.028, 0.012) }
    }
    line(INK, 0.028) { arc(side * 0.12, 0.11, 0.045, 0.2, PI - 0.2) }
}

private fun Pen.plank(side: Double) = at(-side * 0.05, -0.3) {
    rotate(-0.5)
    inked("#c98a4b", THIN) { box(-0.4, -0.06, 0.8, 0.12, 0.03) }
}

private fun Pen.cape(swing: Double, side: Double) = inked(shade(TINTS[3], -0.3), THIN) {
    moveTo(-0.17, -0.42)
    quadraticCurveTo(-0.36 - side * 0.08, -0.2, -0.3 - side * 0.12, -0.04 + swing * 0.03)
    lineTo(0.3 - side * 0.12, -0.04 - swing * 0.03)
    quadraticCurveTo(0.36 - side * 0.08, -0.2, 0.17, -0.42)
    closePath()
}

private fun Pen.helmet(tint: String, side: Double) {
    inked(tint, THIN) {
        arc(0.0, -0.05, 0.285, PI, 2 * PI)
        closePath()
    }
    inked(shade(tint, 0.25), THIN) { box(-0.34 + side * 0.05, -0.09, 0.68, 0.085, 0.04) }
    inked(shade(tint, 0.5), THIN) { box(-0.06, -0.36, 0.12, 0.27, 0.05) }
}

private fun Pen.beanie(tint: String) {
    inked(PAPER, THIN) { oval(0.0, -0.36, 0.09) }
    inked(tint, THIN) {
        moveTo(-0.27, -0.06)
        bezierCurveTo(-0.28, -0.42, 0.28, -0.42, 0.27, -0.06)
        closePath()
    }
    inked(shade(tint, 0.4), THIN) { box(-0.3, -0.13, 0.6, 0.11, 0.05) }
}

private fun Pen.spikes(side: Double) = inked(HAIR[2], THIN) {
    corners(
        -0.27, 0.05, -0.4 - side * 0.05, -0.12, -0.26, -0.13, -0.3 - side * 0.08, -0.36, -0.11, -0.25,
        -0.02 - side * 0.1, -0.46, 0.1, -0.25, 0.28 - side * 0.08, -0.37, 0.25, -0.13, 0.4 - side * 0.05, -0.12, 0.27, 0.05,
    )
}

private fun Pen.headband(tint: String, side: Double, swing: Double) {
    for (k in 0..1) line(INK, 0.1) { tail(side, swing, k) }
    for (k in 0..1) line(tint, 0.055) { tail(side, swing, k) }
    inked(tint, THIN) {
        moveTo(-0.265, -0.06)
        quadraticCurveTo(0.0, -0.14, 0.265, -0.06)
        lineTo(0.245, -0.15)
        quadraticCurveTo(0.0, -0.235, -0.245, -0.15)
        closePath()
    }
}

private fun Pen.tail(side: Double, swing: Double, k: Int) {
    val s = if (side >= 0) -1 else 1
    moveTo(s * 0.26, -0.1)
    quadraticCurveTo(s * 0.38, -0.16 + k * 0.1, s * (0.5 - k * 0.06), -0.08 + k * 0.1 + swing * 0.05)
}

private fun Pen.hood(tint: String, away: Boolean) {
    beginPath()
    moveTo(-0.27, 0.16)
    bezierCurveTo(-0.42, -0.2, -0.16, -0.34, 0.06, -0.47)
    bezierCurveTo(0.1, -0.33, 0.42, -0.2, 0.27, 0.16)
    if (away) closePath() else {
        bezierCurveTo(0.24, -0.16, -0.24, -0.16, -0.27, 0.16)
        closePath()
    }
    fillStyle = tint
    fill()
    strokeStyle = INK
    lineWidth = THIN
    stroke()
}

private fun Pen.bells(tint: String, stride: Double, moving: Boolean) {
    val wag = if (moving) sin(stride) * 0.05 else 0.0
    for (s in doubleArrayOf(-1.0, 1.0)) {
        inked(if (s < 0) tint else shade(tint, 0.55), THIN) {
            moveTo(0.0, -0.12)
            quadraticCurveTo(s * 0.1, -0.44, s * 0.36, -0.36 + wag * s)
            quadraticCurveTo(s * 0.22, -0.2, s * 0.28, -0.04)
            closePath()
        }
        inked(GLOW, THIN) { oval(s * 0.38, -0.33 + wag * s, 0.065) }
    }
    inked(tint, THIN) { box(-0.28, -0.13, 0.56, 0.09, 0.04) }
}

/** The owl on its perch. [alarm] from 0 to 1 is how close it is to catching somebody. */
fun Pen.owl(facing: Int, alarm: Double, asleep: Boolean, time: Double) {
    val a = facing * 2 * PI / CIRCLE
    val side = cos(a)
    val deep = sin(a)
    val body = "#5b4a7d"
    lineJoin = CanvasLineJoin.ROUND
    inked("#8a93b8", THIN) { box(-0.38, -0.3, 0.76, 0.62, 0.1) }
    fill("#aab2d2") { box(-0.35, -0.27, 0.7, 0.2, 0.08) }
    at(0.0, -0.22) {
        inked(body, THIN) {
            moveTo(-0.3, 0.02)
            bezierCurveTo(-0.38, -0.5, 0.38, -0.5, 0.3, 0.02)
            closePath()
        }
        fill("#cdbcec") { oval(0.0, -0.08, 0.17, 0.2) }
        for (i in -1..1) line(body, 0.03) { arc(i * 0.09, -0.12 + abs(i) * 0.02, 0.04, 0.2, PI - 0.2) }
        line(body, 0.03) { arc(0.0, -0.02, 0.04, 0.2, PI - 0.2) }
        for (s in doubleArrayOf(-1.0, 1.0)) {
            // Folded wings and claws.
            inked("#46386a", THIN) {
                moveTo(s * 0.2, -0.3)
                quadraticCurveTo(s * 0.46, -0.22, s * 0.31, 0.06)
                quadraticCurveTo(s * 0.17, -0.06, s * 0.2, -0.3)
            }
            for (k in 0..2) fill("#ffb02e") { oval(s * 0.12 + (k - 1) * 0.045, 0.03, 0.026, 0.04) }
        }
        at(side * 0.05, -0.46 + deep * 0.03 - alarm * 0.05 * abs(sin(time * 30))) {
            for (s in doubleArrayOf(-1.0, 1.0)) inked(body, THIN) { corners(s * 0.1, -0.25, s * 0.45, -0.34, s * 0.34, -0.12) }
            inked(body, THIN) { oval(0.0, 0.0, 0.36, 0.3) }
            if (deep > -0.75 || asleep) {
                val look = side * 0.09
                for (s in doubleArrayOf(-1.0, 1.0)) fill("#cdbcec") { oval(look + s * 0.135, 0.02, 0.185, 0.2) }
                for (s in doubleArrayOf(-1.0, 1.0)) {
                    val x = look + s * 0.14
                    inked(if (asleep) "#8d7bb5" else if (alarm > 0) "#ffd9d2" else PAPER, THIN) { oval(x, -0.01, 0.135) }
                    if (asleep) {
                        line(INK, 0.035) { arc(x, -0.03, 0.08, 0.3, PI - 0.3) }
                        continue
                    }
                    fill(DANGER) { oval(x + side * 0.05, -0.01 + deep * 0.05, 0.085) }
                    fill(INK) { oval(x + side * 0.07, -0.01 + deep * 0.07, 0.042) }
                }
                inked("#ffb02e", THIN * 0.8) { corners(look - 0.065, 0.06, look + 0.065, 0.06, look, 0.23) }
            }
        }
    }
}

/** A paper lantern on a short pole, or [loose] in the air. [by] is who lit it, or -1. */
fun Pen.lantern(by: Int, missed: Boolean, time: Double, fresh: Double, loose: Boolean = false) {
    val lit = by >= 0
    if (!loose) {
        fill("rgba(27,33,64,.18)") { oval(0.0, 0.0, 0.18, 0.07) }
        line(INK, 0.06) {
            moveTo(0.0, 0.0)
            lineTo(0.0, -0.3)
        }
    }
    at(0.0, -0.46 + sin(time * 2.4) * 0.015, 1 + fresh * 0.5) {
        inked(if (lit) TINTS[by] else "#9aa3bf", THIN) { box(-0.1, 0.17, 0.2, 0.07, 0.02) }
        inked(if (lit) TINTS[by] else "#9aa3bf", THIN) { box(-0.1, -0.24, 0.2, 0.07, 0.02) }
        inked(if (lit) GLOW else "#f3f0ea", THIN) { oval(0.0, 0.0, 0.24, 0.19) }
        line(if (lit) "#f0a818" else "#c9cbd6", 0.03) {
            ellipse(0.0, 0.0, 0.1, 0.17, 0.0, 0.0, 2 * PI)
        }
        if (lit) fill("rgba(255,255,255,.75)") { oval(-0.1, -0.07, 0.05, 0.035) }
        if (!lit && missed) {
            setLineDash(arrayOf(0.07, 0.06))
            line(DANGER, 0.05) { ellipse(0.0, 0.0, 0.33, 0.3, 0.0, 0.0, 2 * PI) }
            setLineDash(arrayOf())
        }
    }
}

/** Jig's decoy: a dummy on a spring that waves its bells. */
fun Pen.decoy(time: Double, left: Double) {
    val wag = sin(time * 14) * 0.16
    fill("rgba(27,33,64,.2)") { oval(0.0, 0.0, 0.22, 0.09) }
    line(INK, 0.05) {
        moveTo(-0.08, 0.0)
        for (i in 1..5) lineTo((if (i % 2 == 0) -0.08 else 0.08) + wag * i / 8, -0.055 * i)
    }
    at(wag, -0.42, 0.5 + 0.35 * left.coerceIn(0.0, 1.0)) {
        inked("#fff", 0.06) { oval(0.0, 0.0, 0.24) }
        line(INK, 0.045) {
            moveTo(-0.12, -0.05)
            lineTo(-0.05, 0.02)
            moveTo(-0.05, -0.05)
            lineTo(-0.12, 0.02)
            moveTo(0.12, -0.05)
            lineTo(0.05, 0.02)
            moveTo(0.05, -0.05)
            lineTo(0.12, 0.02)
        }
        bells(TINTS[4], time * 14, true)
    }
    for (k in 0..1) {
        val r = (time * 1.6 + k * 0.5) % 1
        globalAlpha = (1 - r) * 0.7
        line(TINTS[4], 0.04) { ellipse(0.0, 0.0, 0.3 + r, 0.12 + r * 0.45, 0.0, 0.0, 2 * PI) }
        globalAlpha = 1.0
    }
}

/** Brick's weight. */
fun Pen.weight() {
    inked("#c8552c", THIN) { box(-0.27, -0.34, 0.54, 0.34, 0.04) }
    fill("#e8774a") { box(-0.24, -0.31, 0.48, 0.11, 0.03) }
    line(INK, 0.03) {
        moveTo(-0.26, -0.18)
        lineTo(0.26, -0.18)
        moveTo(0.0, -0.18)
        lineTo(0.0, -0.01)
    }
}
