package nine.web

import nine.GameMap
import nine.Track
import nine.World

/** A run being played or watched, with every frame kept so it can be wound back. */
class Reel(val map: GameMap, val tracks: List<Track>) {
    private val world = World(map, tracks)
    private val frames = mutableListOf(Frame(world))
    private var at = 0
    val frame get() = frames[at]
    val done get() = world.done
    val last get() = frames.last()

    /** Plays one more tick. */
    fun advance() {
        world.step()
        frames += Frame(world)
        at = frames.lastIndex
    }

    fun windTo(tick: Int) {
        at = tick.coerceIn(0, frames.lastIndex)
    }

    /** Where each runner has been, a point every tenth of a second. */
    fun trails() = world.bodies.indices.map { i -> frames.filterIndexed { t, _ -> t % 6 == 0 }.map { it.runners[i].x to it.runners[i].y } }
}
