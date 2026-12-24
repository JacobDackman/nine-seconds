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

private const val CELL = 256
private const val LEAP_COST = 1700.0

/** What to press next to get closer to a place. */
data class Steer(val way: Int, val leap: Boolean)

/**
 * The shortest ways over a roof, as if every gate were open: a runner who meets a shut one waits there.
 * [bridges] are tiles of sky that count as floor.
 */
class Ways(private val map: GameMap, bridges: Set<Spot>, private val leaps: Boolean) {
    private val floor = BooleanArray(map.width * map.height) { i ->
        val c = i % map.width
        val r = i / map.width
        !map.isWall(c, r) && (!map.isSky(c, r) || Spot.of(c, r) in bridges)
    }
    private val across = map.width * TILE / CELL
    private val down = map.height * TILE / CELL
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
            if (d < 1.5 * CELL) offer(i, d)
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
            if (leaps) for (way in 1..WAYS) {
                // Who could land here by leaping this way?
                val a = (way - 1) * CIRCLE / WAYS
                val n = cellAt(Math.floorDiv(place(x) - cosine(a) * LEAP_LENGTH / TILE, CELL), Math.floorDiv(place(y) - sine(a) * LEAP_LENGTH / TILE, CELL))
                if (n >= 0 && overSky(n, a)) offer(n, d + LEAP_COST)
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

    /** Whether a leap from a cell crosses sky and no wall. */
    private fun overSky(cell: Int, angle: Int): Boolean {
        var sky = false
        for (d in CELL..LEAP_LENGTH step CELL) {
            val c = (place(cell % across) + cosine(angle) * d / TILE).floorDiv(TILE)
            val r = (place(cell / across) + sine(angle) * d / TILE).floorDiv(TILE)
            if (map.isWall(c, r)) return false
            if (map.isSky(c, r)) sky = true
        }
        return sky
    }

    fun distance(x: Int, y: Int, to: Spot): Double = near(field(to), x, y)

    private fun near(far: DoubleArray, x: Int, y: Int): Double {
        var best = Double.MAX_VALUE
        val cx = Math.floorDiv(x - CELL / 2, CELL)
        val cy = Math.floorDiv(y - CELL / 2, CELL)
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
                val d = if (straight < 2 * CELL) hypot((to.x - x - dx).toDouble(), (to.y - y - dy).toDouble()) else near(far, x + 4 * dx, y + 4 * dy)
                if (d < least) {
                    least = d
                    steer = Steer(way, false)
                }
            }
        }
        if (leaps && mayLeap) for (way in 1..WAYS) {
            val a = (way - 1) * CIRCLE / WAYS
            val lx = x + cosine(a) * LEAP_LENGTH / TILE
            val ly = y + sine(a) * LEAP_LENGTH / TILE
            val from = cellAt(Math.floorDiv(x, CELL), Math.floorDiv(y, CELL))
            if (from < 0 || !canStand(lx, ly) || !overSky(from, a)) continue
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
        fun place(cell: Int) = cell * CELL + CELL / 2
        val STEPS = buildList {
            for (dy in -2..2) for (dx in -2..2) {
                val s = dx * dx + dy * dy
                if (s == 1 || s == 2 || s == 5) add(dx to dy)
            }
        }
    }
}
