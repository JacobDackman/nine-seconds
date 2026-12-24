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
private const val LOOK = TILE / 8
private const val LEAP_COST = 1700.0

/** What to press next to get closer to a place. */
data class Steer(val way: Int, val leap: Boolean)

private fun place(cell: Int) = cell * CELL
private fun cellOf(at: Int) = (at + CELL / 2).floorDiv(CELL)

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
    private val across = map.width * TILE / CELL + 1
    private val down = map.height * TILE / CELL + 1
    private val stand = BooleanArray(across * down) { canStand(place(it % across), place(it / across)) }
    private val fields = HashMap<Spot, DoubleArray>()

    /** For each cell, the cells a leap could start from to land there. */
    private val before = Array(across * down) { mutableListOf<Int>() }.also { all ->
        if (leaps) for (i in stand.indices) if (stand[i]) for (way in 1..WAYS) {
            val (x, y) = landing(place(i % across), place(i / across), way) ?: continue
            val n = cellAt(cellOf(x), cellOf(y))
            if (n >= 0) all[n] += i
        }
    }

    /** Where a leap from a place would end, if it crosses sky. */
    private fun landing(x: Int, y: Int, way: Int): Pair<Int, Int>? {
        val dx = cosine((way - 1) * CIRCLE / WAYS)
        val dy = sine((way - 1) * CIRCLE / WAYS)
        var land: Pair<Int, Int>? = null
        var sky = false
        for (d in LOOK..LEAP_LENGTH step LOOK) {
            val px = x + dx * d / TILE
            val py = y + dy * d / TILE
            if (map.isWall(px.floorDiv(TILE), py.floorDiv(TILE))) break
            if (map.isSky(px.floorDiv(TILE), py.floorDiv(TILE))) sky = true
            else if (sky && d >= TILE && canStand(px, py)) land = px to py
        }
        return land
    }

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
            for (n in before[cell]) offer(n, d + LEAP_COST)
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
        val best = near(far, x, y)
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
        if (leaps && mayLeap) for (way in 1..WAYS) {
            val (lx, ly) = landing(x, y, way) ?: continue
            val d = near(far, lx, ly) + LEAP_COST
            if (d < best + CELL / 2 && d <= least) {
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
