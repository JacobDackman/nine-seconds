package nine.lab

import nine.CIRCLE
import nine.GameMap
import nine.LEAP_LENGTH
import nine.RADIUS
import nine.SPEED
import nine.Spot
import nine.TILE
import nine.WAYS
import nine.cosine
import nine.sine
import java.util.PriorityQueue
import kotlin.math.hypot

/** Ways are planned on a grid of half tiles: tile middles, tile corners and the middles of their sides. */
private const val CELL = TILE / 2
private const val LOOK = TILE / 4
private const val LEAP_COST = 1700.0

/** What to press next to get closer to a place. */
data class Steer(val way: Int, val leap: Boolean)

private fun place(cell: Int) = cell * CELL
private fun cellOf(at: Int) = (at + CELL / 2).floorDiv(CELL)

/** Which leaps cross sky and no wall, for every cell and way. */
class Leaps(map: GameMap) {
    private val across = map.width * TILE / CELL + 1
    private val over = BooleanArray(across * (map.height * TILE / CELL + 1) * WAYS) { i ->
        val cell = i / WAYS
        val angle = i % WAYS * CIRCLE / WAYS
        val tiles = (LOOK..LEAP_LENGTH step LOOK).map { d ->
            (place(cell % across) + cosine(angle) * d / TILE).floorDiv(TILE) to (place(cell / across) + sine(angle) * d / TILE).floorDiv(TILE)
        }
        tiles.none { (c, r) -> map.isWall(c, r) } && tiles.any { (c, r) -> map.isSky(c, r) }
    }

    fun overSky(cell: Int, way: Int) = over[cell * WAYS + way - 1]
}

/**
 * The shortest ways over a roof, as if every gate were open: a runner who meets a shut one waits there.
 * [bridges] are tiles of sky that count as floor.
 */
class Ways(private val map: GameMap, bridges: Set<Spot>, private val leaps: Leaps?) {
    private val floor = BooleanArray(map.width * map.height) { i ->
        val c = i % map.width
        val r = i / map.width
        !map.isWall(c, r) && (!map.isSky(c, r) || Spot.of(c, r) in bridges)
    }
    private val across = map.width * TILE / CELL + 1
    private val down = map.height * TILE / CELL + 1
    private val stand = BooleanArray(across * down) { canStand(place(it % across), place(it / across)) }
    private val fields = HashMap<Spot, DoubleArray>()

    /** The distance to [to] from every cell. */
    private fun field(to: Spot) = fields.getOrPut(to) {
        val far = DoubleArray(across * down) { Double.MAX_VALUE }
        val queue = PriorityQueue<Pair<Double, Int>>(compareBy { it.first })
        fun offer(cell: Int, d: Double) {
            if (d < far[cell]) {
                far[cell] = d
                queue += d to cell
            }
        }
        for (i in stand.indices) if (stand[i]) {
            val d = hypot((place(i % across) - to.x).toDouble(), (place(i / across) - to.y).toDouble())
            if (d < CELL) offer(i, d)
        }
        while (queue.isNotEmpty()) {
            val (d, cell) = queue.poll()
            if (d > far[cell]) continue
            val x = cell % across
            val y = cell / across
            for ((dx, dy) in STEPS) {
                val n = cellAt(x + dx, y + dy)
                if (n < 0 || !canStand((place(x) + place(x + dx)) / 2, (place(y) + place(y + dy)) / 2)) continue
                offer(n, d + CELL * hypot(dx.toDouble(), dy.toDouble()))
            }
            if (leaps != null) for (way in 1..WAYS) {
                // Who could land here by leaping this way?
                val a = (way - 1) * CIRCLE / WAYS
                val n = cellAt(cellOf(place(x) - cosine(a) * LEAP_LENGTH / TILE), cellOf(place(y) - sine(a) * LEAP_LENGTH / TILE))
                if (n >= 0 && leaps.overSky(n, way)) offer(n, d + LEAP_COST)
            }
        }
        far
    }

    private fun cellAt(x: Int, y: Int) = if (x in 0 until across && y in 0 until down && stand[y * across + x]) y * across + x else -1

    fun canStand(x: Int, y: Int): Boolean {
        for (r in (y - RADIUS).floorDiv(TILE)..(y + RADIUS).floorDiv(TILE)) {
            for (c in (x - RADIUS).floorDiv(TILE)..(x + RADIUS).floorDiv(TILE)) {
                if (c !in 0 until map.width || r !in 0 until map.height || !floor[r * map.width + c]) return false
            }
        }
        return true
    }

    fun distance(x: Int, y: Int, to: Spot): Double = near(field(to), x, y)

    private fun near(far: DoubleArray, x: Int, y: Int): Double {
        var best = Double.MAX_VALUE
        val cx = x.floorDiv(CELL)
        val cy = y.floorDiv(CELL)
        for (gy in cy..cy + 1) for (gx in cx..cx + 1) {
            val n = cellAt(gx, gy)
            if (n >= 0 && far[n] < Double.MAX_VALUE) best = minOf(best, far[n] + hypot((place(gx) - x).toDouble(), (place(gy) - y).toDouble()))
        }
        return best
    }

    fun steer(x: Int, y: Int, to: Spot, mayLeap: Boolean): Steer {
        val far = field(to)
        val straight = hypot((to.x - x).toDouble(), (to.y - y).toDouble())
        var best = near(far, x, y)
        var steer = Steer(0, false)
        var least = Double.MAX_VALUE
        for (way in 1..WAYS) {
            val a = (way - 1) * CIRCLE / WAYS
            val dx = cosine(a) * SPEED / TILE
            val dy = sine(a) * SPEED / TILE
            if (canStand(x + dx, y + dy) && canStand(x + 4 * dx, y + 4 * dy)) {
                val d = if (straight < CELL) hypot((to.x - x - dx).toDouble(), (to.y - y - dy).toDouble()) else near(far, x + 4 * dx, y + 4 * dy)
                if (d < least) {
                    least = d
                    steer = Steer(way, false)
                }
            }
        }
        if (leaps != null && mayLeap) for (way in 1..WAYS) {
            val a = (way - 1) * CIRCLE / WAYS
            val lx = x + cosine(a) * LEAP_LENGTH / TILE
            val ly = y + sine(a) * LEAP_LENGTH / TILE
            val from = cellAt(cellOf(x), cellOf(y))
            if (from < 0 || !leaps.overSky(from, way) || !canStand(lx, ly)) continue
            val d = near(far, lx, ly) + LEAP_COST
            if (d < best - CELL && d < least) {
                best = d
                least = d
                steer = Steer(way, true)
            }
        }
        return steer
    }

    private companion object {
        val STEPS = buildList {
            for (dy in -2..2) for (dx in -2..2) {
                val s = dx * dx + dy * dy
                if (s == 1 || s == 2 || s == 5) add(dx to dy)
            }
        }
    }
}
