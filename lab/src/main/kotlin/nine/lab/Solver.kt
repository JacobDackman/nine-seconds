package nine.lab

import nine.Body
import nine.GameMap
import nine.LIGHTS
import nine.REACH
import nine.Runner
import nine.Spot
import nine.TILE
import nine.TURN_TICKS
import nine.Track
import nine.WAYS
import nine.World
import kotlin.math.hypot
import kotlin.random.Random

/** One thing for a runner to do: get to a place, maybe wait there, maybe press. */
data class Job(val to: Spot, val press: Boolean = false, val face: Int = 0, val notBefore: Int = 0, val reach: Int = REACH - 40)

/** What every runner does, in order. */
typealias Plan = List<List<Job>>

class Outcome(val plan: Plan, val tracks: List<Track>, val world: World) {
    val lights = world.lightsTaken
    val missed = (0 until LIGHTS).count { world.takenAt[it] < 0 && world.missed[it] }
    private val caught = world.bodies.count { it.caught }
    val value = lights * 10_000 - caught * 1_000 + missed * 3_000 - (if (lights == LIGHTS) world.lastLight * 10 else world.takenAt.sumOf { if (it < 0) 0 else it } / 9)
}

/**
 * Looks for a way to take all nine lights on a map. It thinks in errands (this light, that plate, fog here)
 * and leaves the footwork to [Ways], then keeps what plays out best and changes it a little at a time.
 * Runners in [idle] never use their power, which shows whether a map needs it.
 */
class Solver(private val map: GameMap, seed: Int = 1, private val idle: Set<Runner> = emptySet()) {
    private val random = Random(seed)
    private val gaps = gapsOf(map)
    private val ways = HashMap<Pair<Set<Spot>, Boolean>, Ways>()
    private val plates = buildList { for (r in 0 until map.height) for (c in 0 until map.width) if (map.plateAt(c, r) >= 0) add(Spot.of(c, r)) }
    private val floors = buildList {
        for (r in 0 until map.height) for (c in 0 until map.width) if (!map.isWall(c, r) && !map.isSky(c, r)) add(Spot.of(c, r))
    }
    var played = 0
        private set

    /**
     * Plays a plan. All five are steered at once, on the guess that each lantern goes to the first runner who has it
     * in mind. What that makes of all nine is then played again by the rules, one runner after the other.
     */
    fun play(plan: Plan): Outcome {
        played++
        val tracks = Runner.entries.map { Track() }
        val world = World(map, tracks, guess(plan))
        val at = IntArray(tracks.size)
        val bridges = plan[Runner.SPAN.ordinal].filter { it.press }.flatMap { gaps[Gap(it.to, it.face)].orEmpty() }.toSet()
        val walk = waysFor(bridges, false)
        val fly = waysFor(bridges, true)
        while (!world.done) {
            for (b in world.bodies) steer(world, b, plan[b.who], at, if (b.who == Runner.BOLT.ordinal && Runner.BOLT !in idle) fly else walk, tracks[b.who])
            world.step()
        }
        return Outcome(plan, tracks, world).let { if (it.lights == LIGHTS) byTheRules(it) else it }
    }

    private fun byTheRules(o: Outcome) = Outcome(o.plan, o.tracks, World.play(map, o.tracks))

    private fun guess(plan: Plan): List<IntArray> {
        val promised = IntArray(LIGHTS) { -1 }
        return plan.mapIndexed { who, jobs ->
            promised.copyOf().also { for (j in jobs) map.lights.indexOf(j.to).let { if (it >= 0 && promised[it] < 0) promised[it] = who } }
        }
    }

    /** Plays one runner by [jobs] with a person's slowness while the runners before follow their tracks. */
    private fun playTurn(before: List<Track>, promises: List<IntArray>, jobs: List<Job>, bridges: Set<Spot>): Pair<Track, World> {
        val track = Track()
        val who = before.size
        val world = World(map, before + track, promises)
        val at = IntArray(who + 1)
        val ways = waysFor(bridges, who == Runner.BOLT.ordinal)
        var pause = random.nextInt(4, 16)
        var doing = 0
        while (!world.done) {
            if (at[who] != doing) {
                doing = at[who]
                pause = random.nextInt(4, 16)
            }
            if (pause-- > 0) track.add(0, false) else steer(world, world.bodies[who], jobs, at, ways, track)
            world.step()
        }
        played++
        return track to world
    }

    /**
     * Plays all five turns the way a person would: for each runner it imagines [ideas] things to do and does
     * the best, without a thought for the runners still to come.
     */
    fun person(ideas: Int): World {
        val tracks = mutableListOf<Track>()
        lateinit var world: World
        for (r in Runner.entries) {
            val open = if (tracks.isEmpty()) emptySet() else World.play(map, tracks).bridges.toSet()
            val promises = World.promises(map, tracks + Track())
            val best = List(ideas) {
                val jobs = List(random.nextInt(1, 5)) { randomJob(r.ordinal) }
                val laid = if (r == Runner.SPAN) jobs.filter { it.press }.flatMap { gaps[Gap(it.to, it.face)].orEmpty() } else emptyList()
                playTurn(tracks, promises, jobs, open + laid)
            }.maxBy { (_, w) -> value(w) }
            tracks += best.first
            world = best.second
        }
        return world
    }

    private fun value(w: World) = w.lightsTaken * 10 + (0 until LIGHTS).count { w.takenAt[it] < 0 && w.missed[it] } * 4

    private fun steer(world: World, b: Body, jobs: List<Job>, at: IntArray, ways: Ways, track: Track) {
        val job = jobs.getOrNull(at[b.who]) ?: return track.add(0, false)
        val light = map.lights.indexOf(job.to)
        if (light >= 0 && world.takenAt[light] >= 0) {
            at[b.who]++
            return steer(world, b, jobs, at, ways, track)
        }
        if (hypot((b.x - job.to.x).toDouble(), (b.y - job.to.y).toDouble()) <= job.reach) {
            if (world.tick < job.notBefore) return track.add(0, false)
            at[b.who]++
            return track.add(if (job.press) job.face else 0, job.press)
        }
        // Far from the goal a new look every few ticks is enough.
        val far = hypot((b.x - job.to.x).toDouble(), (b.y - job.to.y).toDouble()) > TILE
        if (far && world.tick % LOOK_TICKS != 0 && track.way(world.tick - 1) > 0) return track.add(track.way(world.tick - 1), false)
        val s = ways.steer(b.x, b.y, job.to, b.usesLeft > 0 && b.leap == 0)
        track.add(s.way, s.leap)
    }

    private fun waysFor(bridges: Set<Spot>, leaps: Boolean) = ways.getOrPut(bridges to leaps) { Ways(map, bridges, leaps) }

    private fun randomJob(who: Int): Job = when {
        random.nextInt(3) > 0 || Runner.entries[who] in idle && plates.isEmpty() -> Job(map.lights.random(random))
        Runner.entries[who] in idle -> Job(plates.random(random), notBefore = random.nextInt(0, TURN_TICKS), reach = 300)
        who == Runner.BRICK.ordinal && plates.isNotEmpty() -> Job(plates.random(random), press = true, reach = TILE - 100)
        who == Runner.SPAN.ordinal && gaps.isNotEmpty() -> gaps.keys.random(random).let { Job(it.from, press = true, face = it.face, reach = 200) }
        who == Runner.MIST.ordinal || who == Runner.JIG.ordinal ->
            Job(floors.random(random), press = true, notBefore = random.nextInt(0, TURN_TICKS), reach = 300)
        plates.isNotEmpty() -> Job(plates.random(random), notBefore = random.nextInt(0, TURN_TICKS), reach = 300)
        else -> Job(map.lights.random(random))
    }

    private fun change(plan: Plan): Plan {
        val next = plan.map { it.toMutableList() }.toMutableList()
        repeat(1 + random.nextInt(3)) {
            val who = random.nextInt(next.size)
            val jobs = next[who]
            when (random.nextInt(7)) {
                0, 1 -> jobs.add(random.nextInt(jobs.size + 1), randomJob(who))
                2 -> if (jobs.isNotEmpty()) jobs.removeAt(random.nextInt(jobs.size))
                3 -> if (jobs.isNotEmpty()) jobs[random.nextInt(jobs.size)] = randomJob(who)
                4 -> if (jobs.size > 1) jobs.add(random.nextInt(jobs.size), jobs.removeAt(random.nextInt(jobs.size)))
                5 -> {
                    // Hand a light to somebody else.
                    val i = jobs.indices.filter { !jobs[it].press }.randomOrNull(random) ?: return@repeat
                    val light = jobs.removeAt(i)
                    val other = next.random(random)
                    other.add(random.nextInt(other.size + 1), light)
                }
                else -> if (jobs.isNotEmpty()) {
                    val i = random.nextInt(jobs.size)
                    val j = jobs[i]
                    val later = if (random.nextInt(4) == 0) 0 else (j.notBefore + random.nextInt(-60, 61)).coerceIn(0, TURN_TICKS)
                    val near = floors.filter { hypot((it.x - j.to.x).toDouble(), (it.y - j.to.y).toDouble()) < 2.5 * TILE }
                    val moves = j.press && who >= Runner.MIST.ordinal && random.nextBoolean()
                    jobs[i] = if (moves) j.copy(to = near.random(random)) else j.copy(notBefore = later)
                }
            }
        }
        return next.map { it.take(MOST_JOBS) }
    }

    /**
     * Searches for [millis], from [starts] beginnings at once, and stops early at nine lights if [first].
     * Every other beginning is the plan [from], without what idle runners can't do.
     */
    fun solve(millis: Long, first: Boolean = false, starts: Int = 6, from: Plan? = null): Outcome {
        val known = from?.mapIndexed { who, jobs -> jobs.filter { !it.press || Runner.entries[who] !in idle } }
        val until = System.currentTimeMillis() + millis
        val best = MutableList(starts) { i -> play(known?.takeIf { i % 2 == 0 } ?: Runner.entries.map { r -> List(2) { randomJob(r.ordinal) } }) }
        while (System.currentTimeMillis() < until) {
            val heat = (until - System.currentTimeMillis()).toDouble() / millis
            for (i in best.indices) {
                val o = play(change(best[i].plan))
                if (o.value >= best[i].value - heat * 1500 * random.nextDouble().let { it * it * it }) best[i] = o
                if (first && o.lights == LIGHTS) return o
            }
            if (random.nextInt(200) == 0) best[best.indices.minBy { best[it].value }] = best.maxBy { it.value }
        }
        return best.map(::byTheRules).maxBy { it.value }
    }

    /** Drops every job a plan does as well without. */
    fun trim(outcome: Outcome): Outcome {
        var best = outcome
        var i = 0
        while (i < best.plan.sumOf { it.size }) {
            var n = 0
            val shorter = play(best.plan.map { jobs -> jobs.filter { n++ != i } })
            if (shorter.value >= best.value) best = shorter else i++
        }
        return byTheRules(best)
    }

    private companion object {
        const val MOST_JOBS = 6
        const val LOOK_TICKS = 4
    }
}

/** A place to stand and a way to face that lets Span cross a gap. */
data class Gap(val from: Spot, val face: Int)

private fun gapsOf(map: GameMap): Map<Gap, List<Spot>> = buildMap {
    for (r in 0 until map.height) for (c in 0 until map.width) {
        if (map.isWall(c, r) || map.isSky(c, r)) continue
        for ((q, d) in listOf(1 to 0, 0 to 1, -1 to 0, 0 to -1).withIndex()) {
            val sky = generateSequence(1) { it + 1 }.map { Spot.of(c + d.first * it, r + d.second * it) }.take(World.BRIDGE_TILES + 1)
                .takeWhile { map.isSky(it.col, it.row) }.toList()
            if (sky.size !in 1..World.BRIDGE_TILES) continue
            val end = Spot.of(c + d.first * (sky.size + 1), r + d.second * (sky.size + 1))
            if (map.isWall(end.col, end.row) || map.isSky(end.col, end.row)) continue
            put(Gap(Spot.of(c, r), 1 + q * WAYS / 4), sky)
        }
    }
}
