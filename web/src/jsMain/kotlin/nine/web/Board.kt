package nine.web

import kotlinx.browser.window
import nine.Crews
import nine.MAPS
import nine.Replay
import nine.TICKS_PER_SECOND
import nine.TURN_TICKS
import nine.World
import kotlin.js.Date

/**
 * A run on the board. The score isn't stored: it comes from playing the run again. If the crew took another name,
 * [before] has the codes the run had until then: somebody may have scanned one. [cause] is the team or the event it was
 * played for: at a booth both change several times a day.
 */
class Entry(val code: String, val day: String, val replay: Replay, val before: List<String> = emptyList(), val cause: Cause? = null) {
    // Only once somebody asks: a board may hold a thousand runs.
    private val score by lazy {
        val end = World.play(MAPS[replay.map], replay.tracks)
        end.lightsTaken to if (end.lightsTaken == 0) 0 else TURN_TICKS - 1 - end.lastLight
    }
    val lights get() = score.first

    /** What the clock showed when the last lantern was lit. */
    val left get() = score.second
    val crew get() = Crews.name(replay.crew)

    /** The team this run was played for, if there was one. */
    val team get() = cause?.takeIf { it.word == Cause.FOR }?.name

    fun beats(other: Entry) = ORDER.compare(this, other) < 0
}

/** More lanterns first, then more time to spare. */
private val ORDER = compareBy<Entry>({ -it.lights }, { -it.left })

/** The best runs on this machine. Kept in the browser, so a booth needs no network. */
class Board {
    private var entries = load().toMutableList()
    val size get() = entries.size

    init {
        // Another window of the same booth has saved a run.
        window.addEventListener("storage", {
            val known = entries.associateBy { it.code }
            if (it.asDynamic().key == KEY) entries = load().map { e -> known[e.code] ?: e }.toMutableList()
        })
    }

    /** The best runs of today on a rooftop, or of all days if there are none yet. A run without a lantern is nothing to beat. */
    fun best(map: Int): List<Entry> {
        val here = entries.filter { it.replay.map == map && it.lights > 0 }
        return here.filter { it.day == today() }.ifEmpty { here }.sortedWith(ORDER)
    }

    /** Lanterns lit today for a team. Of each crew only the best run on a rooftop counts, so that many fans beat one who never stops. */
    fun total(team: String) = entries.filter { it.day == today() && it.team == team }.groupBy { it.replay.crew to it.replay.map }.values.sumOf { runs -> runs.maxOf { it.lights } }

    fun add(replay: Replay, cause: Cause?, before: List<String> = emptyList()): Entry {
        val e = Entry(replay.encode(), today(), replay, before, cause)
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
    fun table() = "day,rooftop,crew,played for,lanterns,time left (s),run,run before a new name\n" + entries.joinToString("") {
        "${it.day},${MAPS[it.replay.map].name},${it.crew},${quoted(it.team.orEmpty())},${it.lights},${seconds(it.left)},${it.code},${it.before.joinToString(" ")}\n"
    }

    private fun quoted(text: String) = "\"${text.replace("\"", "\"\"")}\""

    private fun save() {
        // The oldest go first if the browser runs out of room.
        while (!Store.put(KEY, entries.joinToString("\n") { (listOf(it.day, it.code) + it.before + listOfNotNull(it.cause?.encode())).joinToString(" ") }) && entries.size > MANY) entries.removeAt(0)
    }

    private fun load() = Store[KEY].orEmpty().lines().mapNotNull { line ->
        val parts = line.split(" ").takeIf { it.size >= 2 } ?: return@mapNotNull null
        val (cause, before) = parts.drop(2).partition { '=' in it }
        read(parts[1], parts[0], before, cause.firstOrNull()?.let { Cause.decode(it) })
    }

    companion object {
        private const val KEY = "nine.board"

        /** Fewer runs than this always fit, so then it isn't room that is missing. */
        private const val MANY = 500

        /** A run from its code, if it is one and its rooftop exists. */
        fun read(code: String, day: String = "", before: List<String> = emptyList(), cause: Cause? = null) =
            Replay.decode(code)?.takeIf { it.map in MAPS.indices }?.let { Entry(code, day, it, before, cause) }

        fun today() = Date().let { d -> "${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}" }
        private fun two(n: Int) = n.toString().padStart(2, '0')
    }
}

fun seconds(ticks: Int): String = (ticks / TICKS_PER_SECOND.toDouble()).asDynamic().toFixed(1) as String
