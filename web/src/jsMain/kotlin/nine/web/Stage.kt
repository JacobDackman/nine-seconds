package nine.web

import kotlinx.browser.window
import nine.*
import org.w3c.dom.*
import kotlin.math.*
import kotlin.random.Random

private const val HEDGE = 0.42

/** Figures are drawn larger than life, to be told apart from across a hall. */
private const val FIGURE = 1.3
private const val LANTERN = 1.3


/** Floor and front of a walkway, then of each house. */
private val ROOFS = listOf("#e3e6ee" to "#8e97b5", "#f9ecd2" to "#e0795a", "#e4f1e2" to "#3f9a94", "#f7dfd2" to "#d99a3d", "#e9e4f5" to "#8a7cc2", "#dceef3" to "#c96a7c")

/** Ticks ahead in which fog or a dummy still lasts long enough to save somebody. */
private const val SOON_TICKS = 170

/** Ticks that a runner's name stays over a lantern in the replay. */
private const val NAME_TICKS = 48

/** Ticks that it says so over somebody saved. */
private const val SAVED_TICKS = 60

/** A lantern this many times too far away shows how close is close enough. */
private const val ALMOST = 2.4

/** Rings around lanterns are smaller by this, for people go by where the figure is and not by its middle. */
private const val FEET = 0.3

/** What each runner is asked to do with the button on their line. */
private val CALLS = listOf("Leave a brick", "Build a bridge", "Leap", "Make fog", "Leave a dummy")

/** Tiles between two arrowheads on a line. */
private const val CHEVRON_GAP = 1.5

/** Ticks that a runner is told whose lantern they pass. */
private const val LEFT_TICKS = 40

/** Draws a [Frame] on a canvas that fills the window, with the roofs inside [room]. */
class Stage(private val canvas: HTMLCanvasElement, private val room: HTMLElement) {
    private val pen = canvas.pen()
    private val calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    private var map: GameMap? = null
    private var still = canvas(1, 1)
    private var sky = canvas(1, 1)
    private var size = 0.0
    private var left = 0.0
    private var top = 0.0

    /** Where the clock and the score above the roofs end, in tiles from the first row. Words must stay below that. */
    private var brim = 0.0

    /** Fits the map in its room. */
    private fun fit(m: GameMap) {
        sharp = min(window.devicePixelRatio, 2.0)
        val w = (window.innerWidth * sharp).toInt()
        val h = (window.innerHeight * sharp).toInt()
        val r = room.getBoundingClientRect()
        val t = min(r.width / (m.width + 0.2), r.height / (m.height + 0.9)) * sharp
        val x = (r.left + r.width / 2) * sharp - m.width * t / 2
        val y = (r.top + r.height / 2) * sharp - (m.height - 0.7) * t / 2
        brim = (r.top * sharp - y) / t
        if (m === map && t == size && x == left && y == top && w == canvas.width && h == canvas.height) return
        canvas.width = w
        canvas.height = h
        map = m
        size = t
        left = x
        top = y
        still = canvas(w, h).also { it.pen().at(left, top, t) { roofs(m) } }
        sky = canvas(w / 2 + 1, h / 2 + 1).also { it.pen().clouds(it.width.toDouble(), it.height.toDouble()) }
    }

    /** The button of the runner being played would do something now. */
    var works = false
        private set

    /** The same, or at least it would do no harm. */
    var can = false
        private set

    /**
     * [me] is the runner being played, or -1. [time] in seconds moves what isn't part of the game.
     * [game] knows what the turns before came to: before a turn starts, their paths show, arrows point at the
     * lanterns that are still wanted, and the others carry a tick that stays until they are lit.
     * [key] names the button, to be shown where it would do something. With [names] each lantern calls out who lit it.
     * In slow motion runners are only [part] of the way from the frame [earlier], and the view leans in on the [moment] it is for.
     */
    fun draw(f: Frame, me: Int, time: Double, game: Game?, key: String?, names: Boolean = false, earlier: Frame? = null, part: Double = 1.0, moment: Moment? = null) {
        val ready = game?.phase == Game.Phase.READY
        val b = f.runners.getOrNull(me)
        // Before a turn the button does nothing, so it doesn't look as if it did.
        can = b != null && !ready && b.caughtAt < 0 && b.usesLeft > 0 && (f.aim.isNotEmpty() || game?.press == true) && (!f.asleep || b.who < Runner.MIST.ordinal)
        works = can && (game?.press == true || worth(f, b!!, game))
        // On a line it is for the ring, and nobody wastes it on the way there.
        if (game?.guide?.let { it.line && it.wanted } == true && me != Runner.BOLT.ordinal) can = can && game.press
        val guide = game?.guide?.takeIf { ready || game.phase == Game.Phase.PLAY }
        fit(f.map)
        lens(moment.takeIf { earlier != null })
        pen.drawImage(sky, 0.0, 0.0, canvas.width.toDouble(), canvas.height.toDouble())
        pen.drawImage(still, 0.0, 0.0)
        pen.at(left, top, size) {
            lineCap = CanvasLineCap.ROUND
            lineJoin = CanvasLineJoin.ROUND
            if (ready) for ((who, trail) in game.trails.withIndex()) trail(who, trail)
            ground(f, me, time, game, guide)
            standing(f, time, earlier, part, me)
            fogs(f, time)
            if (f.fogs.isNotEmpty()) guide?.takeIf { game.leads }?.let {
                globalAlpha = 0.45
                guideline(f.map, it, me, time)
                globalAlpha = 1.0
            }
            if (b != null) hidden(f, b)
            sparks(f)
            if (names) {
                names(f, brim, sight)
                moment?.let { saved(f, it) }
            }
            if (ready) {
                wanted(f, me, time, game.before, guide)
                for (c in game.catches) at(c.x.tiles, c.y.tiles - 0.5) { seen() }
            }
            val calls = guide?.let { towards(f, it, me, time, ready, game.before) }.orEmpty()
            if (game != null && (ready || game.phase == Game.Phase.PLAY)) promised(f, game.before)
            if (ready && me == Runner.BRICK.ordinal) {
                val labels = pairs(f.map, guide == null)
                if (game.fresh && guide == null) warning(f.map, labels)
            }
            // Along the lines the owl has nothing to do with anybody before the fourth.
            if (ready && guide != null && me == Runner.MIST.ordinal) warning(f.map, calls)
            overhead(f, me, time, key.takeIf { !ready }, game)
            if (game != null && game.phase == Game.Phase.PLAY) game.before?.let { changes(f, it, me, guide?.line == true) }
            if (f.asleep) finale(f, time)
        }
    }

    private var near = 1.0

    /** The tiles from left to right that are in sight, while the view leans in. */
    private val sight: ClosedFloatingPointRange<Double>
        get() {
            val m = map!!
            val x = target?.takeIf { near > 1 }?.x?.tiles ?: return 0.0..m.width.toDouble()
            return max(0.0, x - (x + left / size) / near)..min(m.width.toDouble(), x + ((canvas.width - left) / size - x) / near)
        }
    private var sharp = 1.0

    private var target: Moment? = null

    /** Leans in on [on], or out again. */
    private fun lens(on: Moment?) {
        if (on != null) target = on
        near += ((if (on != null && !calm) 1.5 else 1.0) - near) * 0.07
        if (near < 1.002) {
            if (canvas.style.transform != "") canvas.style.transform = ""
            return
        }
        val m = target ?: return
        canvas.style.transformOrigin = "${100 * (left + m.x.tiles * size) / canvas.width}% ${100 * (top + m.y.tiles * size) / canvas.height}%"
        canvas.style.transform = "scale($near)"
    }

    /** In the replay: the name of whoever lit a lantern jumps out of it. */
    private fun Pen.names(f: Frame, brim: Double, sight: ClosedFloatingPointRange<Double> = 0.0..f.map.width.toDouble()) {
        for ((i, l) in f.map.lights.withIndex()) {
            val age = f.tick - f.takenAt[i]
            if (f.takenAt[i] < 0 || age > NAME_TICKS) continue
            val grown = min(1.0, age / 6.0)
            // Over a lantern on the first rows there may be no room.
            val high = l.y.tiles - 1.15 - 0.35 * grown - i % 2 * 0.6
            val y = if (l.row == 0 || l.y.tiles - 2.95 < brim) l.y.tiles + 0.95 + i % 2 * 0.6 * grown else high
            at(l.x.tiles.coerceIn(sight.start + 1.3, sight.endInclusive - 1.3), y, 0.4 + 0.6 * grown) {
                globalAlpha = min(1.0, (NAME_TICKS - age) / 12.0)
                rotate(if (i % 2 == 0) -0.06 else 0.06)
                font = "0.95px 'Lilita One'"
                textAlign = CanvasTextAlign.CENTER
                strokeStyle = INK
                lineWidth = 0.28
                strokeText("${Runner.entries[f.takenBy[i]].label}!", 0.0, 0.0)
                fillStyle = TINTS[f.takenBy[i]]
                fillText("${Runner.entries[f.takenBy[i]].label}!", 0.0, 0.0)
                globalAlpha = 1.0
            }
        }
    }

    /** The roofs of [m] by night, on a picture as large as [like]. */
    fun night(m: GameMap, like: Pen, x: Double, y: Double, wide: Double) = canvas(like.canvas.width, like.canvas.height).also { it.pen().run {
        at(x, y, wide) { roofs(m) }
        // Night falls on what is there and leaves the sky between alone.
        asDynamic().globalCompositeOperation = "source-atop"
        fillStyle = "rgba(26,24,92,.68)"
        fillRect(0.0, 0.0, canvas.width.toDouble(), canvas.height.toDouble())
    } }

    /** What a camera sees by night with its shutter open: every path the five ran, as light. [live] while they still run. */
    fun lightPaths(on: Pen, x: Double, y: Double, wide: Double, f: Frame, trails: List<List<Pair<Int, Int>>>, live: Boolean) = on.at(x, y, wide) {
        lineCap = CanvasLineCap.ROUND
        lineJoin = CanvasLineJoin.ROUND
        val time = f.tick.toDouble() / TICKS_PER_SECOND
        if (live) ground(f, -1, time) else bridges(f)
        for ((i, l) in f.map.lights.withIndex()) if (f.takenAt[i] >= 0) glow(l.x.tiles, l.y.tiles, 2.1)
        for ((who, trail) in trails.withIndex()) {
            for ((color, width, alpha) in listOf(Triple(TINTS[who], 0.62, 0.28), Triple(TINTS[who], 0.3, 0.95), Triple("#fff", 0.1, 0.95))) {
                globalAlpha = alpha
                line(color, width) { for ((px, py) in trail) lineTo(px.tiles, py.tiles) }
            }
            globalAlpha = 1.0
        }
        standing(f, if (live) time else 0.0)
        if (live) {
            fogs(f, time)
            names(f, 0.0)
        }
    }

    private fun Pen.glow(x: Double, y: Double, r: Double) {
        val g = createRadialGradient(x, y, 0.0, x, y, r)
        g.addColorStop(0.0, "rgba(255,205,60,.75)")
        g.addColorStop(1.0, "rgba(255,205,60,0)")
        fillStyle = g
        fillRect(x - r, y - r, 2 * r, 2 * r)
    }

    /** In the replay: whoever would have been caught by now, without the one who came later. */
    private fun Pen.saved(f: Frame, m: Moment) {
        val age = f.tick - m.tick
        if (m.kind == Moment.Kind.RESCUE && age in 0..SAVED_TICKS) for (who in m.helped.take(1)) f.runners[who].let { over(it.x.tiles, it.y.tiles, "Saved!", big = true) }
    }

    /** Words over somebody's head, or at their feet where the clock would cover them. */
    private fun Pen.over(x: Double, y: Double, text: String, color: String = "#1f9d57", ink: String = "#fff", big: Boolean = false, up: Double = 0.0) {
        val high = y - 1.7 - up
        pill(x, if (high - 0.35 * readable < brim) y + 0.95 else high, text, color, ink, big)
    }

    /** Over the runner being played: the matches they still have, or why the button did nothing. */
    private fun Pen.overhead(f: Frame, me: Int, time: Double, key: String?, game: Game?) {
        val b = f.runners.getOrNull(me) ?: return
        if (b.leap > 0) return
        if (b.caughtAt >= 0) return over(b.x.tiles, b.y.tiles, "Seen!", DANGER, big = true)
        if (game?.doomed == true) return over(b.x.tiles, b.y.tiles, "Get out of here!", DANGER, big = true)
        if (game?.learning == true && b.seen > 0) return over(b.x.tiles, b.y.tiles, "The owl sees you!", DANGER, big = true, up = 0.35)
        game?.awaited?.let { return over(b.x.tiles, b.y.tiles, "Wait for $it", PAPER, INK) }
        if ((game?.crossing ?: 0) > 0) return over(b.x.tiles, b.y.tiles, "Go!", PAPER, INK, big = true)
        if ((game?.astray ?: 0) > 0) return over(b.x.tiles, b.y.tiles, "Go to the ring first", PAPER, INK)
        if (b.nopeAt >= 0 && f.tick - b.nopeAt < 50) {
            over(b.x.tiles, b.y.tiles, if (b.usesLeft == 0) "All used up" else nope(f, b), PAPER, INK)
        } else if (key != null && works && b.usesLeft == Runner.entries[me].uses) keycap(key, b.x.tiles, b.y.tiles + if (b.y.tiles - 2.3 < brim) 1.05 else -1.75, time)
        else if (b.caughtAt < 0 && b.seen == 0) for (k in 0 until b.matches) at(b.x.tiles + (k - (b.matches - 1) / 2.0) * 0.44, b.y.tiles - 1.2, 1.25) { match() }
    }

    private fun nope(f: Frame, b: Frame.Runner) = when (Runner.entries[b.who]) {
        Runner.BRICK -> if (beside(f, b) { c, r -> f.map.plateAt(c, r) >= 0 }) "A little closer" else "No plate here"
        Runner.SPAN -> if (beside(f, b) { c, r -> f.bridges.any { it.col == c && it.row == r } }) "The bridge is there" else if (beside(f, b) { c, r -> f.map.isSky(c, r) }) "Too wide for a bridge" else "No gap here"
        Runner.BOLT -> if (f.map.isSky((b.x + cosine(b.facing) * LEAP_LENGTH / TILE).floorDiv(TILE), (b.y + sine(b.facing) * LEAP_LENGTH / TILE).floorDiv(TILE))) "Too far to leap" else "No room to land"
        else -> if (f.asleep) "The owls are asleep" else "Too far from an owl"
    }

    /** Whether a tile that is [such] lies around a runner. */
    private fun beside(f: Frame, b: Frame.Runner, such: (Int, Int) -> Boolean): Boolean {
        val here = Spot(b.x, b.y)
        return (-1..1).any { r -> (-1..1).any { c -> here.col + c in 0 until f.map.width && here.row + r in 0 until f.map.height && such(here.col + c, here.row + r) } }
    }

    /** The button would do some good right here and now, not just something. */
    private fun worth(f: Frame, b: Frame.Runner, game: Game?): Boolean {
        fun near(x: Int, y: Int, reach: Int) = hypot((x - b.x).toDouble(), (y - b.y).toDouble()) < reach
        // Somebody is being looked at, or was caught last time at about this moment.
        fun danger(reach: Int) = f.runners.any { it.caughtAt < 0 && it.seen > 0 && near(it.x, it.y, reach) } ||
            game?.catches.orEmpty().any { c -> c.who != b.who && f.runners[c.who].caughtAt < 0 && c.caughtAt - f.tick in 0..SOON_TICKS && near(c.x, c.y, reach) }
        return when (Runner.entries[b.who]) {
            Runner.BRICK, Runner.SPAN -> true
            Runner.BOLT -> f.aim.any { overSky(f, it) }
            Runner.MIST -> danger(FOG_RADIUS)
            Runner.JIG -> danger(2 * DECOY_RANGE)
        }
    }

    /** What the runner being played changes for those before: whom they save, and whose lantern they leave alone. */
    private fun Pen.changes(f: Frame, before: Frame, me: Int, along: Boolean) {
        for (b in f.runners) {
            val age = f.safe(b, before) - SAVED_AFTER
            if (age in 0..SAVED_TICKS) over(b.x.tiles, b.y.tiles, "Saved!", big = true, up = age * 0.008)
        }
        val b = f.runners[me]
        if (b.leftAt >= 0 && !along && f.tick - b.leftAt < LEFT_TICKS && f.takenAt[b.left] < 0) {
            val l = f.map.lights[b.left]
            // On the last rows it goes above the tick and the key, for below is the card.
            pill(l.x.tiles, l.y.tiles + if (l.row >= f.map.height - 2) -2.3 - 0.35 * readable else 0.75, "${Runner.entries[before.takenBy[b.left]].label} lights this one", PAPER, INK)
        }
    }

    /** A few words on a label, kept inside the picture. */
    private fun Pen.pill(x: Double, y: Double, text: String, color: String, ink: String, big: Boolean = false) {
        font = if (big) "0.5px 'Lilita One'" else "700 0.4px Figtree"
        val w = measureText(text).width + 0.5
        val k = readable
        at(x.coerceIn(sight.start + k * w / 2, sight.endInclusive - k * w / 2), y, k) {
            textAlign = CanvasTextAlign.CENTER
            inked(color, 0.055) { box(-w / 2, -0.32, w, 0.62, 0.16) }
            fillStyle = ink
            fillText(text, 0.0, if (big) 0.16 else 0.12)
        }
    }

    /** How much is left of something that won't last. */
    private fun Pen.dial(left: Double, color: String, time: Double) {
        if (left < 0.2 && time * 6 % 1 < 0.4) return
        inked(PAPER, 0.06) { oval(0.0, 0.0, 0.27) }
        fill(color) {
            moveTo(0.0, 0.0)
            arc(0.0, 0.0, 0.21, -PI / 2, -PI / 2 + 2 * PI * left)
            closePath()
        }
    }

    /** How much larger words must be where the whole roof is small, as on a phone. */
    private val readable get() = (30 * sharp / size).coerceIn(1.0, 1.55)

    private fun Pen.keycap(label: String, x: Double, y: Double, time: Double) = at(x, y) {
        font = "0.52px 'Lilita One'"
        textAlign = CanvasTextAlign.CENTER
        val w = measureText(label).width + 0.6
        val down = if (time * 2.5 % 1 < 0.35) 0.1 else 0.0
        inked(INK, 0.055) { box(-w / 2, -0.38, w, 0.86, 0.2) }
        inked(GLOW, 0.055) { box(-w / 2, -0.5 + down, w, 0.8, 0.2) }
        fillStyle = INK
        fillText(label, 0.0, 0.08 + down)
    }

    /** Before a turn starts: arrows bounce over every lantern that is still dark, and around the runner. */
    private fun Pen.wanted(f: Frame, me: Int, time: Double, before: Frame?, guide: Guide?) {
        val hop = if (calm) 0.0 else abs(sin(time * 4)) * 0.28
        // On the first row the arrows point up from below, for above are the clock and the score.
        fun dark(i: Int) = before == null || before.takenAt[i] < 0
        // Only the lanterns meant for this runner, unless others have lit all of those.
        val mine = guide?.stops.orEmpty().map { f.map.lights.indexOf(it.at) }.filter { it >= 0 && dark(it) }
        for ((i, l) in f.map.lights.withIndex()) if (dark(i) && (mine.isEmpty() || i in mine)) {
            // Close under another lantern there is no room above, so there they point from the side.
            val tight = f.map.lights.any { it.col == l.col && l.row - it.row in 1..3 }
            val side = if (l.col == 0) 1 else -1
            at(l.x.tiles + if (tight) side * (0.95 + hop) else 0.0, l.y.tiles + if (tight) -0.25 else if (l.row == 0) 0.85 + hop else -1.45 - hop) {
                if (tight) rotate(side * PI / 2) else if (l.row == 0) scale(1.0, -1.0)
                arrow()
            }
        }
        val b = f.runners.getOrNull(me) ?: return
        val here = Spot(b.x, b.y)
        val out = 0.95 + 0.14 * sin(time * 6)
        // Up is where the matches are.
        for (k in 0..2) {
            val col = here.col + intArrayOf(1, 0, -1, 0)[k]
            val row = here.row + intArrayOf(0, 1, 0, -1)[k]
            if (f.map.isSky(col, row) || f.map.isWall(col, row)) continue
            at(b.x.tiles, b.y.tiles - 0.2) {
                rotate(k * PI / 2)
                inked(PAPER, 0.05) { corners(out, -0.24, out + 0.3, 0.0, out, 0.24) }
            }
        }
    }

    private fun Pen.arrow() = inked(GLOW, 0.06) { corners(-0.13, -0.42, 0.13, -0.42, 0.13, -0.05, 0.34, -0.05, 0.0, 0.34, -0.34, -0.05, -0.13, -0.05) }

    /** The line on the roof for a new crew, from where the runner has got to on it. */
    private fun Pen.guideline(m: GameMap, guide: Guide, me: Int, time: Double) {
        // The way back runs over the way there, so it only shows once it is time.
        val back = guide.stops.last().kind == Stop.Kind.TURN && guide.next < guide.stops.lastIndex
        val points = listOf(m.starts[me]) + guide.stops.dropLast(if (back) 1 else 0).map { it.at }
        val ahead = points.drop(guide.next)
        if (ahead.size < 2) return
        for ((color, width) in listOf(INK to 0.42, "#fff" to 0.34, TINTS[me] to 0.2)) line(color, width) { for (p in ahead) lineTo(p.x.tiles, p.y.tiles) }
        // Little arrowheads run along it.
        var from = (if (calm) 0.5 else time * 1.6 % 1.0) * CHEVRON_GAP
        for ((a, b) in ahead.zipWithNext()) {
            val long = hypot((b.x - a.x).tiles, (b.y - a.y).tiles)
            while (from < long) {
                at(a.x.tiles + (b.x - a.x).tiles * from / long, a.y.tiles + (b.y - a.y).tiles * from / long) {
                    rotate(atan2((b.y - a.y).toDouble(), (b.x - a.x).toDouble()))
                    inked("#fff", 0.05) { corners(-0.16, -0.24, 0.22, 0.0, -0.16, 0.24, -0.04, 0.0) }
                }
                from += CHEVRON_GAP
            }
            from -= long
        }
    }

    /** What to do on the line: before the turn at every stop, and then at the next. */
    private fun Pen.towards(f: Frame, guide: Guide, me: Int, time: Double, ready: Boolean, before: Frame?): List<Pair<Double, Double>> {
        val labels = mutableListOf<Pair<Double, Double>>()
        val b = f.runners[me]
        if (b.caughtAt >= 0) return labels
        val early = before != null && f.bridges.size < before.bridges.size
        fun waits(s: Stop) = s.kind == Stop.Kind.TURN && s.late && early
        val next = guide.stops.filterIndexed { i, s -> guide.open(i) && (s.kind != Stop.Kind.TURN || waits(s)) }.firstOrNull()
        for ((i, s) in guide.stops.withIndex()) {
            // A line has an order. Places haven't, but a button that is spent asks for nothing.
            if (!guide.open(i) || (!ready && guide.line && s != next)) continue
            if (waits(s)) {
                if (hypot((b.x - s.at.x).tiles, (b.y - s.at.y).tiles) < 1.0) continue
                pill(s.at.x.tiles, s.at.y.tiles - 0.95, "Wait here for ${Runner.SPAN.label}", PAPER, INK)
                labels += s.at.x.tiles to s.at.y.tiles - 0.95
                continue
            }
            if (s.kind == Stop.Kind.LIGHT) f.map.lights.indexOf(s.at).let { l -> if (b.matches == 0 || f.takenAt[l] >= 0 || (before?.takenAt?.get(l) ?: -1) >= 0) return@let null else l } ?: continue
            if (s.kind == Stop.Kind.PRESS && b.usesLeft == 0) continue
            // The words make way for whoever comes close.
            if (s.kind == Stop.Kind.PRESS && (ready || hypot((b.x - s.at.x).tiles, (b.y - s.at.y).tiles) > 2.0)) {
                val k = readable
                // Not on a lantern or the arrow over it, and not on another label: one says it for both.
                val spots = listOf(0.0 to 0.95, 0.0 to -0.95, 1.6 to 0.95, -1.6 to 0.95, 1.9 * k to 0.0, -1.9 * k to 0.0).map { (dx, dy) -> (s.at.x.tiles + dx).coerceIn(1.5 * k, f.map.width - 1.5 * k) to s.at.y.tiles + dy }.filter { it.second in 0.4..f.map.height - 0.6 }
                val (x, y) = spots.firstOrNull { (x, y) -> f.map.lights.none { abs(it.x.tiles - x) < 1.2 * k && it.y.tiles - y in -0.4..1.9 } } ?: spots.first()
                if (labels.none { abs(it.first - x) < 2.8 * k && abs(it.second - y) < 0.7 * k }) {
                    pill(x, y, if (me == Runner.MIST.ordinal && b.usesLeft < Runner.MIST.uses) "Fog again" else CALLS[me], TINTS[me], "#fff")
                    labels += x to y
                }
            }
            if (s.kind == Stop.Kind.LIGHT && !ready) at(s.at.x.tiles, s.at.y.tiles - 1.45 - if (calm) 0.0 else abs(sin(time * 4)) * 0.28) { arrow() }
        }
        return labels
    }

    /** A tick over every lantern that an earlier runner is going to light, in that runner's color. */
    private fun Pen.promised(f: Frame, before: Frame?) {
        if (before == null) return
        for ((i, l) in f.map.lights.withIndex()) if (before.takenAt[i] >= 0 && f.takenAt[i] < 0) at(l.x.tiles, l.y.tiles - 1.2) {
            inked("#fff", 0.05) { oval(0.0, 0.0, 0.26) }
            line(TINTS[before.takenBy[i]], 0.11) {
                moveTo(-0.12, 0.01)
                lineTo(-0.03, 0.1)
                lineTo(0.13, -0.1)
            }
        }
    }

    /** Which plate opens which gate. Returns where it put the labels. */
    private fun Pen.pairs(m: GameMap, both: Boolean = true): List<Pair<Double, Double>> {
        val labels = mutableListOf<Pair<Double, Double>>()
        // Labels go below, but not on the last row, where the card would cover them.
        val low = m.height - 1.0
        for (k in 0 until World.GATES) {
            fun all(at: (Int, Int) -> Int) = (0 until m.height).flatMap { r -> (0 until m.width).filter { c -> at(c, r) == k }.map { c -> c + 0.5 to r + 0.5 } }
            val plate = all(m::plateAt).firstOrNull() ?: continue
            val gate = all(m::gateAt)
            val to = gate[gate.size / 2]
            setLineDash(arrayOf(0.3, 0.2))
            for ((color, width) in listOf("#fff" to 0.16, PAIRS[k] to 0.08)) line(color, width) { seg(plate.first, plate.second, to.first, to.second) }
            setLineDash(arrayOf())
            // Below if that covers nothing, or else above or beside it.
            fun label(x: Double, y: Double, text: String) {
                fun free(dx: Double, dy: Double) = y + dy in 0.4..low + 0.3 && x + dx in 0.8..m.width - 0.8 &&
                    m.lights.none { abs(it.x.tiles - x - dx) < 1.3 && it.y.tiles - y - dy in -0.7..2.0 } &&
                    m.lookouts.none { abs(it.at.x.tiles - x - dx) < 1.6 && it.at.y.tiles - y - dy in -0.8..1.6 }
                val (dx, dy) = listOf(0.0 to 0.9, 0.0 to -1.0, -1.7 to 0.0, 1.7 to 0.0).firstOrNull { free(it.first, it.second) } ?: (0.0 to if (y > low) -1.0 else 0.9)
                pill(x + dx, y + dy, text, PAPER, INK)
                labels += x + dx to y + dy
            }
            if (both) label(plate.first, plate.second, "plate")
            label(to.first, to.second, "gate")
        }
        return labels
    }

    /** What an owl does, before it does it: as close to one as there is room for the words. */
    private fun Pen.warning(m: GameMap, labels: List<Pair<Double, Double>>) {
        val lines = listOf("If an owl sees you,", "your lanterns go out")
        val k = readable
        font = "700 0.4px Figtree"
        val w = (lines.maxOf { measureText(it).width } + 0.6) * k
        val h = 1.15 * k
        // Every lantern has an arrow over it, and the runner two matches.
        val taken = labels.flatMap { (x, y) -> listOf(x - 0.6 * k to y, x + 0.6 * k to y) } + m.lights.flatMap { listOf(it.x.tiles to it.y.tiles - 0.3, it.x.tiles to it.y.tiles - 1.3) } + m.lookouts.flatMap { listOf(it.at.x.tiles to it.at.y.tiles, it.at.x.tiles to it.at.y.tiles - 0.7) } + m.starts.first().let { listOf(it.x.tiles to it.y.tiles, it.x.tiles to it.y.tiles - 1.0) } +
            (0 until m.width * m.height).filter { m.plateAt(it % m.width, it / m.width) >= 0 || m.gateAt(it % m.width, it / m.width) >= 0 }.map { it % m.width + 0.5 to it / m.width + 0.8 }
        // Nor under a thumb.
        val thumb = window.document.getElementById("act")!!.getBoundingClientRect().takeIf { it.width > 0 }?.let { (((it.left + it.width / 2) * sharp - left) / size) to (((it.top + it.height / 2) * sharp - top) / size) }
        fun covers(x: Double, y: Double) = taken.count { (tx, ty) -> abs(tx - x) < w / 2 + 0.5 && abs(ty - y) < h / 2 + 0.6 } +
            if (thumb != null && abs(thumb.first - x) < w / 2 + 1.5 && abs(thumb.second - y) < h / 2 + 1.5) 3 else 0
        fun far(x: Double, y: Double) = m.lookouts.minOf { hypot(it.at.x.tiles - x, it.at.y.tiles - y) }
        fun steps(size: Double, half: Double) = (0..((size - 2 * half) * 4).toInt()).map { half + it / 4.0 }
        val spots = steps(m.width.toDouble(), w / 2).flatMap { x -> steps(m.height + 0.2, h / 2).map { x to it } }
        val (x, y) = spots.minByOrNull { (x, y) -> 100 * covers(x, y) + far(x, y) } ?: return
        at(x, y, k) {
            textAlign = CanvasTextAlign.CENTER
            inked(DANGER, 0.055) { box(-w / k / 2, -h / k / 2, w / k, h / k, 0.18) }
            fillStyle = "#fff"
            for ((i, t) in lines.withIndex()) fillText(t, 0.0, -0.1 + i * 0.48)
        }
    }

    private fun Pen.seen() {
        inked(DANGER, 0.06) { box(-0.62, -0.3, 1.24, 0.56, 0.16) }
        fillStyle = "#fff"
        font = "0.42px 'Lilita One'"
        textAlign = CanvasTextAlign.CENTER
        fillText("Seen!", 0.0, 0.13)
    }

    private fun Pen.match() {
        line(INK, 0.13) { seg(0.0, 0.0, 0.0, -0.2) }
        line("#e9c9a0", 0.06) { seg(0.0, 0.0, 0.0, -0.2) }
        inked(GLOW, 0.045) {
            moveTo(0.0, -0.52)
            quadraticCurveTo(0.16, -0.32, 0.0, -0.18)
            quadraticCurveTo(-0.16, -0.32, 0.0, -0.52)
        }
    }

    /** What shows for a moment after something happened. Worked out from the tick, so it also runs backwards. */
    private fun Pen.sparks(f: Frame) {
        for ((i, l) in f.map.lights.withIndex()) {
            val age = (f.tick - f.takenAt[i]) / 26.0
            if (f.takenAt[i] < 0 || age > 1) continue
            globalAlpha = 1 - age
            for (k in 0 until 10) {
                val a = k * PI / 5 + i
                val from = 0.45 + 0.9 * age
                line(if (k % 2 == 0) GLOW else TINTS[f.takenBy[i]], 0.1 * (1 - age) + 0.02) {
                    seg(l.x.tiles + cos(a) * from, l.y.tiles - 0.3 + sin(a) * from, l.x.tiles + cos(a) * (from + 0.28), l.y.tiles - 0.3 + sin(a) * (from + 0.28))
                }
            }
            globalAlpha = 1.0
        }
        for (b in f.runners) {
            val age = (f.tick - b.caughtAt) / 45.0
            if (b.caughtAt < 0 || age > 1) continue
            at(b.x.tiles, b.y.tiles - 1.5 - age * 0.5) {
                globalAlpha = min(1.0, 3 - 3 * age)
                seen()
                globalAlpha = 1.0
            }
        }
    }

    /** All nine: the lanterns let go of the roof and rise. */
    private fun Pen.finale(f: Frame, time: Double) {
        val since = (f.tick - f.takenAt.max() - 24) / 60.0
        if (since <= 0 || calm) return
        for (k in 0 until 70) {
            // Paper scraps, each with its own fall.
            val x = (k * 0.618 % 1) * (f.map.width + 6) - 3 + sin(time * 2 + k) * 0.3
            val y = (since * (2.6 + k % 5 * 0.5) + k * 0.37) % (f.map.height + 4) - 3
            at(x, y) {
                rotate(time * (1 + k % 3) + k)
                globalAlpha = min(1.0, since)
                fill(if (k % 6 == 5) GLOW else TINTS[k % 5]) { box(-0.13, -0.07 * cos(time * 5 + k), 0.26, 0.14 * cos(time * 5 + k)) }
                globalAlpha = 1.0
            }
        }
    }

    /** How far a lantern has risen, once all nine are lit. */
    private fun rise(f: Frame, i: Int): Double {
        if (!f.asleep) return 0.0
        val t = max(0.0, (f.tick - f.takenAt.max() - 24 - i * 3) / 60.0)
        return t * t * 0.55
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
            val puffs = List(6) { Triple((it - 2.5) * s * 0.85, -random.nextDouble() * s * 0.5, s * (1 - abs(it - 2.5) * 0.2)) }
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
            val (floor, front) = ROOFS[if (id == 0) 0 else 1 + (id - 1) % (ROOFS.size - 1)]
            val x = c.toDouble()
            val y = r.toDouble()
            if (h(c, r + 1) < 0) facade(x, y + 1, front, c, h(c - 1, r) != id || h(c - 1, r + 1) >= 0, h(c + 1, r) != id || h(c + 1, r + 1) >= 0)
            fillStyle = floor
            fillRect(x - 0.01, y - 0.01, 1.02, 1.02)
            if ((c + r) % 2 == 0) {
                fillStyle = "rgba(120,100,60,.075)"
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

    /**
     * Numbers each stretch of open roof, so that each gets its own colors. Walkways a single tile wide belong
     * to none and get 0. Sky is -1.
     */
    private fun houses(m: GameMap): IntArray {
        fun roof(c: Int, r: Int) = !m.isSky(c, r)
        fun open(c: Int, r: Int) = roof(c, r) && (0..1).any { dr -> (0..1).any { dc ->
            roof(c - dc, r - dr) && roof(c - dc + 1, r - dr) && roof(c - dc, r - dr + 1) && roof(c - dc + 1, r - dr + 1)
        } }
        val house = IntArray(m.width * m.height) { if (roof(it % m.width, it / m.width)) 0 else -1 }
        var next = 1
        for (start in house.indices) {
            if (house[start] != 0 || !open(start % m.width, start / m.width)) continue
            val todo = mutableListOf(start)
            while (todo.isNotEmpty()) {
                val i = todo.removeLast()
                val c = i % m.width
                val r = i / m.width
                if (house[i] != 0 || !open(c, r)) continue
                house[i] = next
                if (c > 0) todo += i - 1
                if (c < m.width - 1) todo += i + 1
                if (r > 0) todo += i - m.width
                if (r < m.height - 1) todo += i + m.width
            }
            next++
        }
        return house
    }

    private fun Pen.ground(f: Frame, me: Int, time: Double, game: Game? = null, guide: Guide? = null) {
        bridges(f)
        for (r in 0 until f.map.height) for (c in 0 until f.map.width) {
            val plate = f.map.plateAt(c, r)
            if (plate < 0) continue
            val down = f.gates[plate]
            at(c + 0.5, r + 0.5) {
                inked(if (down) PAIRS[plate] else "#eef1fa", 0.05) { box(-0.34, -0.34 + if (down) 0.03 else -0.05, 0.68, 0.68, 0.12) }
                fill(if (down) PAPER else PAIRS[plate]) { mark(plate, 0.17) }
            }
        }
        for (v in f.views) {
            if (v.size < 3) continue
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
            // Stripes, for eyes that don't tell red from green.
            save()
            clip()
            line("rgba(150,20,30,.28)", 0.06) {
                var d = 1.0
                while (d < SIGHT.tiles) {
                    oval(o.x.tiles, o.y.tiles, d)
                    d += 0.75
                }
            }
            restore()
        }
        for ((i, l) in f.map.lights.withIndex()) if (f.takenAt[i] >= 0) glow(l.x.tiles, l.y.tiles, 1.3)
        guide?.takeIf { game?.leads == true }?.let { guideline(f.map, it, me, time) }
        // Where the button is wanted.
        f.runners.getOrNull(me)?.takeIf { it.caughtAt < 0 && it.usesLeft > 0 }?.let {
            for ((i, s) in guide?.stops.orEmpty().withIndex()) if (s.kind == Stop.Kind.PRESS && guide!!.open(i)) at(s.at.x.tiles, s.at.y.tiles) {
                setLineDash(arrayOf(0.14, 0.12))
                for ((color, width) in listOf("#fff" to 0.18, TINTS[me] to 0.1)) line(color, width) { oval(0.0, 0.0, 0.5, 0.36) }
                setLineDash(arrayOf())
                // And where a leap goes from there.
                val to = guide.stops.getOrNull(i + 1)?.at?.takeIf { me == Runner.BOLT.ordinal && !guide.line && hypot((it.x - s.at.x).tiles, (it.y - s.at.y).tiles) < 4 } ?: return@at
                val turn = atan2((to.y - s.at.y).toDouble(), (to.x - s.at.x).toDouble())
                val far = hypot((to.x - s.at.x).tiles, (to.y - s.at.y).tiles)
                rotate(turn)
                for (k in 0..2) at(0.9 + (far - 1.5) * k / 2, 0.0) { inked(TINTS[me], 0.05) { corners(-0.16, -0.24, 0.22, 0.0, -0.16, 0.24, -0.04, 0.0) } }
            }
        }
        if (me >= 0) {
            reach(f, me, game?.before)
            aim(f, me, time, game?.learning == true)
        }
        f.runners.getOrNull(me)?.let { b ->
            val pulse = 0.04 * sin(time * 6)
            line("#fff", 0.16) { oval(b.x.tiles, b.y.tiles, 0.54 + pulse, 0.34 + pulse) }
            line(TINTS[me], 0.09) { oval(b.x.tiles, b.y.tiles, 0.54 + pulse, 0.34 + pulse) }
        }
    }

    /** Around dark lanterns nearby: from where a runner lights them. */
    private fun Pen.reach(f: Frame, me: Int, before: Frame?) {
        val b = f.runners.getOrNull(me) ?: return
        if (b.caughtAt >= 0 || b.matches == 0) return
        val r = REACH.tiles
        for ((i, l) in f.map.lights.withIndex()) {
            if (f.takenAt[i] >= 0 || (before != null && before.takenAt[i] >= 0)) continue
            val far = hypot((b.x - l.x).tiles, (b.y - l.y + LANTERN_HEIGHT / 2).tiles) / r
            if (far > ALMOST) continue
            globalAlpha = ((ALMOST - far) / (ALMOST - 1)).coerceIn(0.0, 1.0) * 0.9
            // Whoever is caught or has no match gets no ring, so one always means: come this close.
            setLineDash(arrayOf(0.02, 0.24))
            for ((color, width) in listOf(INK to 0.17, GLOW to 0.1)) line(color, width) { oval(l.x.tiles, l.y.tiles - LANTERN_HEIGHT.tiles / 2, r - FEET, r - FEET + LANTERN_HEIGHT.tiles / 2) }
            setLineDash(arrayOf())
            globalAlpha = 1.0
        }
    }

    /** Shows what the button would do: a bridge about to be, a landing, a plate that wants a brick. */
    private fun Pen.aim(f: Frame, me: Int, time: Double, learning: Boolean) {
        val who = Runner.entries[me]
        // Two looks at once are one too many for a newcomer, and one dummy is enough.
        if (learning && who == Runner.JIG && f.runners[me].usesLeft < who.uses) return
        // A leap over plain floor needs no telling.
        if (who == Runner.BOLT && f.aim.none { overSky(f, it) }) return
        globalAlpha = 0.65 + 0.3 * sin(time * 9)
        if (who == Runner.MIST) {
            val b = f.runners[me]
            setLineDash(arrayOf(0.2, 0.16))
            if (works) for ((color, width) in listOf("#fff" to 0.14, TINTS[me] to 0.07)) line(color, width) { oval(b.x.tiles, b.y.tiles, FOG_RADIUS.tiles) }
            setLineDash(arrayOf())
        }
        // Where the owls would look: past the dummy, and at everybody who stands behind it.
        if (who == Runner.JIG && !f.asleep) for (l in f.aim) at(l.x.tiles, l.y.tiles) {
            val b = f.runners[me]
            rotate(atan2((b.y - l.y).toDouble(), (b.x - l.x).toDouble()))
            val half = 2 * PI * HALF_CONE / CIRCLE
            fill("rgba(236,64,150,.16)") {
                moveTo(0.0, 0.0)
                arc(0.0, 0.0, SIGHT.tiles, -half, half)
                closePath()
            }
            setLineDash(arrayOf(0.2, 0.16))
            for ((color, width) in listOf("#fff" to 0.12, TINTS[me] to 0.06)) line(color, width) {
                moveTo(0.0, 0.0)
                arc(0.0, 0.0, SIGHT.tiles, -half, half)
                closePath()
            }
            setLineDash(arrayOf())
        }
        if (who < Runner.MIST) for (s in f.aim) at(s.x.tiles, s.y.tiles) {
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

    private fun Pen.bridges(f: Frame) {
        fun laid(col: Int, row: Int) = f.bridges.any { it.col == col && it.row == row }
        for (b in f.bridges) {
            val along = laid(b.col, b.row - 1) || laid(b.col, b.row + 1)
            val across = laid(b.col - 1, b.row) || laid(b.col + 1, b.row)
            bridge(b.x.tiles, b.y.tiles, if (along != across) along else f.map.isSky(b.col - 1, b.row) && f.map.isSky(b.col + 1, b.row))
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
    private fun Pen.standing(f: Frame, time: Double, earlier: Frame? = null, part: Double = 1.0, me: Int = -1) {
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
            things += l.at.y.tiles + 0.45 to { at(l.at.x.tiles, l.at.y.tiles + 0.15) { at(0.0, 0.0, 1.15) { owl(f.heads[i], alarm, f.asleep, time) } } }
        }
        for ((i, l) in m.lights.withIndex()) {
            val fresh = if (f.takenAt[i] < 0) 0.0 else max(0.0, 1 - (f.tick - f.takenAt[i]) / 16.0)
            val up = rise(f, i)
            if (up > 0) things += 99.0 to { at(l.x.tiles + sin(time + i) * up * 0.05, l.y.tiles + 0.2 - up, LANTERN) { lantern(f.takenBy[i], false, time + i, 0.0, loose = true) } }
            else put(l.x.tiles, l.y.tiles + 0.2) { at(0.0, 0.0, LANTERN) { lantern(f.takenBy[i], f.missed[i], time + i, fresh) } }
        }
        for (w in f.weights) put(w.x.tiles, w.y.tiles + 0.2) { weight() }
        for (d in f.decoys) things += d.y.tiles + 0.5 to { at(d.x.tiles, d.y.tiles + 0.2) { at(0.0, 0.0, FIGURE) { decoy(time, d.left / 60.0) } } }
        for (b in f.runners) {
            val x = way(earlier?.runners?.get(b.who)?.x, b.x, part)
            val y = way(earlier?.runners?.get(b.who)?.y, b.y, part) + 0.22
            // Nobody hides the runner being played.
            val row = if (b.who != me) y else f.runners.filter { abs(it.x - b.x) < TILE && abs(it.y - b.y) < TILE }.maxOf { it.y.tiles } + 0.23
            things += row to { at(x, y) { figure(f, b) } }
        }
        things.sortBy { it.first }
        for ((_, draw) in things) draw()
    }

    private fun Pen.figure(f: Frame, b: Frame.Runner) {
        val out = b.caughtAt >= 0
        val air = when {
            b.leap > 0 -> sin(PI * b.leap / LEAP_TICKS) * 0.8
            f.asleep && !b.moving -> abs(sin(f.tick * 0.12 + b.who)) * 0.3
            else -> 0.0
        }
        if (out) globalAlpha = 0.38
        at(0.0, 0.0, FIGURE) { runner(b.who, b.facing, f.tick * 0.34 + b.who, b.moving, air) }
        globalAlpha = 1.0
        if (!out && b.seen > 0) at(0.0, -1.45) { alarm(b.seen.toDouble() / CATCH_TICKS) }
    }

    /** The runner being played and dark lanterns show through fog, at least as an outline of themselves. */
    private fun Pen.hidden(f: Frame, b: Frame.Runner) {
        fun foggy(x: Int, y: Int) = f.fogs.any { hypot((it.x - x).toDouble(), (it.y - y).toDouble()) < FOG_RADIUS + TILE / 2 }
        globalAlpha = 0.6
        for ((i, l) in f.map.lights.withIndex()) if (f.takenAt[i] < 0 && foggy(l.x, l.y)) at(l.x.tiles, l.y.tiles + 0.2, LANTERN) { lantern(-1, f.missed[i], 0.0, 0.0) }
        globalAlpha = 1.0
        if (b.caughtAt >= 0 || !foggy(b.x, b.y)) return
        globalAlpha = 0.6
        at(b.x.tiles, b.y.tiles + 0.22, FIGURE) { runner(b.who, b.facing, f.tick * 0.34 + b.who, b.moving, if (b.leap > 0) sin(PI * b.leap / LEAP_TICKS) * 0.8 else 0.0) }
        globalAlpha = 1.0
    }

    private fun way(from: Int?, to: Int, part: Double) = ((from ?: to) + (to - (from ?: to)) * part) / TILE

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
            // Sunk into the floor: only its two posts still show.
            globalAlpha = 0.4
            line(PAIRS[pair], 0.07) { if (upright) seg(0.0, -0.35, 0.0, 0.35) else seg(-0.35, 0.0, 0.35, 0.0) }
            globalAlpha = 1.0
            for (side in intArrayOf(-1, 1)) inked(PAIRS[pair], 0.045) { if (upright) box(-0.13, side * 0.46 - 0.12, 0.26, 0.22, 0.05) else box(side * 0.46 - 0.11, -0.14, 0.22, 0.26, 0.05) }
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
                    oval(p.x.tiles + cos(a) * d, p.y.tiles + sin(a) * d * 0.9 - 0.12 * shade, r * 0.36)
                }
            }
            globalAlpha = 1.0
            at(p.x.tiles, p.y.tiles) { dial(p.left.toDouble() / FOG_TICKS, TINTS[Runner.MIST.ordinal], time) }
        }
        for (d in f.decoys) at(d.x.tiles, d.y.tiles - 1.15) { dial(d.left.toDouble() / DECOY_TICKS, TINTS[Runner.JIG.ordinal], time) }
    }
}

val Int.tiles get() = toDouble() / TILE
