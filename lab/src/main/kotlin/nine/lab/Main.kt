package nine.lab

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
lab codes                    print QR codes of the lines on standard input"""

fun main(args: Array<String>) {
    when (args.firstOrNull()) {
        "people" -> people(args.drop(1).map { it.toInt() }.ifEmpty { MAPS.indices.toList() })
        "prove" -> prove(File(args[1]), args[2].toInt(), args.drop(3).map { it.toInt() }.ifEmpty { MAPS.indices.toList() })
        "needs" -> needs(args[1].toInt(), args.drop(2).map { it.toInt() }.ifEmpty { MAPS.indices.toList() })
        "codes" -> printCodes()
        else -> println(USAGE)
    }
}

/** Everything at once, on all cores. */
private fun <A, T> each(things: List<A>, work: (A) -> T): List<T> = things.parallelStream().map(work).toList()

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
    val found = each(maps.flatMap { m -> (Runner.entries + null).map { m to it } }) { (m, r) ->
        Triple(m, r, Solver(MAPS[m], idle = setOfNotNull(r)).solve(seconds * 1000L, first = true).lights)
    }
    for (m in maps) println("%-16s ".format(MAPS[m].name) + found.filter { it.first == m }.joinToString("  ") { (_, r, n) -> "${r?.label ?: "all"} ${if (n == LIGHTS) "-" else "$n"}" })
}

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
