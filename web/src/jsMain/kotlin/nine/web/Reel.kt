package nine.web

import nine.GameMap
import nine.TICKS_PER_SECOND
import nine.Track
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

        /** How long everybody cheers after the ninth lantern. */
        const val JOY_TICKS = 2 * TICKS_PER_SECOND
    }
}
