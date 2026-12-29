package nine

import kotlin.math.PI
import kotlin.math.abs
import kotlin.math.atan2
import kotlin.math.hypot
import kotlin.math.roundToInt

/** A place to go to: a lantern to light, a spot to press the button on, or just a corner to go around. If [late], not before everything the others build is there. */
class Stop(val at: Spot, val kind: Kind, val late: Boolean = false) {
    enum class Kind { TURN, LIGHT, PRESS }
}

/**
 * What a runner of a new crew is shown to do. On the first two rooftops it is a line to follow, corner by corner: each of
 * the five uses what the ones before have done, and together the lines light all nine. The first shows the game and the second
 * shows the owls. After that only the places are marked, and the way there is up to whoever plays. Nobody has to do any of it.
 */
class Guide private constructor(private val map: GameMap, val stops: List<Stop>, val line: Boolean) {
    private val did = BooleanArray(stops.size)

    /** Ticks left on the way to the spot after a press. */
    private var steps = 0
    val stepping get() = steps > 0

    /** The stop to go to now, or the number of stops when all are done. */
    val next get() = did.indexOf(false).let { if (it < 0) stops.size else it }
    val done get() = next == stops.size
    val lanterns get() = stops.count { it.kind == Stop.Kind.LIGHT }

    /** The button is still wanted somewhere. */
    val wanted get() = stops.indices.any { !did[it] && stops[it].kind == Stop.Kind.PRESS }

    /** Not reached yet. */
    fun open(i: Int) = !did[i]

    /** On a line, what comes next: corners may be cut. */
    private fun ahead(i: Int) = !line || (i >= next && (next until i).all { did[it] || stops[it].kind == Stop.Kind.TURN })

    /** Where the button is wanted now, if [b] is there and it would do something. Until the others have [built] everything, some spots are for waiting. */
    fun press(world: World, b: Body, built: Boolean) = near(b).let { it >= 0 && (built || !stops[it].late) } && (line || toward(world, b) > 0 || world.aim(b).isNotEmpty())

    private fun near(b: Body) = stops.indices.indexOfFirst { !did[it] && ahead(it) && stops[it].kind == Stop.Kind.PRESS && far(b, stops[it]) < (if (line || b.who == Runner.BOLT.ordinal) WIDE else if (b.who == Runner.JIG.ordinal) CLOSE else NEAR) }

    /** What comes of a turn's way and button, and whether the button was pressed for [nothing]. */
    class Move(val way: Int, val button: Boolean, val nothing: Boolean = false)

    /**
     * On a line nobody wastes what the others need. Whoever [pressed] near the spot first takes the last step to it, and
     * whoever is far from it keeps what they have.
     */
    fun move(world: World, b: Body, built: Boolean, way: Int, button: Boolean, pressed: Boolean): Move {
        if (!line) return Move(if (pressed) toward(world, b).let { if (it > 0) it else way } else way, button)
        if (!wanted || b.usesLeft == 0 || b.leap > 0) return Move(way, button)
        val i = near(b)
        if (i < 0 || (stops[i].late && !built)) {
            steps = 0
            return if (b.who == Runner.BOLT.ordinal) Move(way, button) else Move(way, false, pressed)
        }
        if (pressed && steps == 0) steps = STEPS
        if (steps == 0) return Move(way, false)
        steps--
        val leap = toward(world, b)
        val there = if (b.who == Runner.BOLT.ordinal) leap > 0 else far(b, stops[i]) < THERE
        if (there || steps == 0) return Move(leap, true).also { steps = 0 }
        val to = stops[i].at
        return Move((atan2((to.y - b.y).toDouble(), (to.x - b.x).toDouble()) * WAYS / (2 * PI)).roundToInt().mod(WAYS) + 1, false)
    }

    /** The way to face for a leap from here to the stop after this one, or 0: nobody who stands on the spot should leap past it. */
    fun toward(world: World, b: Body): Int {
        val i = near(b).takeIf { it >= 0 && b.who == Runner.BOLT.ordinal } ?: return 0
        val to = stops.getOrNull(i + 1)?.at ?: return 0
        val way = (atan2((to.y - b.y).toDouble(), (to.x - b.x).toDouble()) * WAYS / (2 * PI)).roundToInt()
        val faced = b.facing
        // Straight at it, or a little to one side if there is no room to land.
        val best = intArrayOf(0, 1, -1, 2, -2).map { (way + it).mod(WAYS) }.firstOrNull { w ->
            b.facing = w * CIRCLE / WAYS
            world.aim(b).any { hypot((to.x - it.x).toDouble(), (to.y - it.y).toDouble()) < if (line) LANDED else far(b, stops[i + 1]).toInt() }
        }
        b.facing = faced
        return if (best == null) 0 else best + 1
    }

    /** Looks how far [b] has come after the last tick of [world]. On a line, whoever is at one stop has no need of the corners before it. Before everything is [built], a corner to wait at is not passed. */
    fun follow(world: World, b: Body, built: Boolean) {
        val used = world.events.any { it.who == b.who && it.kind in DEEDS }
        val i = stops.indices.lastOrNull { i ->
            !did[i] && when (stops[i].kind) {
                Stop.Kind.LIGHT -> world.takenBy[map.lights.indexOf(stops[i].at)].let { if (line) it >= 0 || b.matches == 0 else it == b.who }
                Stop.Kind.PRESS -> used && far(b, stops[i]) < 2 * NEAR && !short(b, i)
                Stop.Kind.TURN -> ahead(i) && far(b, stops[i]) < NEAR && (built || !stops[i].late)
            }
        } ?: return
        did[i] = true
        if (!line) return
        // The others rely on the brick and the bridge, and whoever still has a lantern to light in an owl's sight needs the fog. The rest was only for getting here.
        val needed = b.who <= Runner.SPAN.ordinal || (b.who > Runner.BOLT.ordinal && (i + 1 until stops.size).any { stops[it].kind == Stop.Kind.LIGHT })
        for (k in 0 until i) if (stops[k].kind == Stop.Kind.TURN || (stops[k].kind == Stop.Kind.PRESS && !needed)) did[k] = true
    }

    /** On a line, a leap that fell short has to be tried again. */
    private fun short(b: Body, i: Int) = line && b.who == Runner.BOLT.ordinal && stops[i + 1].at.let { hypot((it.x - b.leapX).toDouble(), (it.y - b.leapY).toDouble()) } >= LANDED

    private fun far(b: Body, s: Stop) = hypot((b.x - s.at.x).toDouble(), (b.y - s.at.y).toDouble())

    companion object {
        private const val NEAR = 0.8 * TILE

        /** A dummy has to stand just there for the owl to look away from the way around, while a leap may start from anywhere about. */
        private const val CLOSE = 0.5 * TILE
        private const val WIDE = 1.2 * TILE

        /** A leap has gone where it should. */
        private const val LANDED = 2 * TILE

        /** On the spot, and how many ticks somebody looks for it. */
        private const val THERE = 0.25 * TILE
        private const val STEPS = TICKS_PER_SECOND / 2
        private val DEEDS = setOf(Event.Kind.WEIGHT, Event.Kind.BRIDGE, Event.Kind.LEAP, Event.Kind.FOG, Event.Kind.DECOY)

        /** The rooftop that shows what the game is. */
        const val FIRST = 0

        /** For each runner, in tenths of a tile. `*` is a lantern, `!` a press, `~` one that has to wait for the others, and `?` a corner to wait at. */
        private val LINES = listOf(
            // First Light
            listOf(
                "35,35! 55,45* 65,25*",
                "35,65* 73,95! 65,105*",
                "45,28 69,25! 108,25 135,15* 185,15*",
                "45,95* 73,95 104,95 121,84! 125,75*",
                "73,95 104,95 136,106! 118,80 130,65 165,65 175,75*",
            ),
            // The Catwalk: the bridge goes where no owl looks, and the fog goes down before the owl can see.
            listOf(
                "35,5* 35,35* 10,83!",
                "35,75* 53,45! 85,45 105,35*",
                "35,95* 42,45? 85,45 116,24! 135,5*",
                "42,45? 85,45 118,55! 138,55! 145,55* 165,55* 110,55",
                "42,106~ 42,45 82,45 85,85*",
            ),
        )

        /** The same for every rooftop, from the runs in Proofs.kt by `lab hints`, but for The Catwalk, where that one is too bold for a second rooftop. */
        private val PLACES = listOf(
            // First Light
            listOf("65,25* 41,29! 35,65*", "55,45* 185,15*", "75,65! 125,75* 175,75*", "135,15*", "45,95* 65,105*"),
            // The Catwalk
            listOf("35,5* 35,35* 10,83!", "35,75* 53,55! 105,35*", "35,95* 115,25! 135,5*", "134,55! 145,55* 152,55! 165,55*", "53,106~ 85,85*"),
            // Laundry Day
            listOf("38,29! 45,15* 175,105*", "54,74! 55,56! 95,45* 145,15*", "35,95* 56,84! 95,85*", "35,65* 155,55*", "115,15*"),
            // Owl Street
            listOf("43,45! 155,55* 185,55*", "73,64! 185,95*", "92,64! 115,15* 185,15*", "65,85* 35,15*", "35,95* 133,92! 115,95*"),
            // The Keep
            listOf("45,55* 38,43! 35,56! 145,105*", "35,15* 145,5*", "50,64! 80,76! 135,75* 175,75*", "135,25* 175,25*", "35,95* 172,94!"),
            // Stepping Stones
            listOf("35,55* 49,68! 35,15*", "54,83! 114,103! 185,105*", "54,55! 66,25! 85,5* 95,5! 125,35*", "165,85* 175,15*", "35,95* 105,95* 163,67!"),
            // Two Bells
            listOf("48,10! 10,98! 125,35* 135,15*", "175,35* 165,75*", "55,44! 85,34! 185,15*", "155,105* 185,95*", "135,95* 115,75*"),
            // Long Way Round
            listOf("35,15* 35,35*", "43,15! 85,15* 175,15* 106,34!", "45,95* 95,95! 155,95* 125,95!", "115,35* 185,65*", "125,65*"),
            // Cloud Nine
            listOf("35,15* 32,37! 35,75*", "43,15! 133,74! 155,105* 175,105*", "76,15! 95,35* 95,64! 134,74! 155,55*", "135,5* 142,4! 165,5*", "122,74! 95,105*"),
        )

        /** Whether [map] has lines. */
        fun leads(map: Int) = map in LINES.indices

        /** The line leads over the [bridges] where they really are, not where they should have been. */
        fun line(map: Int, who: Int, bridges: List<Spot> = emptyList()) = of(MAPS[map], LINES[map][who], true).let { g ->
            val stops = g.stops.toMutableList()
            for (i in 0 until stops.lastIndex) {
                val a = stops[i].at
                val b = stops[i + 1].at
                if (a.y != b.y || stops[i].kind != Stop.Kind.TURN || stops[i + 1].kind != Stop.Kind.TURN) continue
                val laid = bridges.filter { it.x in minOf(a.x, b.x)..maxOf(a.x, b.x) && MAPS[map].isSky(it.col, it.row) }
                if (laid.isEmpty() || laid.any { it.row == a.row }) continue
                val y = laid.minBy { abs(it.y - a.y) }.y
                for (k in i..i + 1) stops[k] = Stop(Spot(stops[k].at.x, y), Stop.Kind.TURN, stops[k].late)
            }
            Guide(g.map, stops, true)
        }
        fun places(map: Int, who: Int) = of(MAPS[map], PLACES[map][who], false)

        private fun of(map: GameMap, text: String, line: Boolean) = Guide(map, text.split(' ').map { s ->
            val (x, y) = s.trimEnd('*', '!', '~', '?').split(',').map { it.toInt() * TILE / 10 }
            when (s.last()) {
                '*' -> Stop(Spot.of(x / TILE, y / TILE), Stop.Kind.LIGHT)
                '!', '~' -> Stop(Spot(x, y), Stop.Kind.PRESS, late = s.last() == '~')
                else -> Stop(Spot(x, y), Stop.Kind.TURN, late = s.last() == '?')
            }
        }, line)
    }
}
