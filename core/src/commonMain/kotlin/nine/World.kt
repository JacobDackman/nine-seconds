package nine

import kotlin.math.abs
import kotlin.math.max
import kotlin.math.min

/** How far a lookout sees, and half the width of its cone. */
const val SIGHT = 6 * TILE + TILE / 2
const val HALF_CONE = 60

/** How fast a lookout can turn its head, in steps a tick. */
private const val HEAD_TURN = 14

/** Something that happened on a tick, for the sound and the picture. */
data class Event(val kind: Kind, val who: Int, val x: Int, val y: Int) {
    enum class Kind { LIGHT, GATE_OPEN, GATE_SHUT, CAUGHT, WEIGHT, BRIDGE, LEAP, LAND, FOG, DECOY, NOPE }
}

/** One runner, live or replayed. */
class Body(val who: Int, start: Spot) {
    var x = start.x
    var y = start.y

    /** The last way moved, as an angle. */
    var facing = 0
    var moving = false
    var usesLeft = Runner.entries[who].uses
    var matches = MATCHES

    /** The last tick the button found nothing to do, or -1. */
    var nopeAt = -1

    /** The lantern last left to somebody before them, and the last tick they were at it, or -1. */
    var left = -1
    var leftAt = -1

    /** Ticks a lookout has had this runner in view. */
    var seen = 0

    /** The tick this runner was caught, or -1. Their lanterns go out, and they run on as a shadow that touches nothing. */
    var caughtAt = -1
    val caught get() = caughtAt >= 0

    /** It was a dummy that made the lookout look their way. */
    var lured = false

    /** Ticks left in the air, or 0. */
    var leap = 0
    internal var leapX = 0
    internal var leapY = 0
    internal var fromX = 0
    internal var fromY = 0
    internal var held = false
}

/** Fog or a decoy: where it is and from when until when. */
class Patch(val x: Int, val y: Int, val since: Int, val until: Int)

/**
 * The game itself. Every runner so far moves at once, each from their own [Track]. Whoever is playing adds
 * to the last track just before each [step]. The same tracks always give the same run.
 *
 * Runners leave each other's lanterns alone: what somebody before them is going to light, by [promises], costs
 * the later ones no match.
 */
class World(val map: GameMap, private val tracks: List<Track>, private val promises: List<IntArray> = promises(map, tracks)) {
    var tick = 0
        private set
    val bodies = tracks.indices.map { Body(it, map.starts[it]) }

    /** For each light, the tick it was taken, or -1. */
    val takenAt = IntArray(map.lights.size) { -1 }

    /** For each light, who took it, or -1. */
    val takenBy = IntArray(map.lights.size) { -1 }

    /** Lights a caught runner lit or ran through: they count if someone keeps that runner from being caught. */
    val missed = BooleanArray(map.lights.size)
    val gateOpen = BooleanArray(GATES)
    val heads = IntArray(map.lookouts.size) { patrol(map.lookouts[it], 0) }
    val fogs = mutableListOf<Patch>()
    val decoys = mutableListOf<Patch>()

    /** Tiles with a weight on them, and tiles of sky with a bridge. */
    val weights = mutableListOf<Spot>()
    val bridges = mutableListOf<Spot>()

    /** What happened on the last tick. */
    val events = mutableListOf<Event>()

    /** Once all of them are lit the lookouts have nothing left to guard, and nod off. */
    val asleep get() = takenAt.none { it < 0 }
    val done get() = tick >= TURN_TICKS
    val lightsTaken get() = takenAt.count { it >= 0 }

    /** The tick of the last light, the tie-break between equal runs. */
    val lastLight get() = takenAt.max()

    /** Plays one tick. */
    fun step() {
        events.clear()
        fogs.removeAll { it.until <= tick }
        decoys.removeAll { it.until <= tick }
        for (b in bodies) move(b, tracks[b.who].way(tick), tracks[b.who].button(tick))
        setGates()
        look()
        takeLights()
        tick++
    }

    private fun tell(kind: Event.Kind, who: Int, x: Int, y: Int) {
        events += Event(kind, who, x, y)
    }

    private fun move(b: Body, way: Int, button: Boolean) {
        val pressed = button && !b.held
        b.held = button
        b.moving = way > 0
        if (way > 0) b.facing = (way - 1) * CIRCLE / WAYS
        if (b.leap > 0) {
            val gone = LEAP_TICKS - --b.leap
            b.x = b.fromX + (b.leapX - b.fromX) * gone / LEAP_TICKS
            b.y = b.fromY + (b.leapY - b.fromY) * gone / LEAP_TICKS
            if (b.leap == 0) tell(Event.Kind.LAND, b.who, b.x, b.y)
            return
        }
        if (pressed && !b.caught) {
            if (b.usesLeft > 0 && act(b)) {
                b.usesLeft--
                b.nopeAt = -1
            } else {
                b.nopeAt = tick
                tell(Event.Kind.NOPE, b.who, b.x, b.y)
            }
            if (b.leap > 0) return
        }
        if (way == 0) return
        val dx = cosine(b.facing) * SPEED / TILE
        val dy = sine(b.facing) * SPEED / TILE
        val wentX = slide(b, dx, 0)
        val wentY = slide(b, 0, dy)
        // The way they mostly want to go is shut, even if they slip along the wall a little.
        val stuck = if (abs(dx) > abs(dy)) !wentX else if (abs(dy) > abs(dx)) !wentY else !wentX && !wentY
        if (stuck) roundCorner(b, dx, dy)
    }

    /** Moves along one axis as far as it goes. False if that was nowhere. */
    private fun slide(b: Body, dx: Int, dy: Int): Boolean {
        var left = max(abs(dx), abs(dy))
        if (left == 0) return false
        val sx = dx.compareTo(0)
        val sy = dy.compareTo(0)
        if (canStand(b.x + dx, b.y + dy)) {
            b.x += dx
            b.y += dy
            return true
        }
        var went = false
        while (left > 0) {
            val s = min(left, 8)
            if (!canStand(b.x + sx * s, b.y + sy * s)) break
            b.x += sx * s
            b.y += sy * s
            left -= s
            went = true
        }
        return went
    }

    /** Helps a runner who catches a corner by a little: slips them past it. */
    private fun roundCorner(b: Body, dx: Int, dy: Int) {
        for (off in 1..CORNER_HELP / HELP_STEP) for (side in intArrayOf(-1, 1)) {
            val o = off * HELP_STEP * side
            val (px, py) = if (abs(dx) > abs(dy)) 0 to o else o to 0
            val (mx, my) = if (abs(dx) > abs(dy)) dx to 0 else 0 to dy
            if (canStand(b.x + px + mx, b.y + py + my) && canStand(b.x + px, b.y + py)) {
                val s = min(abs(o), SPEED) * side
                if (px != 0) b.x += s else b.y += s
                return
            }
        }
    }

    fun canStand(x: Int, y: Int): Boolean {
        val c0 = (x - RADIUS).floorDiv(TILE)
        val c1 = (x + RADIUS).floorDiv(TILE)
        val r0 = (y - RADIUS).floorDiv(TILE)
        val r1 = (y + RADIUS).floorDiv(TILE)
        for (r in r0..r1) for (c in c0..c1) if (!isFloor(c, r)) return false
        return true
    }

    private fun isFloor(col: Int, row: Int): Boolean {
        if (map.isWall(col, row)) return false
        if (map.isSky(col, row)) return hasBridge(col, row)
        val g = map.gateAt(col, row)
        return g < 0 || gateOpen[g]
    }

    fun hasBridge(col: Int, row: Int) = bridges.any { it.col == col && it.row == row }

    /**
     * Where the button would do something for a runner now: the plate for a brick, the sky a bridge would
     * cover, the landing of a leap, the lookouts that fog could blind or a dummy would draw.
     */
    fun aim(b: Body): List<Spot> = when {
        b.caught || b.usesLeft == 0 || b.leap > 0 -> emptyList()
        b.who == Runner.BRICK.ordinal -> listOfNotNull(plateNear(b))
        b.who == Runner.SPAN.ordinal -> gapAhead(b)
        b.who == Runner.BOLT.ordinal -> listOfNotNull(landing(b))
        b.who == Runner.MIST.ordinal -> map.lookouts.map { it.at }.filter { near(b.x, b.y, it.x, it.y, SIGHT + FOG_RADIUS) }
        else -> map.lookouts.map { it.at }.filter { near(b.x, b.y, it.x, it.y, DECOY_RANGE) }
    }

    private fun act(b: Body): Boolean {
        val aim = aim(b)
        val runner = Runner.entries[b.who]
        if (aim.isEmpty() || (asleep && (runner == Runner.MIST || runner == Runner.JIG))) return false
        when (runner) {
            Runner.BRICK -> {
                weights += aim
                tell(Event.Kind.WEIGHT, b.who, aim[0].x, aim[0].y)
            }
            Runner.SPAN -> {
                bridges += aim
                tell(Event.Kind.BRIDGE, b.who, aim[aim.size / 2].x, aim[aim.size / 2].y)
            }
            Runner.BOLT -> {
                b.fromX = b.x
                b.fromY = b.y
                b.leapX = aim[0].x
                b.leapY = aim[0].y
                b.leap = LEAP_TICKS
                tell(Event.Kind.LEAP, b.who, b.x, b.y)
            }
            Runner.MIST -> {
                fogs += Patch(b.x, b.y, tick, tick + FOG_TICKS)
                tell(Event.Kind.FOG, b.who, b.x, b.y)
            }
            Runner.JIG -> {
                decoys += Patch(b.x, b.y, tick, tick + DECOY_TICKS)
                tell(Event.Kind.DECOY, b.who, b.x, b.y)
            }
        }
        return true
    }

    /** The free plate underfoot, or one close by. */
    private fun plateNear(b: Body): Spot? {
        val here = Spot(b.x, b.y)
        for (r in here.row - 1..here.row + 1) for (c in here.col - 1..here.col + 1) {
            val s = Spot.of(c, r)
            if (map.plateAt(c, r) >= 0 && s !in weights && max(abs(s.x - b.x), abs(s.y - b.y)) <= PLATE_REACH) return s
        }
        return null
    }

    /** The gap a runner faces. Whoever faces it at a slant means the one they are up against. */
    private fun gapAhead(b: Body): List<Spot> {
        val ahead = ((b.facing + CIRCLE / 8) / (CIRCLE / 4)) % 4
        val slant = b.facing % (CIRCLE / 4)
        if (slant == 0) return gap(b, ahead)
        val aside = if (slant < CIRCLE / 8) (ahead + 1) % 4 else (ahead + 3) % 4
        return gap(b, ahead).ifEmpty { gap(b, aside) }
    }

    /** The open sky on one side, if there is roof beyond it no more than [BRIDGE_TILES] away. */
    private fun gap(b: Body, quarter: Int): List<Spot> {
        val dc = intArrayOf(1, 0, -1, 0)[quarter]
        val dr = intArrayOf(0, 1, 0, -1)[quarter]
        val here = Spot(b.x, b.y)
        var c = here.col + dc
        var r = here.row + dr
        if (isFloor(c, r)) {
            c += dc
            r += dr
        }
        val gap = mutableListOf<Spot>()
        while (gap.size <= BRIDGE_TILES && map.isSky(c, r) && !hasBridge(c, r)) {
            gap += Spot.of(c, r)
            c += dc
            r += dr
        }
        return if (gap.size > BRIDGE_TILES || map.isSky(c, r) || map.isWall(c, r)) emptyList() else gap
    }

    /** The farthest place to land ahead, over open sky but not through walls or shut gates. */
    private fun landing(b: Body): Spot? {
        val dx = cosine(b.facing)
        val dy = sine(b.facing)
        var land: Spot? = null
        for (d in LEAP_STEP..LEAP_LENGTH step LEAP_STEP) {
            val s = Spot(b.x + dx * d / TILE, b.y + dy * d / TILE)
            val g = map.gateAt(s.x.floorDiv(TILE), s.y.floorDiv(TILE))
            if (map.isWall(s.x.floorDiv(TILE), s.y.floorDiv(TILE)) || (g >= 0 && !gateOpen[g])) break
            if (d >= TILE && canStand(s.x, s.y)) land = s
        }
        return land
    }

    private fun setGates() {
        for (g in 0 until GATES) {
            val down = weights.any { map.plateAt(it.col, it.row) == g } ||
                bodies.any { !it.caught && it.leap == 0 && map.plateAt(it.x / TILE, it.y / TILE) == g }
            // A gate waits for whoever stands in it.
            val open = down || (gateOpen[g] && bodies.any { standsIn(it, g) })
            if (open != gateOpen[g]) {
                gateOpen[g] = open
                tell(if (open) Event.Kind.GATE_OPEN else Event.Kind.GATE_SHUT, g, 0, 0)
            }
        }
    }

    private fun standsIn(b: Body, gate: Int): Boolean {
        for (r in (b.y - RADIUS).floorDiv(TILE)..(b.y + RADIUS).floorDiv(TILE)) {
            for (c in (b.x - RADIUS).floorDiv(TILE)..(b.x + RADIUS).floorDiv(TILE)) if (map.gateAt(c, r) == gate) return true
        }
        return false
    }

    private fun look() {
        if (asleep) return
        for ((i, l) in map.lookouts.withIndex()) {
            val lure = lure(l)
            val goal = if (lure != null) angleOf(lure.x - l.at.x, lure.y - l.at.y) else patrol(l, tick)
            heads[i] = (heads[i] + turnBetween(heads[i], goal).coerceIn(-HEAD_TURN, HEAD_TURN)).mod(CIRCLE)
        }
        for (b in bodies) {
            if (b.caught) continue
            b.seen = if (map.lookouts.indices.any { sees(it, b.x, b.y) }) b.seen + 1 else max(0, b.seen - 1)
            if (b.seen >= CATCH_TICKS) {
                b.caughtAt = tick
                b.lured = map.lookouts.indices.any { sees(it, b.x, b.y) && lure(map.lookouts[it]) != null }
                for (i in takenBy.indices) if (takenBy[i] == b.who) {
                    takenAt[i] = -1
                    takenBy[i] = -1
                    missed[i] = true
                }
                tell(Event.Kind.CAUGHT, b.who, b.x, b.y)
            }
        }
    }

    /** The dummy that a lookout stares at. */
    private fun lure(l: Lookout) = decoys.lastOrNull { near(it.x, it.y, l.at.x, l.at.y, DECOY_RANGE) }

    private fun sees(lookout: Int, x: Int, y: Int): Boolean {
        val l = map.lookouts[lookout].at
        val dx = x - l.x
        val dy = y - l.y
        if (!near(x, y, l.x, l.y, SIGHT)) return false
        val a = heads[lookout] - HALF_CONE
        val z = heads[lookout] + HALF_CONE
        if (cosine(a) * dy - sine(a) * dx < 0 || cosine(z) * dy - sine(z) * dx > 0) return false
        return clearFor(l, dx, dy) >= TILE
    }

    /** The outline of what a lookout sees now: itself, then points along the far edge. */
    fun view(lookout: Int): List<Spot> {
        val l = map.lookouts[lookout].at
        if (asleep) return listOf(l)
        return listOf(l) + (-HALF_CONE..HALF_CONE step VIEW_STEP).map { a ->
            val dx = SIGHT * cosine(heads[lookout] + a) / TILE
            val dy = SIGHT * sine(heads[lookout] + a) / TILE
            var far = clearFor(l, dx, dy)
            // Up to here it is clear. Feel for the edge itself, so that the outline is straight along a wall.
            var step = SIGHT_STEP
            while (far < TILE && step > 0) {
                val on = min(TILE, far + step * TILE / SIGHT)
                if (!blocksSight(l.x + dx * on / TILE, l.y + dy * on / TILE, l)) far = on
                step /= 2
            }
            Spot(l.x + dx * far / TILE, l.y + dy * far / TILE)
        }
    }

    /** How far along (dx, dy) a lookout at [from] can see, where [TILE] is all the way. */
    private fun clearFor(from: Spot, dx: Int, dy: Int): Int {
        val steps = max(1, max(abs(dx), abs(dy)) / SIGHT_STEP)
        for (i in 1..steps) {
            val x = from.x + dx * i / steps
            val y = from.y + dy * i / steps
            if (blocksSight(x, y, from)) return (i - 1) * TILE / steps
        }
        return TILE
    }

    private fun blocksSight(x: Int, y: Int, from: Spot): Boolean {
        val c = x.floorDiv(TILE)
        val r = y.floorDiv(TILE)
        if (c == from.col && r == from.row) return false
        val g = map.gateAt(c, r)
        return map.isWall(c, r) || (g >= 0 && !gateOpen[g]) || fogs.any { near(x, y, it.x, it.y, FOG_RADIUS) }
    }

    private fun takeLights() {
        for (b in bodies) for ((i, l) in map.lights.withIndex()) {
            if (takenAt[i] >= 0 || b.matches == 0) continue
            if (!near(b.x, b.y, l.x, l.y, REACH) && !near(b.x, b.y, l.x, l.y - LANTERN_HEIGHT, REACH)) continue
            val owner = promises[b.who][i]
            if (owner >= 0 && !bodies[owner].caught) {
                if (!b.caught) b.leftAt = tick
                b.left = i
                continue
            }
            if (b.caught) {
                if (!missed[i]) b.matches--
                missed[i] = true
            } else {
                b.matches--
                takenAt[i] = tick
                takenBy[i] = b.who
                tell(Event.Kind.LIGHT, b.who, l.x, l.y)
            }
        }
    }

    companion object {
        const val GATES = 4
        const val BRIDGE_TILES = 3
        private const val LEAP_STEP = 128
        private const val SIGHT_STEP = 128
        private const val VIEW_STEP = 2
        private const val CORNER_HELP = 640
        private const val HELP_STEP = 40

        private fun near(ax: Int, ay: Int, bx: Int, by: Int, r: Int): Boolean {
            val dx = ax - bx
            val dy = ay - by
            return abs(dx) <= r && abs(dy) <= r && dx * dx + dy * dy <= r * r
        }

        /** Where a lookout looks when nothing draws its eye. */
        fun patrol(l: Lookout, tick: Int) =
            (l.facing + l.sweep * sine((tick + l.phase) * CIRCLE / l.period) / TILE).mod(CIRCLE)

        /**
         * Who before each runner is going to light which lantern, or -1: what the run was like without that runner and
         * those after. Whoever plays has seen a tick over these. The last track may still be empty.
         */
        fun promises(map: GameMap, tracks: List<Track>): List<IntArray> {
            val all = mutableListOf(IntArray(map.lights.size) { -1 })
            for (n in 1 until tracks.size) all += World(map, tracks.take(n), all.toList()).also { while (!it.done) it.step() }.takenBy
            return all
        }

        /** Plays finished tracks to the end. */
        fun play(map: GameMap, tracks: List<Track>) = World(map, tracks).also { while (!it.done) it.step() }
    }
}
