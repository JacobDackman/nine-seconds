package nine

import kotlin.random.Random
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertTrue

class MomentTest {
    private val runs = PROOFS.map { Replay.decode(it)!! }

    @Test
    fun aRunWithoutALanternHasNone() = assertEquals(emptyList(), Moment.of(MAPS[0], List(5) { Track() }))

    @Test
    fun allNineEndWithTheNinth() {
        for (run in runs) {
            val last = Moment.of(MAPS[run.map], run.tracks).last()
            val end = World.play(MAPS[run.map], run.tracks)
            assertEquals(Moment.Kind.LAST, last.kind)
            assertEquals(end.lastLight, last.tick)
            assertEquals(end.takenBy[last.lantern], last.who)
        }
    }

    /** Whoever a moment says was helped is worse off as soon as the helper's button is dead. */
    @Test
    fun nobodyIsPraisedForNothing() {
        val random = Random(5)
        var helped = 0
        var saved = 0
        repeat(120) { n ->
            val run = runs[n % runs.size]
            // A run that people might play: some of the turns are cut short.
            val tracks = run.tracks.map { t -> if (random.nextInt(3) > 0) t else Track().also { for (i in 0 until random.nextInt(TURN_TICKS)) it.add(t.way(i), t.button(i)) } }
            val end = World.play(MAPS[run.map], tracks)
            for (m in Moment.of(MAPS[run.map], tracks)) when (m.kind) {
                Moment.Kind.HELP -> {
                    helped++
                    assertTrue(m.who !in m.helped && end.takenBy[m.lantern] in m.helped)
                }
                Moment.Kind.RESCUE -> {
                    saved++
                    val without = World.play(MAPS[run.map], tracks.take(m.who))
                    for (who in m.helped) assertTrue(without.bodies[who].caught && !end.bodies[who].caught)
                }
                Moment.Kind.LAST -> assertEquals(end.lastLight, m.tick)
            }
        }
        assertTrue(helped > 40 && saved > 5, "$helped helped and $saved saved")
    }
}
