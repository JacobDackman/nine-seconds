package nine

/**
 * A moment of a run worth a second look: [who] did something, on [tick], at ([x], [y]). [helped] are the runners that
 * it was for, [lantern] is the one it was about, or -1, and [lit] is how many the run lit. A rescue may be a [lullaby]:
 * the ninth lantern came just in time, and owls sleep once all nine are lit.
 */
class Moment(val kind: Kind, val who: Int, val helped: List<Int>, val tick: Int, val x: Int, val y: Int, val lit: Int, val lantern: Int = -1, val lullaby: Boolean = false) {
    enum class Kind {
        /** An owl would have caught them without [who]. */
        RESCUE,

        /** They couldn't have lit that lantern without the brick, the bridge or the fog of [who]. */
        HELP,

        /** The last lantern of the run. */
        LAST,
    }

    companion object {
        /** The best of each kind that a finished run has. Whoever lit nothing has none at all. */
        fun of(map: GameMap, tracks: List<Track>): List<Moment> {
            val end = World.play(map, tracks)
            return if (end.lightsTaken == 0) emptyList() else listOfNotNull(rescue(map, tracks, end), help(map, tracks, end), last(end))
        }

        private fun last(end: World): Moment {
            val i = end.takenAt.indexOf(end.lastLight)
            return at(Kind.LAST, end, i, end.takenBy[i], emptyList())
        }

        private fun at(kind: Kind, end: World, lantern: Int, who: Int, helped: List<Int>) =
            end.map.lights[lantern].let { Moment(kind, who, helped, end.takenAt[lantern], it.x, it.y, end.lightsTaken, lantern) }

        /** Whoever was caught until [Moment.who] had run, and never again. The latest such runner counts. */
        private fun rescue(map: GameMap, tracks: List<Track>, end: World): Moment? {
            val after = tracks.indices.map { if (it == tracks.lastIndex) end else World.play(map, tracks.take(it + 1)) }
            for (who in tracks.indices.drop(1).reversed()) {
                val saved = after[who - 1].bodies.filter { it.caught && !after[who].bodies[it.who].caught && !end.bodies[it.who].caught }
                val first = saved.minByOrNull { it.caughtAt } ?: continue
                val then = World(map, tracks).also { while (it.tick <= first.caughtAt) it.step() }.bodies[first.who]
                return Moment(Kind.RESCUE, who, saved.map { it.who }, first.caughtAt, then.x, then.y, end.lightsTaken, lullaby = end.lightsTaken == LIGHTS && end.lastLight <= first.caughtAt)
            }
            return null
        }

        /** Plays the run again with one runner's button dead, and looks which lanterns of the others stay dark. */
        private fun help(map: GameMap, tracks: List<Track>, end: World): Moment? {
            val promises = World.promises(map, tracks)
            return tracks.indices.mapNotNull { who ->
                val without = World(map, tracks.mapIndexed { i, t -> if (i == who) t.withoutButton() else t }, promises).also { while (!it.done) it.step() }
                val dark = map.lights.indices.filter { end.takenAt[it] >= 0 && end.takenBy[it] != who && without.takenAt[it] < 0 }
                if (dark.isEmpty()) null else dark.size to at(Kind.HELP, end, dark.maxBy { end.takenAt[it] }, who, dark.map { end.takenBy[it] }.distinct().sorted())
            }.maxByOrNull { it.first }?.second
        }
    }
}
