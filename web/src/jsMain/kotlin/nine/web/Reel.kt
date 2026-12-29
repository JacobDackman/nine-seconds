package nine.web

import nine.GameMap
import nine.Guide
import nine.TICKS_PER_SECOND
import nine.TILE
import nine.Track
import nine.WAYS
import nine.World

/** A run being played or watched, with every frame kept so it can be wound back. */
class Reel(val map: GameMap, val tracks: List<Track>) {
    private val world = World(map, tracks)
    private val frames = mutableListOf(Frame(world))
    private var at = 0
    val frame get() = frames[at]
    val done get() = world.done

    /** Nothing more to see: the nine seconds are up, or all nine have been lit for a while. */
    val over get() = done || (last.asleep && last.tick > last.takenAt.max() + JOY_TICKS)
    val last get() = frames.last()

    /** The frame before the one on show. */
    val earlier get() = frames[(at - 1).coerceAtLeast(0)]

    /** Plays one more tick. */
    fun advance() {
        world.step()
        frames += Frame(world)
        at = frames.lastIndex
    }

    /** Tells [guide] how far the runner being played has come. */
    fun follow(guide: Guide, built: Boolean) = guide.follow(world, world.bodies.last(), built)
    fun move(guide: Guide, built: Boolean, way: Int, button: Boolean, pressed: Boolean) = guide.move(world, world.bodies.last(), built, way, button, pressed)
    fun press(guide: Guide, built: Boolean) = guide.press(world, world.bodies.last(), built)

    /** The owls are going to catch the runner being played if they stay where they are. */
    fun doomed(promises: List<IntArray>): Boolean = World(map, tracks, promises).also { while (!it.done) it.step() }.bodies.last().caught
    fun promises() = World.promises(map, tracks)

    /** Which way to go for a runner who pushes [way] over an edge, although there is a bridge close by. */
    fun around(way: Int): Int {
        val b = world.bodies.last()
        if (way == 0 || b.leap > 0 || b.x != earlier.runners.last().x || b.y != earlier.runners.last().y || (way - 1) % (WAYS / 4) != 0) return way
        val quarter = (way - 1) / (WAYS / 4)
        val dx = intArrayOf(1, 0, -1, 0)[quarter]
        val dy = intArrayOf(0, 1, 0, -1)[quarter]
        if (world.canStand(b.x + dx * STRIDE, b.y + dy * STRIDE)) return way
        for (off in 1..AROUND) for (side in intArrayOf(1, 3)) {
            // To the right of right is down.
            val sx = if (side == 1) -dy else dy
            val sy = if (side == 1) dx else -dx
            fun free(ahead: Int, aside: Int) = world.canStand(b.x + dx * ahead + sx * aside, b.y + dy * ahead + sy * aside)
            if ((1..off).all { free(0, it * STRIDE) } && free(TILE / 2, off * STRIDE)) return if (!laid(b.x + dx * TILE + sx * off * STRIDE, b.y + dy * TILE + sy * off * STRIDE)) way else (quarter + side) % 4 * (WAYS / 4) + 1
        }
        return way
    }

    private fun laid(x: Int, y: Int) = world.hasBridge(x.floorDiv(TILE), y.floorDiv(TILE))

    fun windTo(tick: Int) {
        at = tick.coerceIn(0, frames.lastIndex)
    }

    /** Plays the rest at once and stops at the best moment for a picture: just after a ninth lantern, or at the end. */
    fun bestMoment(): Frame {
        while (!done) advance()
        return if (last.asleep) frames[(last.takenAt.max() + 12).coerceAtMost(frames.lastIndex)] else last
    }

    /** Whether being caught put out lanterns of a runner. */
    fun cost(who: Int) = last.runners[who].caughtAt.let { it > 0 && frames[it].takenBy.any { by -> by == who } }

    /** Where the owls caught whom. */
    fun catches() = last.runners.filter { it.caughtAt >= 0 }.map { b -> frames[b.caughtAt].runners[b.who] }

    /** Where each runner has been, a point every tenth of a second. */
    fun trails() = world.bodies.indices.map { i -> frames.filterIndexed { t, _ -> t % TRAIL_TICKS == 0 }.map { it.runners[i].x to it.runners[i].y } }

    companion object {
        const val TRAIL_TICKS = 6

        /** How far to look for a way around an edge: so many times so much. */
        private const val AROUND = 12
        private const val STRIDE = TILE / 8

        /** How long everybody cheers after the ninth lantern. */
        const val JOY_TICKS = 2 * TICKS_PER_SECOND
    }
}
