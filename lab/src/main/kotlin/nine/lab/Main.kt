package nine.lab

import nine.Event
import nine.GameMap
import nine.LIGHTS
import nine.MAPS
import nine.PROOFS
import nine.Replay
import nine.Runner
import nine.TILE
import nine.TURN_TICKS
import nine.Track
import nine.World
import java.io.File
import java.util.Locale

private const val USAGE = """lab people [map or file ...]
                             how simulated people score on each rooftop
lab prove <file> <seconds> [map ...]
                             search perfect runs and write them to a file, with the known ones for the other rooftops
lab needs <seconds> [map ...]
                             whose power a rooftop can't be won without, as far as the search can tell
lab try <seconds> [file ...]
                             whether a drawing of a rooftop, one text file each, can be won, and without whom
lab hints                    what each runner does in the perfect runs, for Guide.kt
lab codes                    print QR codes of the lines on standard input"""

fun main(args: Array<String>) {
    when (args.firstOrNull()) {
        "people" -> people(args.drop(1).map { a -> a.toIntOrNull()?.let { MAPS[it] } ?: drawn(File(a)) }.ifEmpty { MAPS })
        "prove" -> prove(File(args[1]), args[2].toInt(), args.drop(3).map { it.toInt() }.ifEmpty { MAPS.indices.toList() })
        "needs" -> needs(args[1].toInt() * 1000L, args.drop(2).map { MAPS[it.toInt()] }.ifEmpty { MAPS })
        "try" -> needs(args[1].toInt() * 1000L, args.drop(2).map { drawn(File(it)) })
        "hints" -> hints()
        "codes" -> printCodes()
        else -> println(USAGE)
    }
}

/** A rooftop from a text file. Its first line may say how far the owls turn: `sweep 40`. */
private fun drawn(file: File): GameMap {
    val lines = file.readLines()
    val sweep = lines[0].takeIf { it.startsWith("sweep ") }?.substringAfter(' ')?.toInt()
    return GameMap(file.name, lines.drop(if (sweep == null) 0 else 1).map { it.padEnd(20) }, if (sweep == null) GameMap.Watch() else GameMap.Watch(sweep))
}

/** Whose powers to do without: each runner's, and both that fool owls. */
private val WITHOUT = Runner.entries.map { setOf(it) } + listOf(setOf(Runner.MIST, Runner.JIG))

/** Everything at once, on all cores. */
private fun <A, T> each(things: List<A>, work: (A) -> T): List<T> = things.parallelStream().map(work).toList()

/**
 * Looks for all nine with everybody's power, from [STARTS] places, and then without each of them. Those searches also
 * begin from the run that won, so that they only have to mend it.
 */
private fun needs(millis: Long, maps: List<GameMap>) {
    val whole = maps.associateWith { mutableListOf<Outcome>() }
    fun open() = maps.filter { m -> whole.getValue(m).none { it.lights == LIGHTS } }
    for (round in 0 until ROUNDS) each(open().flatMap { m -> List(STARTS) { m to round * STARTS + it } }) { (m, seed) -> m to Solver(m, seed).solve(millis, first = true) }
        .forEach { (m, o) -> whole.getValue(m) += o }
    println("The most lanterns found in $STARTS searches of ${millis / 1000} s each. A dash is all nine.")
    for ((m, found) in whole) {
        val best = found.maxBy { it.lights }
        if (best.lights < LIGHTS) println("${m.name}: ${best.lights}, dark: " + m.lights.filterIndexed { i, _ -> best.world.takenAt[i] < 0 }.joinToString { "column ${it.col} row ${it.row}" })
    }
    each(maps.flatMap { m -> WITHOUT.flatMap { r -> List(STARTS) { Triple(m, r, it) } } }) { (m, r, seed) ->
        val won = whole.getValue(m).firstOrNull { it.lights == LIGHTS }
        (m to r) to Solver(m, seed, idle = r).solve(millis, first = true, from = won?.plan).lights
    }.groupBy({ it.first }, { it.second }).entries.groupBy { it.key.first }.forEach { (m, all) ->
        println("%-16s everybody - (%d of %d searches)".format(m.name, whole.getValue(m).count { it.lights == LIGHTS }, whole.getValue(m).size) +
            all.joinToString("") { (key, n) -> "  without ${key.second.joinToString("+") { it.label }} ${if (n.max() == LIGHTS) "-" else "${n.max()}"}" })
    }
}

private const val STARTS = 4

/** How often that is tried for a rooftop that is hard to win with everybody. */
private const val ROUNDS = 6

private fun people(maps: List<GameMap>) = each(maps) { map ->
    map.name + listOf(2 to 100, 6 to 40).joinToString("") { (ideas, games) ->
        val solver = Solver(map, seed = ideas)
        val worlds = List(games) { solver.person(ideas) }
        val scores = worlds.map { it.lightsTaken }
        val spread = (1..LIGHTS).joinToString("") { n -> "%5d%%".format(scores.count { it == n } * 100 / games) }
        "\n  %2d ideas a turn: %s   mean %.1f, %.1f caught".format(Locale.ROOT, ideas, spread, scores.average(), worlds.map { w -> w.bodies.count { it.caught } }.average())
    }
}.forEach(::println)

/** The same run without the presses that did nothing: they would only confuse whoever watches. */
private fun quiet(map: GameMap, tracks: List<Track>): List<Track> {
    val world = World(map, tracks)
    val idle = mutableSetOf<Pair<Int, Int>>()
    while (!world.done) {
        val tick = world.tick
        world.step()
        for (e in world.events) if (e.kind == Event.Kind.NOPE) {
            for (held in generateSequence(tick) { it + 1 }.takeWhile { tracks[e.who].button(it) }) idle += e.who to held
        }
    }
    return tracks.mapIndexed { who, t -> Track().apply { for (tick in 0 until TURN_TICKS) add(t.way(tick), t.button(tick) && who to tick !in idle) } }
}

/** For each rooftop, runner by runner: the lanterns they light, and where they press the button if the run needs that. */
private fun hints() = MAPS.forEachIndexed { m, map ->
    val tracks = quiet(map, Replay.decode(PROOFS[m])!!.tracks)
    println(map.name)
    val steps = Runner.entries.map { mutableListOf<String>() }
    val world = World(map, tracks)
    while (!world.done) {
        val tick = world.tick
        val at = world.bodies.map { it.x to it.y }
        world.step()
        for (e in world.events) {
            if (e.kind == Event.Kind.LIGHT) steps[e.who] += "${e.x * 10 / TILE},${e.y * 10 / TILE}*"
            if (e.kind !in setOf(Event.Kind.WEIGHT, Event.Kind.BRIDGE, Event.Kind.LEAP, Event.Kind.FOG, Event.Kind.DECOY)) continue
            val without = tracks.mapIndexed { who, t ->
                if (who != e.who) t else Track().apply {
                    val held = generateSequence(tick) { it + 1 }.takeWhile { t.button(it) }.toSet()
                    for (i in 0 until TURN_TICKS) add(t.way(i), t.button(i) && i !in held)
                }
            }
            val end = World.play(map, without)
            if (end.lightsTaken < LIGHTS) steps[e.who] += "${at[e.who].first * 10 / TILE},${at[e.who].second * 10 / TILE}!"
        }
    }
    println(steps.joinToString(",\n") { "    \"${it.joinToString(" ")}\"" })
}

private fun prove(file: File, seconds: Int, maps: List<Int>) {
    val runs = PROOFS.toMutableList()
    // With cores to spare, several searches start from different places and the best one counts.
    val searches = maxOf(1, Runtime.getRuntime().availableProcessors() / maps.size)
    each(maps) { m ->
        val (solver, best) = each(List(searches) { m + it * MAPS.size }) { seed ->
            Solver(MAPS[m], seed).let { it to it.trim(it.solve(seconds * 1000L)) }
        }.maxBy { (_, o) -> o.value }
        val replay = Replay(m, 0, quiet(MAPS[m], best.tracks))
        check(World.play(MAPS[m], Replay.decode(replay.encode())!!.tracks).lightsTaken == best.lights)
        println("%-16s %d lanterns, the last at %.1f s, %d caught, %d runs tried".format(Locale.ROOT, MAPS[m].name, best.lights, best.world.lastLight / 60.0, best.world.bodies.count { it.caught }, solver.played))
        // The run known so far stays if it still wins and is no slower.
        val old = quiet(MAPS[m], Replay.decode(PROOFS[m])!!.tracks)
        val known = World.play(MAPS[m], old)
        if (known.lightsTaken < best.lights || (best.lights == LIGHTS && best.world.lastLight < known.lastLight)) m to replay.encode()
        else (m to Replay(m, 0, old).encode()).also { println("%-16s keeps its run: %d lanterns, the last at %.1f s".format(Locale.ROOT, MAPS[m].name, known.lightsTaken, known.lastLight / 60.0)) }
    }.forEach { (m, code) -> runs[m] = code }
    file.writeText(
        "package nine\n\n/** A perfect run for each rooftop, found by `lab prove`. The tests play them, so no rooftop ships that can't be won. */\n" +
            "val PROOFS = listOf(\n" + runs.joinToString("") { "    \"${it.replace("$", "\\$")}\",\n" } + ")\n",
    )
}
