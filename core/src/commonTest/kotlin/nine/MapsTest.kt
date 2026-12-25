package nine

import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertNotNull
import kotlin.test.assertTrue

class MapsTest {
    @Test
    fun everyRooftopCanBeWon() {
        assertEquals(MAPS.size, PROOFS.size)
        for ((i, code) in PROOFS.withIndex()) {
            val proof = assertNotNull(Replay.decode(code))
            assertEquals(i, proof.map)
            assertEquals(LIGHTS, World.play(MAPS[i], proof.tracks).lightsTaken, MAPS[i].name)
        }
    }

    @Test
    fun theWinningRunOfTheLastRooftopUsesAllFivePowers() {
        // The winning run falls apart as soon as any one of the five leaves their button alone.
        val proof = assertNotNull(Replay.decode(PROOFS.last()))
        for (r in Runner.entries) {
            val without = proof.tracks.mapIndexed { i, t ->
                if (i != r.ordinal) t else Track().apply { for (tick in 0 until TURN_TICKS) add(t.way(tick), false) }
            }
            assertTrue(World.play(MAPS.last(), without).lightsTaken < LIGHTS, r.label)
        }
    }

    @Test
    fun nothingHidesBehindAHedge() {
        // Lanterns are tall enough to show over one. Runners and plates aren't.
        for (map in MAPS) for (r in 0 until map.height) for (c in 0 until map.width) {
            if (map.tile(c, r) in "12345abcd") assertFalse(map.isWall(c, r + 1), "${map.name} at $c, $r")
        }
    }

    @Test
    fun nobodyIsSeenBeforeTheyMove() {
        // Everybody may think as long as they like, so no turn may start in a lookout's eye.
        for (map in MAPS) {
            val w = World(map, Runner.entries.map { Track() })
            repeat(CATCH_TICKS) { w.step() }
            for (b in w.bodies) assertFalse(b.caught, "${map.name}: ${Runner.entries[b.who].label}")
        }
    }
}
