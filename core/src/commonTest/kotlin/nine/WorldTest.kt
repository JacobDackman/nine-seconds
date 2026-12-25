package nine

import kotlin.math.abs
import kotlin.math.cos
import kotlin.math.PI
import kotlin.math.sin
import kotlin.random.Random
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertTrue

private const val RIGHT = 1

/** A small roof for one rule at a time. The lights and the runners a test doesn't use sit in a side room. */
private fun roof(vararg rows: String, watch: GameMap.Watch = GameMap.Watch(sweep = 0)): GameMap {
    val used = rows.joinToString("").toSet()
    val lights = LIGHTS - rows.sumOf { r -> r.count { it == '*' } }
    val spare = "12345".filter { it !in used } + "*".repeat(lights)
    return GameMap("test", rows.toList() + "#".repeat(24) + "#${spare.padEnd(22, '.')}#" + "#".repeat(24), watch)
}

/** A track from pairs of a way and a time in ticks. The button is down for the first tick of a pair marked with [press]. */
private fun track(vararg legs: Leg) = Track().apply {
    for (l in legs) repeat(l.ticks) { add(l.way, l.press && it == 0) }
}

private class Leg(val way: Int, val ticks: Int, val press: Boolean = false)

private fun go(way: Int, ticks: Int) = Leg(way, ticks)
private fun press(way: Int = 0, ticks: Int = 1) = Leg(way, ticks, true)

private fun World.run(ticks: Int = TURN_TICKS) = apply { repeat(ticks) { step() } }

class WorldTest {
    @Test
    fun anglesAgreeWithTheRealOnes() {
        for (a in 0 until CIRCLE) {
            val real = a * 2 * PI / CIRCLE
            assertTrue(abs(sine(a) - sin(real) * TILE) < 3, "sine of $a")
            assertTrue(abs(cosine(a) - cos(real) * TILE) < 3, "cosine of $a")
            assertTrue(abs(turnBetween(a, angleOf((cos(real) * 9000).toInt(), (sin(real) * 9000).toInt()))) <= 1, "angle $a")
        }
    }

    @Test
    fun aRunnerTakesALightAndStopsAtAWall() {
        val map = roof("########", "#1..*..#", "########")
        val w = World(map, listOf(track(go(RIGHT, 200)))).run()
        assertEquals(1, w.lightsTaken)
        assertTrue(w.bodies[0].x in 7 * TILE - RADIUS - 8..7 * TILE - RADIUS, "stands against the wall, at ${w.bodies[0].x}")
    }

    @Test
    fun aRunnerHasTwoMatches() {
        val w = World(roof("############", "#1.*..*..*.#", "############"), listOf(track(go(RIGHT, 300)))).run()
        assertEquals(MATCHES, w.lightsTaken)
        assertEquals(0, w.bodies[0].matches)
    }

    @Test
    fun nobodyFallsOffTheRoof() {
        val w = World(roof("#######", "#1.   #", "#######"), listOf(track(go(RIGHT, 300)))).run()
        assertTrue(w.bodies[0].x <= 3 * TILE - RADIUS)
    }

    @Test
    fun aLaterRunnerOpensAGateForAnEarlierOne() {
        val map = roof("##########", "#1..A...*#", "##########", "#2.a.....#", "##########")
        val first = track(go(RIGHT, TURN_TICKS))
        assertEquals(0, World(map, listOf(first)).run().lightsTaken)
        val second = track(go(RIGHT, 27))
        val w = World(map, listOf(first, second)).run()
        assertEquals(1, w.lightsTaken, "the first runner goes through once the second stands on the plate")
    }

    @Test
    fun aGateShutsWhenThePlateIsLeftButNotOnARunner() {
        val map = roof("##########", "#1..A...*#", "##########", "#2.a.....#", "##########")
        // The first runner stops in the gate. The second crosses the plate and runs on.
        val w = World(map, listOf(track(go(RIGHT, 41)), track(go(RIGHT, 120)))).run(300)
        assertEquals(4, w.bodies[0].x / TILE)
        assertTrue(w.gateOpen[0])
        val through = World(map, listOf(track(go(RIGHT, 90)), track(go(RIGHT, 120)))).run(300)
        assertFalse(through.gateOpen[0])
    }

    @Test
    fun brickLeavesAWeightThatKeepsAGateOpen() {
        val map = roof("##########", "#1.a..A.*#", "##########")
        val held = World(map, listOf(track(go(RIGHT, 26), press(RIGHT, 100)))).run()
        assertEquals(1, held.lightsTaken)
        assertEquals(1, held.weights.size)
        assertEquals(Runner.BRICK.uses - 1, held.bodies[0].usesLeft)
        val none = World(map, listOf(track(press(), go(RIGHT, 100)))).run()
        assertEquals(Runner.BRICK.uses, none.bodies[0].usesLeft, "a press with no plate near costs nothing")
    }

    @Test
    fun spanBridgesAGapForEverybody() {
        val map = roof("##########", "#2.   ..*#", "#1.   ...#", "##########")
        val brick = track(go(RIGHT, 400))
        val span = track(go(RIGHT, 40), press(RIGHT, 200))
        val w = World(map, listOf(brick, span)).run()
        assertEquals(3, w.bridges.size)
        assertEquals(1, w.lightsTaken)
        assertTrue(w.bodies[0].x < 3 * TILE, "the gap in the other row stays open")
        val wide = roof("##########", "#2.    .*#", "##########")
        assertEquals(0, World(wide, listOf(Track(), span)).run().bridges.size, "four tiles are too wide")
    }

    @Test
    fun boltLeapsAGapButNotAWall() {
        val over = roof("##########", "#3.  ...*#", "##########")
        val bolt = track(go(RIGHT, 30), press(RIGHT, 200))
        assertEquals(1, World(over, listOf(Track(), Track(), bolt)).run().lightsTaken)
        val into = roof("##########", "#3.#....*#", "##########")
        assertEquals(0, World(into, listOf(Track(), Track(), bolt)).run().lightsTaken)
    }

    @Test
    fun aLookoutCatchesAndFogOrADecoySavesAnEarlierRunner() {
        val map = roof("#########", "#1......#", "#...4...#", "#...5...#", "#.......#", "#...^...#", "#########")
        val across = track(go(RIGHT, 100))
        val alone = World(map, listOf(across)).run()
        assertTrue(alone.bodies[0].caught)
        val empty = List(2) { Track() }
        val fog = World(map, listOf(across) + empty + track(press())).run(200)
        assertFalse(fog.bodies[0].caught, "fog hides the first runner")
        val lure = roof("#########", "#1......#", "#.......#", "#.......#", "#.......#", "#...^.5.#", "#########")
        assertTrue(World(lure, listOf(across)).run().bodies[0].caught)
        val lured = World(lure, listOf(across) + List(3) { Track() } + track(press())).run()
        assertFalse(lured.bodies[0].caught, "a decoy turns the lookout away")
        assertTrue(lured.bodies[4].caught && lured.bodies[4].lured, "and onto whoever stands beside it")
        assertFalse(alone.bodies[0].lured)
    }

    @Test
    fun aCaughtRunnerRunsOnAsAShadow() {
        val map = roof("#########", "#1.....*#", "#.......#", "#.......#", "#.......#", "#...^...#", "#########")
        val w = World(map, listOf(track(go(RIGHT, 120)))).run()
        assertTrue(w.bodies[0].caught)
        assertEquals(0, w.lightsTaken)
        assertEquals(1, w.missed.count { it })
    }

    @Test
    fun theSameTracksAlwaysGiveTheSameRun() {
        val random = Random(9)
        for (map in MAPS) repeat(20) {
            val tracks = Runner.entries.map { randomTrack(random) }
            val a = World(map, tracks)
            val b = World(map, tracks)
            while (!a.done) {
                a.step()
                b.step()
                for (i in a.bodies.indices) {
                    assertEquals(a.bodies[i].x to a.bodies[i].y, b.bodies[i].x to b.bodies[i].y)
                    assertTrue(a.bodies[i].leap > 0 || a.canStand(a.bodies[i].x, a.bodies[i].y), "runner $i stands on something")
                }
            }
            assertEquals(a.takenAt.toList(), b.takenAt.toList())
        }
    }

    @Test
    fun runnersLeaveEachOthersLanternsAlone() {
        // The first runner waits before lighting the lantern in the middle. The second passes it long before that.
        val map = roof("###########", "#1........#", "#...*....*#", "#2........#", "###########")
        val slow = track(go(0, 200), go(RIGHT, 60))
        val fast = track(go(RIGHT, 110))
        val w = World(map, listOf(slow, fast)).run(100)
        assertEquals(MATCHES, w.bodies[1].matches, "passing it costs no match")
        assertEquals(0, w.bodies[1].left)
        w.run()
        assertEquals(listOf(0, 1), w.takenBy.take(2))
        // Without the first runner's word it is free for all.
        assertEquals(1, World(map, listOf(track(go(0, 1)), fast)).run().takenBy[0])
    }

    @Test
    fun aLiveTurnAndItsReplayMatch() {
        val random = Random(5)
        val map = MAPS[0]
        val done = mutableListOf<Track>()
        for (r in Runner.entries) {
            val plan = randomTrack(random)
            val recorded = Track()
            val live = World(map, done + recorded)
            while (!live.done) {
                val t = live.tick
                recorded.add(plan.way(t), plan.button(t))
                live.step()
            }
            done += recorded
            val replay = World.play(map, done)
            assertEquals(live.takenAt.toList(), replay.takenAt.toList(), "after ${r.label}")
            assertEquals(live.bodies.last().x, replay.bodies.last().x)
        }
    }
}

internal fun randomTrack(random: Random) = Track().apply {
    while (length < TURN_TICKS) {
        val way = random.nextInt(WAYS + 1)
        val press = random.nextInt(4) == 0
        repeat(random.nextInt(5, 60)) { add(way, press) }
    }
}
