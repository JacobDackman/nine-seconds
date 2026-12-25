package nine.lab

import nine.GameMap
import nine.LIGHTS
import nine.MAPS
import nine.PROOFS
import nine.Replay
import nine.Runner
import nine.World
import java.io.File
import java.util.Locale

private const val USAGE = """lab people [map ...]      how simulated people score on each rooftop
lab prove <file> <seconds> [map ...]
                             search perfect runs and write them to a file, with the known ones for the other rooftops
lab needs <seconds> [map ...]
                             whose power a rooftop can't be won without, as far as the search can tell
lab try <seconds> [file ...]
                             whether a drawing of a rooftop, one text file each, can be won, and without whom
lab codes                    print QR codes of the lines on standard input"""

fun main(args: Array<String>) {
    when (args.firstOrNull()) {
        "people" -> people(args.drop(1).map { it.toInt() }.ifEmpty { MAPS.indices.toList() })
        "prove" -> prove(File(args[1]), args[2].toInt(), args.drop(3).map { it.toInt() }.ifEmpty { MAPS.indices.toList() })
        "needs" -> needs(args[1].toInt(), args.drop(2).map { it.toInt() }.ifEmpty { MAPS.indices.toList() })
        "try" -> attempt(args[1].toInt() * 1000L, args.drop(2).map { drawn(File(it)) })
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

/** Whose powers to do without: each runner's, both that fool owls, and nobody's. */
private val WITHOUT = Runner.entries.map { setOf(it) } + listOf(setOf(Runner.MIST, Runner.JIG), emptySet())

/** Everything at once, on all cores. */
private fun <A, T> each(things: List<A>, work: (A) -> T): List<T> = things.parallelStream().map(work).toList()

/** Looks for all nine with everybody's power first, from [STARTS] places, and only then without each of them. */
private fun attempt(millis: Long, maps: List<GameMap>) {
    val whole = each(maps.flatMap { m -> List(STARTS) { m to it } }) { (m, seed) ->
        val solver = Solver(m, seed)
        m to solver.solve(millis, first = true).also { System.err.println("${m.name}: ${it.lights} after ${solver.played} runs") }
    }.groupBy({ it.first }, { it.second })
    for ((m, found) in whole) {
        val best = found.maxBy { it.lights }
        if (best.lights < LIGHTS) println("${m.name}: ${best.lights}, dark: " + m.lights.filterIndexed { i, _ -> best.world.takenAt[i] < 0 }.joinToString { "column ${it.col} row ${it.row}" })
    }
    each(maps.filter { m -> whole.getValue(m).any { it.lights == LIGHTS } }.flatMap { m -> WITHOUT.filter { it.isNotEmpty() }.map { m to it } }) { (m, r) ->
        Triple(m, r, Solver(m, idle = r).solve(millis, first = true).lights)
    }.groupBy { it.first.name }.forEach { (name, found) -> println("%-16s ".format(name) + told(found)) }
}

private const val STARTS = 4

private fun people(maps: List<Int>) = each(maps) { m ->
    MAPS[m].name + listOf(2 to 100, 6 to 40).joinToString("") { (ideas, games) ->
        val solver = Solver(MAPS[m], seed = ideas)
        val worlds = List(games) { solver.person(ideas) }
        val scores = worlds.map { it.lightsTaken }
        val spread = (1..LIGHTS).joinToString("") { n -> "%5d%%".format(scores.count { it == n } * 100 / games) }
        "\n  %2d ideas a turn: %s   mean %.1f, %.1f caught".format(Locale.ROOT, ideas, spread, scores.average(), worlds.map { w -> w.bodies.count { it.caught } }.average())
    }
}.forEach(::println)

private fun needs(seconds: Int, maps: List<Int>) {
    val found = each(maps.flatMap { m -> WITHOUT.flatMap { r -> List(STARTS) { Triple(m, r, it) } } }) { (m, r, seed) ->
        (m to r) to Solver(MAPS[m], seed, idle = r).solve(seconds * 1000L, first = true).lights
    }.groupBy({ it.first }, { it.second }).map { (k, n) -> Triple(k.first, k.second, n.max()) }
    println("The most lanterns found in $STARTS searches of $seconds s. A dash is all nine.")
    for (m in maps) println("%-16s ".format(MAPS[m].name) + told(found.filter { it.first == m }))
}

private fun told(found: List<Triple<Any, Set<Runner>, Int>>) = found.joinToString("  ") { (_, r, n) -> "${r.joinToString("+") { it.label }.ifEmpty { "nobody" }} ${if (n == LIGHTS) "-" else "$n"}" }

private fun prove(file: File, seconds: Int, maps: List<Int>) {
    val runs = PROOFS.toMutableList()
    // With cores to spare, several searches start from different places and the best one counts.
    val searches = maxOf(1, Runtime.getRuntime().availableProcessors() / maps.size)
    each(maps) { m ->
        val (solver, best) = each(List(searches) { m + it * MAPS.size }) { seed ->
            Solver(MAPS[m], seed).let { it to it.trim(it.solve(seconds * 1000L)) }
        }.maxBy { (_, o) -> o.value }
        val replay = Replay(m, 0, best.tracks)
        check(World.play(MAPS[m], Replay.decode(replay.encode())!!.tracks).lightsTaken == best.lights)
        println("%-16s %d lanterns, the last at %.1f s, %d caught, %d runs tried".format(Locale.ROOT, MAPS[m].name, best.lights, best.world.lastLight / 60.0, best.world.bodies.count { it.caught }, solver.played))
        m to replay.encode()
    }.forEach { (m, code) -> runs[m] = code }
    file.writeText(
        "package nine\n\n/** A perfect run for each rooftop, found by `lab prove`. The tests play them, so no rooftop ships that can't be won. */\n" +
            "val PROOFS = listOf(\n" + runs.joinToString("") { "    \"${it.replace("$", "\\$")}\",\n" } + ")\n",
    )
}
