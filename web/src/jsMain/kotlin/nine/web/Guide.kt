package nine.web

import nine.CIRCLE
import org.w3c.dom.CanvasLineCap
import org.w3c.dom.CanvasLineJoin
import org.w3c.dom.ROUND
import kotlin.math.PI
import kotlin.math.max
import kotlin.math.min
import kotlin.math.sin

/** The rules in three moving pictures, each 4 by 2.4 tiles. */
class Guide(private val on: List<Pen>) {
    fun draw(time: Double) {
        for ((i, pen) in on.withIndex()) {
            val w = pen.canvas.width.toDouble()
            pen.clearRect(0.0, 0.0, w, pen.canvas.height.toDouble())
            pen.at(0.0, 0.0, w / 4) {
                lineCap = CanvasLineCap.ROUND
                lineJoin = CanvasLineJoin.ROUND
                when (i) {
                    0 -> light(time)
                    1 -> hide(time)
                    else -> again(time)
                }
            }
        }
    }

    /** Run up to a lantern and it lights. */
    private fun Pen.light(time: Double) {
        val t = time % 3 / 3
        val x = 0.6 + min(t * 3, 1.0) * 2.0
        val lit = t > 0.3
        if (lit) fill("rgba(255,205,60,.5)") { oval(3.1, 1.75, 0.8, 0.6) }
        at(3.1, 2.05, 1.5) { lantern(if (lit) 2 else -1, false, time, max(0.0, 1 - (t - 0.3) * 8).takeIf { lit } ?: 0.0) }
        at(x, 2.15, 1.3) { runner(2, 0, time * 20, t < 0.333) }
    }

    /** An owl sweeps its light and a runner keeps out of it. */
    private fun Pen.hide(time: Double) {
        val a = PI / 2 + 0.55 + 0.45 * sin(time * 1.6)
        fill("rgba(255,82,71,.5)") {
            moveTo(3.2, 1.2)
            arc(3.2, 1.2, 2.7, a, a + 0.6)
            closePath()
        }
        at(3.2, 1.35, 1.1) { owl(((a + 0.3) / (2 * PI) * CIRCLE).toInt(), 0.0, false, time) }
        at(0.75 + 0.3 * sin(time * 1.6 + PI), 2.15, 1.25) { runner(3, if (sin(time * 1.6 + PI / 2) < 0) 0 else CIRCLE / 2, time * 16, true) }
    }

    /** The first runner does it again while the second one runs. */
    private fun Pen.again(time: Double) {
        val t = time % 4 / 4
        val second = t > 0.5
        val u = t * 2 % 1
        val gone = if (u < 0.75) u / 0.75 else 1 - (u - 0.75) / 0.25
        at(0.7 + gone * 2.5, 1.3, 1.1) { runner(0, 0, time * 20, u < 0.75) }
        if (second) at(0.7 + gone * 2.5, 2.25, 1.1) { runner(1, 0, time * 20, u < 0.75) }
        if (u >= 0.75) for (k in 0..1) fill(INK) { corners(3.35 + k * 0.32, 0.12, 3.05 + k * 0.32, 0.32, 3.35 + k * 0.32, 0.52) }
    }
}
