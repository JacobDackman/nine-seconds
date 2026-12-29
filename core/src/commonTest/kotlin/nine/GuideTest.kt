package nine

import kotlin.math.PI
import kotlin.math.atan2
import kotlin.math.hypot
import kotlin.math.roundToInt
import kotlin.random.Random
import kotlin.test.Test
import kotlin.test.assertTrue

class GuideTest {
    /** Somebody who follows the line, but not well: off to the side, late with the button, and now and then standing still. The way around the top is taken [low]. */
    private fun walk(map: Int, before: List<Track>, rnd: Random, slack: Double, low: Int = 0): Pair<Track, World> {
        val who = before.size
        val track = Track()
        val world = World(MAPS[map], before + track, World.promises(MAPS[map], before + Track()))
        val b = world.bodies[who]
        val laid = if (who == 0) emptyList() else World.play(MAPS[map], before).bridges.toList()
        val bridges = laid.size
        val guide = Guide.line(map, who, laid)
        var way = 0
        var age = 9
        var rest = 0
        var off = 0.0
        var nudge = 0
        while (!world.done) {
            age++
            var press = false
            val s = guide.stops.getOrNull(guide.next)
            val waits = s?.late == true && world.bridges.size < bridges && hypot((b.x - s.at.x).toDouble(), (b.y - s.at.y).toDouble()) < 0.5 * TILE
            if (!waits && guide.press(world, b, world.bridges.size >= bridges) && rest == 0 && nudge == 0) rest = 1 + rnd.nextInt((1 + 45 * slack).toInt())
            // Time slows down while an owl looks, so thinking costs less of it.
            if (b.seen > 0 && rest > 1) rest = maxOf(1, rest - 3)
            if (rest > 0) press = --rest == 0 && guide.press(world, b, world.bridges.size >= bridges)
            // It did nothing: a step on towards the stop turns them the right way.
            if (b.nopeAt == world.tick - 1) rest = 0.also { nudge = 6 }
            if (nudge > 0) nudge--
            if (guide.done || waits || rest > 0) way = 0
            else if (!press && age >= 4) {
                val to = guide.stops[guide.next].at.let { if (map == 0 && guide.next > 4 && guide.next < guide.stops.lastIndex) Spot(it.x, it.y + low) else it }
                if (rnd.nextInt(12) == 0) off = (rnd.nextDouble() - 0.5) * 1.2 * slack
                val a = atan2((to.y - b.y).toDouble(), (to.x - b.x).toDouble()) + off
                way = (a / (2 * PI) * WAYS).roundToInt().mod(WAYS) + 1
                age = 0
                if (rnd.nextDouble() < 0.01 * slack) rest = rnd.nextInt(30)
            }
            val move = guide.move(world, b, world.bridges.size >= bridges, way, press, press)
            track.add(move.way, move.button)
            world.step()
            guide.follow(world, b, world.bridges.size >= bridges)
        }
        return track to world
    }

    @Test
    fun `whoever follows the lines lights all nine`() {
        for (map in 0..1) for (slack in listOf(0.0, 0.5, 1.0)) {
            val lit = List(60) { seed ->
                val rnd = Random(seed)
                val tracks = mutableListOf<Track>()
                var end: World? = null
                repeat(5) { walk(map, tracks, rnd, slack).let { (t, w) -> tracks += t; end = w } }
                end!!.lightsTaken
            }
            println("GT $map $slack: ${lit.groupingBy { it }.eachCount()}")
            // Whoever fails gets another go in the game itself. Here nobody does.
            assertTrue(lit.count { it == LIGHTS } >= if (map == 0) 50 else 40, "$map $slack: $lit")
        }
    }

    @Test
    fun `the last runner may cut the corner`() {
        for (low in listOf(0, 6, 10, 13)) {
            val fine = (0 until 60).count { seed ->
                val rnd = Random(seed)
                val tracks = mutableListOf<Track>()
                repeat(4) { tracks += walk(0, tracks, rnd, 0.5).first }
                !walk(0, tracks, rnd, 0.7, low * TILE / 10).second.bodies.last().caught
            }
            println("low $low: $fine")
            assertTrue(fine >= 50, "$low: $fine")
        }
    }

    @Test
    fun `the places marked for a crew are all nine lanterns, each for one runner`() {
        for ((m, map) in MAPS.withIndex()) {
            val all = (0..4).flatMap { who -> Guide.places(m, who).stops.filter { it.kind == Stop.Kind.LIGHT }.also { assertTrue(it.size in 1..MATCHES, map.name) } }.map { it.at }
            assertTrue(all.size == LIGHTS && all.toSet() == map.lights.toSet(), map.name)
            for (who in 0..4) assertTrue(Guide.places(m, who).stops.count { it.kind == Stop.Kind.PRESS } <= Runner.entries[who].uses, map.name)
        }
    }
}
