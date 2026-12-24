package nine.web

import kotlinx.browser.window
import nine.Crews
import nine.MAPS
import nine.Replay
import nine.World
import kotlin.js.Date

/** A run on the board. The score isn't stored: it comes from playing the run again. */
class Entry(val code: String, val day: String, val replay: Replay) {
    private val end = World.play(MAPS[replay.map], replay.tracks)
    val lights = end.lightsTaken
    val lastLight = end.lastLight
    val crew get() = Crews.name(replay.crew)

    fun beats(other: Entry) = ORDER.compare(this, other) < 0
}

/** More lanterns first, then the faster crew. */
private val ORDER = compareBy<Entry>({ -it.lights }, { it.lastLight })

/** The best runs on this machine. Kept in the browser, so a booth needs no network. */
class Board {
    private val entries = load().toMutableList()
    val size get() = entries.size

    /** The best runs of today on a rooftop, or of all days if there are none yet. */
    fun best(map: Int): List<Entry> {
        val here = entries.filter { it.replay.map == map }
        return here.filter { it.day == today() }.ifEmpty { here }.sortedWith(ORDER)
    }

    fun add(replay: Replay): Entry {
        val e = Entry(replay.encode(), today(), replay)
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
    fun table() = "day,rooftop,crew,lanterns,last lantern (s),run\n" + entries.joinToString("") {
        "${it.day},${MAPS[it.replay.map].name},${it.crew},${it.lights},${seconds(it.lastLight)},${it.code}\n"
    }

    private fun save() {
        // The oldest go first if the browser runs out of room.
        while (true) try {
            window.localStorage.setItem(KEY, entries.joinToString("\n") { "${it.day} ${it.code}" })
            return
        } catch (_: Throwable) {
            if (entries.isEmpty()) return
            entries.removeAt(0)
        }
    }

    private fun load() = window.localStorage.getItem(KEY).orEmpty().lines().mapNotNull { line ->
        val (day, code) = line.split(" ").takeIf { it.size == 2 } ?: return@mapNotNull null
        read(code)?.let { Entry(code, day, it) }
    }

    companion object {
        private const val KEY = "nine.board"

        /** A run from its code, if it is one and its rooftop exists. */
        fun read(code: String) = Replay.decode(code)?.takeIf { it.map in MAPS.indices }

        fun today() = Date().let { d -> "${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}" }
        private fun two(n: Int) = n.toString().padStart(2, '0')
    }
}

fun seconds(ticks: Int): String = if (ticks < 0) "-" else (ticks / nine.TICKS_PER_SECOND.toDouble()).asDynamic().toFixed(1) as String
