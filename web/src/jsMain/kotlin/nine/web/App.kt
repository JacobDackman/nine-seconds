package nine.web

import kotlinx.browser.window
import nine.Crews
import nine.MAPS
import nine.PROOFS
import nine.TICKS_PER_SECOND
import kotlin.js.Date
import kotlin.random.Random

/** Which screen is up, and what leads from one to the next. */
class App {
    val input = Input()
    val sound = Sound()
    val board = Board()
    val booth = Booth()

    var game: Game? = null
        private set

    /** The run the last game put on the board. */
    var result: Entry? = null
        private set

    /** The run a visitor's link brought along. */
    var guest: Entry? = window.location.hash.drop(1).let { code -> Board.read(code)?.let { Entry(code, "", it) } }
        private set

    var map = guest?.replay?.map ?: booth.map ?: if (board.size == 0) 0 else ofToday()
        private set

    /** The run that plays behind the title. */
    var backdrop = backdropRun()
        private set
    private var reel = backdrop?.let { reelOf(it) }
    private var pause = 0

    /** The backdrop is the solver's run, not a player's. */
    var perfect = false
        private set

    /** The backdrop has the screen to itself. */
    var showing = guest != null
        private set
    val frame get() = game?.frame ?: reel?.frame

    fun pick(to: Int) {
        map = to.mod(MAPS.size)
        if (booth.map != null) booth.map = map
        guest = guest?.takeIf { it.replay.map == map }
        rest(false)
    }

    fun play() {
        result = null
        perfect = false
        sound.ready()
        game = Game(map, Random.nextInt(Crews.COUNT), input, sound)
    }

    fun home() {
        game = null
        result = null
        perfect = false
        rest(false)
    }

    /** Shows a run without a mistake on the rooftop just played. */
    fun showPerfect() {
        game = null
        guest = null
        perfect = true
        rest(true)
    }

    fun rename() {
        val r = result ?: return
        board.remove(r)
        result = board.add(nine.Replay(r.replay.map, Random.nextInt(Crews.COUNT), r.replay.tracks))
    }

    fun tick() {
        input.read()
        val g = game
        if (g == null) {
            if (input.pressed) play() else backdropTick()
            return
        }
        val before = g.phase
        g.tick()
        if (g.phase == Game.Phase.END) {
            if (before != g.phase) {
                result = board.add(g.replay)
                sound.end(result!!.lights)
            } else if (input.pressed && g.idle >= 1) return play()
        }
        if (g.idle >= IDLE_SECONDS) home()
    }

    /** The title and the best run take turns. */
    private fun backdropTick() {
        val r = reel ?: return
        if (!r.done) {
            r.advance()
            // A booth's own best run plays without sound, over and over. One that somebody asked to see doesn't.
            if (showing && (guest != null || perfect)) sound.hear(r.frame)
        } else if (++pause > PAUSE_TICKS) {
            showing = !showing
            perfect = false
            rest(showing)
        }
    }

    private fun rest(show: Boolean) {
        showing = show
        pause = 0
        backdrop = backdropRun()
        reel = backdrop?.let { reelOf(it) }
    }

    private fun backdropRun() = when {
        perfect -> Board.read(PROOFS[map])?.let { Entry(PROOFS[map], "", it) }
        else -> guest ?: board.best(map).firstOrNull()
    }

    private fun reelOf(e: Entry) = Reel(MAPS[e.replay.map], e.replay.tracks)

    private companion object {
        const val IDLE_SECONDS = 45
        const val PAUSE_TICKS = 2 * TICKS_PER_SECOND

        /** Everybody gets the same rooftop on the same day. */
        fun ofToday() = (Date().let { Date.UTC(it.getFullYear(), it.getMonth(), it.getDate()) } / 86_400_000).toInt() % MAPS.size
    }
}

/** What the staff of a booth can set. Kept in the browser. */
class Booth {
    /** The rooftop pinned for the event, or null for one a day. */
    var map: Int?
        get() = window.localStorage.getItem(MAP)?.toIntOrNull()?.takeIf { it in MAPS.indices }
        set(value) = if (value == null) window.localStorage.removeItem(MAP) else window.localStorage.setItem(MAP, "$value")

    private companion object {
        const val MAP = "nine.map"
    }
}
