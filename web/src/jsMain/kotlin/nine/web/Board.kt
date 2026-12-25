package nine.web

import nine.Crews
import nine.MAPS
import nine.Replay
import nine.TICKS_PER_SECOND
import nine.TURN_TICKS
import nine.World
import kotlin.js.Date

/**
 * A run on the board. The score isn't stored: it comes from playing the run again. If the crew took another name,
 * [before] has the codes the run had until then: somebody may have scanned one.
 */
class Entry(val code: String, val day: String, val replay: Replay, val before: List<String> = emptyList()) {
    private val end = World.play(MAPS[replay.map], replay.tracks)
    val lights = end.lightsTaken

    /** What the clock showed when the last lantern was lit. */
    val left = if (lights == 0) 0 else TURN_TICKS - 1 - end.lastLight
    val crew get() = Crews.name(replay.crew)

    fun beats(other: Entry) = ORDER.compare(this, other) < 0
}

/** More lanterns first, then more time to spare. */
private val ORDER = compareBy<Entry>({ -it.lights }, { -it.left })

/** The best runs on this machine. Kept in the browser, so a booth needs no network. */
class Board {
    private val entries = load().toMutableList()
    val size get() = entries.size

    /** The best runs of today on a rooftop, or of all days if there are none yet. */
    fun best(map: Int): List<Entry> {
        val here = entries.filter { it.replay.map == map }
        return here.filter { it.day == today() }.ifEmpty { here }.sortedWith(ORDER)
    }

    /** Lanterns lit today for a side, on any rooftop. */
    fun total(side: Int) = entries.filter { it.day == today() && it.replay.side == side }.sumOf { it.lights }

    fun add(replay: Replay, before: List<String> = emptyList()): Entry {
        val e = Entry(replay.encode(), today(), replay, before)
        entries += e
        save()
        return e
    }

    fun remove(e: Entry) {
        entries -= e
        save()
    }

    fun clear() {
        entries.clear()
        save()
    }

    /** Every run as a table, for a prize draw or a recap. */
    fun table(sides: List<String>) = "day,rooftop,crew,played for,lanterns,time left (s),run,run before a new name\n" + entries.joinToString("") {
        "${it.day},${MAPS[it.replay.map].name},${it.crew},${quoted(sides.getOrElse(it.replay.side - 1) { "" })},${it.lights},${seconds(it.left)},${it.code},${it.before.joinToString(" ")}\n"
    }

    private fun quoted(text: String) = "\"${text.replace("\"", "\"\"")}\""

    private fun save() {
        // The oldest go first if the browser runs out of room.
        while (!Store.put(KEY, entries.joinToString("\n") { (listOf(it.day, it.code) + it.before).joinToString(" ") }) && entries.size > MANY) entries.removeAt(0)
    }

    private fun load() = Store[KEY].orEmpty().lines().mapNotNull { line ->
        val parts = line.split(" ").takeIf { it.size >= 2 } ?: return@mapNotNull null
        read(parts[1], parts[0], parts.drop(2))
    }

    companion object {
        private const val KEY = "nine.board"

        /** Fewer runs than this always fit, so then it isn't room that is missing. */
        private const val MANY = 500

        /** A run from its code, if it is one and its rooftop exists. */
        fun read(code: String, day: String = "", before: List<String> = emptyList()) = Replay.decode(code)?.takeIf { it.map in MAPS.indices }?.let { Entry(code, day, it, before) }

        fun today() = Date().let { d -> "${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}" }
        private fun two(n: Int) = n.toString().padStart(2, '0')
    }
}

fun seconds(ticks: Int): String = (ticks / TICKS_PER_SECOND.toDouble()).asDynamic().toFixed(1) as String
