package nine.lab

import nine.MAPS
import nine.Runner
import nine.TICKS_PER_SECOND
import kotlin.math.roundToInt

fun main(args: Array<String>) {
    val seconds = args.getOrNull(0)?.toIntOrNull() ?: 10
    MAPS.withIndex().toList().parallelStream().map { (i, map) ->
        val solver = Solver(map, seed = i)
        val o = solver.solve(seconds * 1000L)
        buildString {
            appendLine("${map.name}: ${o.lights} lights, last at ${(o.world.lastLight * 10.0 / TICKS_PER_SECOND).roundToInt() / 10.0} s, ${solver.played} runs played")
            for (r in Runner.entries) {
                val b = o.world.bodies[r.ordinal]
                val jobs = o.plan[r.ordinal].joinToString { j -> "${j.to.col},${j.to.row}${if (j.press) " press" else ""}${if (j.notBefore > 0) " @${j.notBefore}" else ""}" }
                appendLine("  ${r.label.padEnd(6)}${if (b.caught) "caught " else ""}$jobs")
            }
        }
    }.toList().forEach(::println)
}
