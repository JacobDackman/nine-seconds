package nine.web

import nine.CATCH_TICKS
import nine.FOG_RADIUS
import nine.GameMap
import nine.LEAP_TICKS
import nine.Runner
import nine.Spot
import nine.TILE
import org.w3c.dom.CanvasLineCap
import org.w3c.dom.CanvasLineJoin
import org.w3c.dom.HTMLCanvasElement
import org.w3c.dom.HTMLElement
import org.w3c.dom.ROUND
import kotlinx.browser.window
import kotlin.math.PI
import kotlin.math.max
import kotlin.math.min
import kotlin.math.sin
import kotlin.random.Random

private const val HEDGE = 0.42

/** Figures are drawn larger than life, to be told apart from across a hall. */
private const val FIGURE = 1.3
private const val LANTERN = 1.3
private val ROOFS = listOf("#f7ead0" to "#e0795a", "#eef0dc" to "#4f9fa8", "#f9e6d3" to "#d99a3d", "#efe9f2" to "#8a7cc2", "#e9f1ee" to "#c96a7c")

/** Draws a [Frame] on a canvas that fills the window, with the roofs inside [room]. */
class Stage(private val canvas: HTMLCanvasElement, private val room: HTMLElement) {
    private val pen = canvas.pen()
    private var map: GameMap? = null
    private var still = canvas(1, 1)
    private var sky = canvas(1, 1)
    private var size = 0.0
    private var left = 0.0
    private var top = 0.0

    /** Fits the map in its room. */
    private fun fit(m: GameMap) {
        val sharp = min(window.devicePixelRatio, 2.0)
        val w = (window.innerWidth * sharp).toInt()
        val h = (window.innerHeight * sharp).toInt()
        val r = room.getBoundingClientRect()
        val t = min(r.width / (m.width + 0.2), r.height / (m.height + 0.9)) * sharp
        if (m === map && t == size && w == canvas.width && h == canvas.height) return
        canvas.width = w
        canvas.height = h
        map = m
        size = t
        left = (r.left + r.width / 2) * sharp - m.width * t / 2
        top = (r.top + r.height / 2) * sharp - (m.height - 0.7) * t / 2
        still = canvas(w, h).also { it.pen().at(left, top, t) { roofs(m) } }
        sky = canvas(w / 2 + 1, h / 2 + 1).also { it.pen().clouds(it.width.toDouble(), it.height.toDouble()) }
    }

    /**
     * [me] is the runner being played, or -1. [time] in seconds moves what isn't part of the game.
     * [trails] are the paths of earlier runners.
     */
    fun draw(f: Frame, me: Int, time: Double, trails: List<List<Pair<Int, Int>>>) {
        fit(f.map)
        pen.drawImage(sky, 0.0, 0.0, canvas.width.toDouble(), canvas.height.toDouble())
        pen.drawImage(still, 0.0, 0.0)
        pen.at(left, top, size) {
            lineCap = CanvasLineCap.ROUND
            lineJoin = CanvasLineJoin.ROUND
            for ((who, trail) in trails.withIndex()) trail(who, trail)
            ground(f, me, time)
            standing(f, time)
            fogs(f, time)
        }
    }

    private fun Pen.trail(who: Int, points: List<Pair<Int, Int>>) {
        setLineDash(arrayOf(0.02, 0.26))
        line(TINTS[who], 0.13) { for ((x, y) in points) lineTo(x.tiles, y.tiles) }
        setLineDash(arrayOf())
    }

    private fun Pen.clouds(w: Double, h: Double) {
        val g = createLinearGradient(0.0, 0.0, 0.0, h)
        g.addColorStop(0.0, "#5cb8ee")
        g.addColorStop(0.55, "#9fdcf7")
        g.addColorStop(1.0, "#dff4fb")
        fillStyle = g
        fillRect(0.0, 0.0, w, h)
        val random = Random(4)
        for (layer in 0..2) repeat(5 + layer * 2) {
            val x = random.nextDouble() * w
            val y = h * (0.15 + layer * 0.3 + random.nextDouble() * 0.25)
            val s = h * (0.05 + layer * 0.025) * (0.8 + random.nextDouble() * 0.5)
            val puffs = List(6) { Triple((it - 2.5) * s * 0.85, -random.nextDouble() * s * 0.5, s * (1 - kotlin.math.abs(it - 2.5) * 0.2)) }
            fill("rgba(120,170,215,.35)") { for ((px, py, r) in puffs) oval(x + px, y + py + s * 0.28, r) }
            fill("rgba(255,255,255,.95)") { for ((px, py, r) in puffs) oval(x + px, y + py, r) }
        }
    }

    /** The parts that never change: houses, floors, hedges' shadows. */
    private fun Pen.roofs(m: GameMap) {
        val house = houses(m)
        lineCap = CanvasLineCap.ROUND
        fun h(c: Int, r: Int) = if (c in 0 until m.width && r in 0 until m.height) house[r * m.width + c] else -1
        for (r in 0 until m.height) for (c in 0 until m.width) {
            val id = h(c, r)
            if (id < 0) continue
            val (floor, front) = ROOFS[id % ROOFS.size]
            val x = c.toDouble()
            val y = r.toDouble()
            if (h(c, r + 1) < 0) facade(x, y + 1, front, c, h(c - 1, r) != id || h(c - 1, r + 1) >= 0, h(c + 1, r) != id || h(c + 1, r + 1) >= 0)
            fillStyle = floor
            fillRect(x - 0.01, y - 0.01, 1.02, 1.02)
            if ((c + r) % 2 == 0) {
                fillStyle = "rgba(190,150,90,.10)"
                fillRect(x, y, 1.0, 1.0)
            }
        }
        for (r in 0 until m.height) for (c in 0 until m.width) {
            if (h(c, r) < 0) continue
            val x = c.toDouble()
            val y = r.toDouble()
            for ((dc, dr) in listOf(0 to -1, 1 to 0, 0 to 1, -1 to 0)) {
                if (h(c + dc, r + dr) >= 0) continue
                fun edge(inset: Double) {
                    val ex = x + 0.5 + dc * (0.5 - inset)
                    val ey = y + 0.5 + dr * (0.5 - inset)
                    moveTo(ex - dr * 0.5, ey - dc * 0.5)
                    lineTo(ex + dr * 0.5, ey + dc * 0.5)
                }
                line("rgba(255,255,255,.85)", 0.1) { edge(0.08) }
                line(INK, 0.055) { edge(0.0) }
            }
            if (m.isWall(c, r) && !m.isWall(c, r + 1) && h(c, r + 1) >= 0) {
                fillStyle = "rgba(27,33,64,.16)"
                fillRect(x, y + 1, 1.0, 0.22)
            }
            val plate = m.plateAt(c, r)
            if (plate >= 0) at(x + 0.5, y + 0.5) { inked("#cfd4e6", 0.05) { box(-0.42, -0.42, 0.84, 0.84, 0.16) } }
            val gate = m.gateAt(c, r)
            if (gate >= 0) {
                fillStyle = PAIRS[gate]
                globalAlpha = 0.25
                fillRect(x, y, 1.0, 1.0)
                globalAlpha = 1.0
            }
        }
    }

    private fun Pen.facade(x: Double, y: Double, color: String, col: Int, first: Boolean, last: Boolean) {
        val deep = 1.7
        fun faded(c: String) = createLinearGradient(0.0, y, 0.0, y + deep).apply {
            addColorStop(0.0, c)
            addColorStop(0.45, c)
            addColorStop(1.0, c + "00")
        }
        fillStyle = faded(color)
        fillRect(x - 0.01, y, 1.02, deep)
        fillStyle = "rgba(27,33,64,.18)"
        fillRect(x, y, 1.0, 0.16)
        if (col % 2 == 0) fill("rgba(255,244,200,.9)") { box(x + 0.3, y + 0.32, 0.4, 0.5, 0.06) }
        if (col % 2 == 0) line("rgba(27,33,64,.6)", 0.04) { box(x + 0.3, y + 0.32, 0.4, 0.5, 0.06) }
        if (first || last) {
            strokeStyle = faded(INK)
            lineWidth = 0.055
            beginPath()
            if (first) {
                moveTo(x, y)
                lineTo(x, y + deep)
            }
            if (last) {
                moveTo(x + 1, y)
                lineTo(x + 1, y + deep)
            }
            stroke()
        }
    }

    /** Numbers each stretch of roof that hangs together, so that each gets its own colors. */
    private fun houses(m: GameMap): IntArray {
        val house = IntArray(m.width * m.height) { -1 }
        var next = 0
        for (start in house.indices) {
            if (house[start] >= 0 || m.isSky(start % m.width, start / m.width)) continue
            val open = mutableListOf(start)
            while (open.isNotEmpty()) {
                val i = open.removeLast()
                if (house[i] >= 0) continue
                house[i] = next
                val c = i % m.width
                val r = i / m.width
                for ((dc, dr) in listOf(0 to -1, 1 to 0, 0 to 1, -1 to 0)) {
                    if (c + dc in 0 until m.width && r + dr in 0 until m.height && !m.isSky(c + dc, r + dr)) open += (r + dr) * m.width + c + dc
                }
            }
            next++
        }
        return house
    }

    private fun Pen.ground(f: Frame, me: Int, time: Double) {
        for (b in f.bridges) bridge(b.x.tiles, b.y.tiles, f.map.isSky(b.col - 1, b.row) && f.map.isSky(b.col + 1, b.row))
        for (r in 0 until f.map.height) for (c in 0 until f.map.width) {
            val plate = f.map.plateAt(c, r)
            if (plate < 0) continue
            val down = f.gates[plate]
            at(c + 0.5, r + 0.5) {
                inked(if (down) PAIRS[plate] else "#eef1fa", 0.05) { box(-0.34, -0.34 + if (down) 0.03 else -0.05, 0.68, 0.68, 0.12) }
                fill(if (down) PAPER else PAIRS[plate]) { mark(plate, 0.17) }
            }
        }
        for ((i, v) in f.views.withIndex()) {
            val o = v[0]
            val g = createRadialGradient(o.x.tiles, o.y.tiles, 0.3, o.x.tiles, o.y.tiles, 6.5)
            g.addColorStop(0.0, "rgba(255,82,71,.62)")
            g.addColorStop(1.0, "rgba(255,82,71,.26)")
            fillStyle = g
            beginPath()
            for (p in v) lineTo(p.x.tiles, p.y.tiles)
            closePath()
            fill()
            strokeStyle = "rgba(214,40,40,.75)"
            lineWidth = 0.045
            stroke()
        }
        for ((i, l) in f.map.lights.withIndex()) if (f.takenAt[i] >= 0) {
            val g = createRadialGradient(l.x.tiles, l.y.tiles, 0.0, l.x.tiles, l.y.tiles, 1.3)
            g.addColorStop(0.0, "rgba(255,205,60,.75)")
            g.addColorStop(1.0, "rgba(255,205,60,0)")
            fillStyle = g
            fillRect(l.x.tiles - 1.3, l.y.tiles - 1.3, 2.6, 2.6)
        }
        if (me >= 0) aim(f, me, time)
        f.runners.getOrNull(me)?.let { b ->
            val pulse = 0.04 * sin(time * 6)
            line("#fff", 0.16) { oval(b.x.tiles, b.y.tiles, 0.54 + pulse, 0.34 + pulse) }
            line(TINTS[me], 0.09) { oval(b.x.tiles, b.y.tiles, 0.54 + pulse, 0.34 + pulse) }
        }
    }

    /** Shows what the button would do: a bridge about to be, a landing, a plate that wants a brick. */
    private fun Pen.aim(f: Frame, me: Int, time: Double) {
        val who = Runner.entries[me]
        // A leap over plain floor needs no telling.
        if (who == Runner.BOLT && f.aim.none { overSky(f, it) }) return
        globalAlpha = 0.65 + 0.3 * sin(time * 9)
        for (s in f.aim) at(s.x.tiles, s.y.tiles) {
            setLineDash(arrayOf(0.16, 0.12))
            for ((color, width) in listOf("#fff" to 0.15, TINTS[me] to 0.075)) line(color, width) {
                if (who == Runner.BOLT) oval(0.0, 0.0, 0.42, 0.3) else box(-0.43, -0.43, 0.86, 0.86, 0.1)
            }
            setLineDash(arrayOf())
        }
        globalAlpha = 1.0
    }

    private fun overSky(f: Frame, to: Spot): Boolean {
        val b = f.runners.last()
        return (1..11).any { i ->
            val s = Spot(b.x + (to.x - b.x) * i / 12, b.y + (to.y - b.y) * i / 12)
            f.map.isSky(s.col, s.row)
        }
    }

    private fun Pen.bridge(x: Double, y: Double, upright: Boolean) = at(x, y) {
        if (upright) rotate(PI / 2)
        fill("rgba(27,33,64,.2)") { box(-0.5, 0.42, 1.0, 0.12) }
        for (i in 0..3) inked(if (i % 2 == 0) "#d79a58" else "#c98a4b", 0.04) { box(-0.5 + i * 0.25, -0.4, 0.25, 0.8, 0.03) }
        line("#8b5a2b", 0.07) {
            moveTo(-0.5, -0.3)
            lineTo(0.5, -0.3)
            moveTo(-0.5, 0.3)
            lineTo(0.5, 0.3)
        }
    }

    /** Everything that stands up, from the back row to the front. */
    private fun Pen.standing(f: Frame, time: Double) {
        val m = f.map
        val things = mutableListOf<Pair<Double, Pen.() -> Unit>>()
        fun put(x: Double, y: Double, draw: Pen.() -> Unit) {
            things += y to { at(x, y) { draw() } }
        }
        for (r in 0 until m.height) for (c in 0 until m.width) {
            if (m.tile(c, r) == '#') things += r + 0.98 to { hedge(c, r, m) }
            val gate = m.gateAt(c, r)
            if (gate >= 0) things += r + 0.6 to { gate(c, r, gate, f.gates[gate], m) }
        }
        for ((i, l) in m.lookouts.withIndex()) {
            val alarm = f.runners.filter { it.caughtAt < 0 }.maxOfOrNull { it.seen.toDouble() / CATCH_TICKS } ?: 0.0
            things += l.at.y.tiles + 0.45 to { at(l.at.x.tiles, l.at.y.tiles + 0.15) { at(0.0, 0.0, 1.15) { owl(f.heads[i], alarm, time) } } }
        }
        for ((i, l) in m.lights.withIndex()) {
            val fresh = if (f.takenAt[i] < 0) 0.0 else max(0.0, 1 - (f.tick - f.takenAt[i]) / 16.0)
            put(l.x.tiles, l.y.tiles + 0.2) { at(0.0, 0.0, LANTERN) { lantern(f.takenBy[i], f.missed[i], time + i, fresh) } }
        }
        for (w in f.weights) put(w.x.tiles, w.y.tiles + 0.2) { weight() }
        for (d in f.decoys) put(d.x.tiles, d.y.tiles + 0.2) { at(0.0, 0.0, FIGURE) { decoy(time, d.left / 60.0) } }
        for (b in f.runners) put(b.x.tiles, b.y.tiles + 0.22) {
            val air = if (b.leap > 0) sin(PI * b.leap / LEAP_TICKS) * 0.8 else 0.0
            val out = b.caughtAt >= 0
            if (out) globalAlpha = 0.38
            at(0.0, 0.0, FIGURE) { runner(b.who, b.facing, f.tick * 0.34 + b.who, b.moving, air) }
            globalAlpha = 1.0
            if (!out && b.seen > 0) at(0.0, -1.45) { alarm(b.seen.toDouble() / CATCH_TICKS) }
        }
        things.sortBy { it.first }
        for ((_, draw) in things) draw()
    }

    private fun Pen.alarm(full: Double) {
        inked("#fff", 0.05) { oval(0.0, 0.0, 0.2) }
        fill(DANGER) {
            moveTo(0.0, 0.0)
            arc(0.0, 0.0, 0.17, -PI / 2, -PI / 2 + 2 * PI * full)
            closePath()
        }
    }

    private fun Pen.hedge(c: Int, r: Int, m: GameMap) {
        val x = c.toDouble()
        val y = r.toDouble()
        val w = m.tile(c - 1, r) == '#'
        val e = m.tile(c + 1, r) == '#'
        val n = m.tile(c, r - 1) == '#'
        val s = m.tile(c, r + 1) == '#'
        if (!s) {
            fillStyle = "#2f7d57"
            fillRect(x - 0.01, y + 1 - HEDGE, 1.02, HEDGE)
            fill("#276b4a") { for (i in 0..1) oval(x + 0.28 + i * 0.5, y + 1 - HEDGE * 0.45, 0.09, 0.06) }
        }
        fillStyle = "#58b87a"
        fillRect(x - 0.01, y - HEDGE - 0.01, 1.02, 1.02)
        fill("#6fcb8c") {
            oval(x + 0.3, y - HEDGE + 0.32, 0.13, 0.09)
            oval(x + 0.72, y - HEDGE + 0.66, 0.11, 0.08)
        }
        line(INK, 0.055) {
            if (!n) seg(x, y - HEDGE, x + 1, y - HEDGE)
            if (!w) seg(x, y - HEDGE, x, y + if (s) 1 - HEDGE else 1.0)
            if (!e) seg(x + 1, y - HEDGE, x + 1, y + if (s) 1 - HEDGE else 1.0)
            if (!s) seg(x, y + 1, x + 1, y + 1)
        }
        if (!s) line("rgba(27,33,64,.45)", 0.035) { seg(x, y + 1 - HEDGE, x + 1, y + 1 - HEDGE) }
    }

    private fun Pen.seg(x1: Double, y1: Double, x2: Double, y2: Double) {
        moveTo(x1, y1)
        lineTo(x2, y2)
    }

    private fun Pen.gate(c: Int, r: Int, pair: Int, open: Boolean, m: GameMap) = at(c + 0.5, r + 0.5) {
        val upright = m.isWall(c, r - 1) || m.isWall(c, r + 1) || m.isSky(c, r - 1) || m.gateAt(c, r - 1) >= 0
        if (open) {
            inked(PAIRS[pair], 0.04) { if (upright) box(-0.09, -0.5, 0.18, 1.0, 0.05) else box(-0.5, -0.09, 1.0, 0.18, 0.05) }
            return@at
        }
        if (upright) {
            inked(PAIRS[pair], 0.05) { box(-0.16, -0.5 - HEDGE, 0.32, 1.0 + HEDGE, 0.06) }
            fill("rgba(255,255,255,.25)") { box(-0.13, -0.47 - HEDGE, 0.26, 0.98, 0.05) }
        } else {
            inked(PAIRS[pair], 0.05) { box(-0.5, -0.16 - HEDGE, 1.0, 0.32 + HEDGE, 0.06) }
            fill("rgba(255,255,255,.25)") { box(-0.47, -0.13 - HEDGE, 0.94, 0.2, 0.05) }
        }
        at(0.0, -0.1) { inked(PAPER, 0.045) { mark(pair, 0.15) } }
    }

    private fun Pen.fogs(f: Frame, time: Double) {
        for (p in f.fogs) {
            val grow = min(1.0, p.age / 10.0) * min(1.0, p.left / 20.0)
            val r = FOG_RADIUS.tiles * grow
            globalAlpha = 0.72 * grow
            for (shade in 0..1) fill(if (shade == 0) "#b9a4dd" else "#f1eafc") {
                for (k in 0 until 11) {
                    val a = k * 2.4 + sin(time * 0.7 + k) * 0.12
                    val d = r * (0.25 + 0.55 * (k % 4) / 3)
                    oval(p.x.tiles + kotlin.math.cos(a) * d, p.y.tiles + sin(a) * d * 0.9 - 0.12 * shade, r * 0.36)
                }
            }
            globalAlpha = 1.0
        }
    }
}

val Int.tiles get() = toDouble() / TILE
