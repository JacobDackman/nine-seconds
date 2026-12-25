package nine.web

import kotlinx.browser.window
import nine.*
import kotlin.js.Date
import kotlin.random.Random

/** Which screen is up, and what leads from one to the next. */
class App {
    enum class Place { TITLE, WATCH, SIDES, GAME, END }

    val input = Input()
    val sound = Sound()
    val board = Board()
    val booth = Booth()

    var game: Game? = null
        private set

    /** The run the last game put on the board. It stays on the title for a while, for those who missed their code. */
    var result: Entry? = null
        private set
    private var resultAge = 0

    /** The run a visitor's link brought along. */
    var guest = fromLink()
        private set
    var map = guest?.replay?.map ?: rooftop()
        private set

    /** The day the rooftop was chosen for. */
    private var day = Board.today()

    /** The run that plays behind the title, and whether it is the solver's and not a player's. */
    var backdrop = guest ?: favorite()
        private set
    val perfect get() = backdrop.code == PROOFS[map]
    private var reel = Reel(MAPS[map], backdrop.replay.tracks)
    private var pause = 0

    /** Somebody asked to see the backdrop, so it may sound. */
    private var asked = guest != null

    /** How many runners of the backdrop's run are out: the title builds it up turn by turn. */
    var shown = 0
        private set

    /** The name of whoever is playing. They keep it from game to game. */
    private var crew = 0

    /** Whoever is here has played to the end, so they need no warm-up and keep their name. */
    private var known = false

    /** What the game being played has to beat. */
    var target: Entry? = null
        private set

    var place = if (guest != null) Place.WATCH else Place.TITLE
        private set
    val frame get() = game?.frame ?: reel.frame

    /** The side under the cursor while a crew chooses whom to play for. */
    var side = 1

    /** The staff panel is open and nobody plays. */
    var halted = false
    private var steered = false

    init {
        if (place == Place.TITLE) build(1)
        window.addEventListener("hashchange", {
            fromLink()?.let {
                guest = it
                map = it.replay.map
                game = null
                rest(Place.WATCH, asked = true)
            }
        })
    }

    fun pick(to: Int) {
        map = to.mod(MAPS.size)
        guest = guest?.takeIf { it.replay.map == map }
        rest(Place.TITLE)
    }

    /** A press on the title: choose a side first if two teams are up. */
    fun play() {
        if (booth.versus && place != Place.SIDES) {
            game = null
            place = Place.SIDES
            pause = 0
            return
        }
        sound.ready()
        place = Place.GAME
        if (known) begin() else {
            crew = Random.nextInt(Crews.COUNT)
            game = Game(null, 0, 0, input, sound)
        }
    }

    /** From the warm-up to the rooftop itself. */
    fun begin() {
        target = guest?.takeIf { it.replay.map == map } ?: board.best(map).firstOrNull()
        game = Game(map, crew, if (booth.versus) side else 0, input, sound)
    }

    /** There are more rooftops. */
    val mayGoOn get() = booth.map == null

    /** All nine are lit here, so the next rooftop is the thing to do. */
    val shouldGoOn get() = mayGoOn && result?.lights == LIGHTS

    /** On to the next rooftop. */
    fun goOn() {
        map = (map + 1) % MAPS.size
        guest = null
        sound.ready()
        place = Place.GAME
        begin()
    }

    /** The staff may come in between two games, never into one. */
    val mayHalt get() = place == Place.TITLE || place == Place.WATCH

    /** Back to the title. [fresh] if whoever played has gone, so the next one begins where every crew does. */
    fun home(fresh: Boolean = false) {
        game = null
        if (fresh) known = false
        if (fresh || day != Board.today()) {
            day = Board.today()
            guest = null
            map = rooftop()
        }
        rest(Place.TITLE)
    }

    /** Shows a run without a mistake on the rooftop just played. */
    fun showPerfect() {
        game = null
        rest(Place.WATCH, proof(), asked = true)
    }

    fun rename() {
        val r = result ?: return
        board.remove(r)
        crew = Random.nextInt(Crews.COUNT)
        result = board.add(Replay(r.replay.map, crew, r.replay.tracks, r.replay.side))
    }

    fun clear() {
        board.clear()
        result = null
        home(fresh = true)
    }

    fun tick() {
        input.read()
        if (halted) return
        if (result != null && place != Place.END && ++resultAge > KEEP_SECONDS * TICKS_PER_SECOND) {
            result = null
            if (place == Place.TITLE || place == Place.WATCH) known = false
        }
        when (place) {
            Place.TITLE, Place.WATCH -> {
                val turn = steer()
                if (input.pressed) play() else if (turn != 0 && booth.map == null) pick(map + turn) else backdropTick()
            }
            Place.SIDES -> {
                if (steer() != 0) {
                    side = 3 - side
                    pause = 0
                }
                if (input.pressed) play() else if (++pause > SIDES_SECONDS * TICKS_PER_SECOND) home(fresh = true)
            }
            Place.GAME -> repeat(if (game!!.hurry) HURRY else 1) { gameTick() }
            Place.END -> {
                pause++
                // The first presses are left over from the game.
                if (input.pressed && pause > PATIENCE_TICKS) if (shouldGoOn) goOn() else play()
                else if (pause > END_SECONDS * TICKS_PER_SECOND) home(fresh = true)
            }
        }
    }

    private fun gameTick() {
        val g = game ?: return
        if (place != Place.GAME) return
        g.tick()
        if (g.phase == Game.Phase.END && g.warmUp) {
            sound.ready()
            begin()
        } else if (g.phase == Game.Phase.END) {
            result = board.add(g.replay)
            resultAge = 0
            known = true
            sound.end(result!!.lights)
            place = Place.END
            pause = 0
        } else if (g.idle >= IDLE_SECONDS) home(fresh = true)
    }

    /** A push to the left or right, once each time: -1, 1 or 0. */
    private fun steer(): Int {
        val turn = when (input.way) {
            1, 2, WAYS -> 1
            WAYS / 2, WAYS / 2 + 1, WAYS / 2 + 2 -> -1
            else -> 0
        }
        val fresh = turn != 0 && !steered
        steered = turn != 0
        return if (fresh) turn else 0
    }

    /** The title and the best run take turns. */
    private fun backdropTick() {
        if (!reel.done) {
            repeat(if (place == Place.TITLE) BUILD_SPEED else 1) { if (!reel.done) reel.advance() }
            // A booth's own best run plays without sound, over and over.
            if (place == Place.WATCH && asked) sound.hear(reel.frame)
        } else if (++pause > PAUSE_TICKS) {
            if (place == Place.TITLE && shown < backdrop.replay.tracks.size) return build(shown + 1)
            if (place == Place.TITLE && guest == null && day != Board.today()) home()
            else rest(if (place == Place.TITLE) Place.WATCH else Place.TITLE)
        }
    }

    private fun rest(at: Place, run: Entry = guest ?: favorite(), asked: Boolean = false) {
        place = at
        pause = 0
        backdrop = run
        this.asked = asked
        if (at == Place.TITLE) build(1) else reel = Reel(MAPS[map], run.replay.tracks)
    }

    private fun build(crew: Int) {
        shown = crew
        pause = 0
        reel = Reel(MAPS[map], backdrop.replay.tracks.take(crew))
    }

    /** The best run here, or the solver's while there is none. */
    private fun favorite() = board.best(map).firstOrNull() ?: proof()
    private fun proof() = Board.read(PROOFS[map])!!
    private fun fromLink() = Board.read(window.location.hash.drop(1))

    /** Where a new crew begins: the pinned rooftop, the one of the day if the booth wants that, or the gentlest. */
    private fun rooftop() = booth.map ?: if (!booth.daily) 0 else
        (Date().let { Date.UTC(it.getFullYear(), it.getMonth(), it.getDate()) } / 86_400_000).toInt() % MAPS.size

    private companion object {
        const val IDLE_SECONDS = 45
        const val END_SECONDS = 60
        const val SIDES_SECONDS = 30
        const val KEEP_SECONDS = 180
        const val PAUSE_TICKS = 3 * TICKS_PER_SECOND / 4

        /** Ticks for one while the title builds a run up. */
        const val BUILD_SPEED = 3
        const val PATIENCE_TICKS = 5 * TICKS_PER_SECOND / 2

        /** Ticks for one while a runner has nothing left to do. */
        const val HURRY = 4
    }
}
