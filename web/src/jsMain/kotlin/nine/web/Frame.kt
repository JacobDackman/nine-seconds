package nine.web

import nine.Body
import nine.World

/** This many ticks after the moment they were caught last time, a runner counts as saved. */
const val SAVED_AFTER = 12

/** Everything the picture needs from one tick, so that a run can be shown forwards and backwards. */
class Frame(world: World) {
    class Runner(b: Body) {
        val who = b.who
        val x = b.x
        val y = b.y
        val facing = b.facing
        val moving = b.moving
        val leap = b.leap
        val seen = b.seen
        val caughtAt = b.caughtAt
        val lured = b.lured
        val usesLeft = b.usesLeft
        val matches = b.matches
        val nopeAt = b.nopeAt
        val left = b.left
        val leftAt = b.leftAt
    }

    class Puff(val x: Int, val y: Int, val age: Int, val left: Int)

    val map = world.map
    val tick = world.tick
    val runners = world.bodies.map { Runner(it) }
    val takenAt = world.takenAt.copyOf()
    val takenBy = world.takenBy.copyOf()
    val asleep = world.asleep
    val missed = world.missed.copyOf()
    val gates = world.gateOpen.copyOf()
    val heads = world.heads.copyOf()
    val fogs = world.fogs.map { Puff(it.x, it.y, world.tick - it.since, it.until - world.tick) }
    val decoys = world.decoys.map { Puff(it.x, it.y, world.tick - it.since, it.until - world.tick) }
    val weights = world.weights.toList()
    val bridges = world.bridges.toList()

    /** For each lookout, the edge of what it sees, as corners in tiles. */
    val views = world.map.lookouts.indices.map { world.view(it) }
    val events = world.events.toList()

    /** For a runner whom the owls caught in the run [before] this one, but not now: the ticks since then. Otherwise -1. */
    fun safe(b: Runner, before: Frame): Int {
        val then = before.runners.getOrNull(b.who)?.caughtAt ?: -1
        return if (then < 0 || b.caughtAt >= 0 || tick <= then) -1 else tick - then
    }

    /** What the last runner's button would do now. */
    val aim = world.aim(world.bodies.last())
}
