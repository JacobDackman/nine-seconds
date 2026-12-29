package nine.web

import kotlinx.browser.window
import nine.*
import kotlin.js.Date
import kotlin.random.Random

/** Which screen is up, and what leads from one to the next. */
class App {
    enum class Place { TITLE, WATCH, KEEP, SIDES, GAME, END }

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

    /** The game whose run is on the board already. */
    private var saved: Game? = null

    /** The run on the page with the picture: the one just played, or the one a link brought. */
    val kept get() = if (place == Place.KEEP) guest else result

    /** The run a visitor's link brought along. */
    var guest = fromLink()
        private set
    private val brought = Cause.fromLink()

    /** The team or the event [run] was played for. */
    fun cause(run: Entry) = if (run === guest) brought else run.cause
    var map = guest?.replay?.map ?: rooftop()
        private set

    /** A link came with something after the # that is no run. */
    var broken = guest == null && window.location.hash.length > 1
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
    val crewName get() = Crews.name(crew)

    /** Whoever is here has played to the end, so they need no warm-up and keep their name. Leaving for the title ends that: the next at the controls may be somebody else. */
    private var known = false

    /** They have lit all nine without a line. Until then the clock gives them time to think, and the roof shows them places to go to. */
    private var skilled = false

    /** Rooftops where they have lit all nine along the lines. There they find their own way now. */
    private val led = mutableSetOf<Int>()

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

    /** Somebody wants to leave with the gamepad. */
    var onBack = {}

    /** Beside the score: a push to the left or right goes from button to button, and a press takes the one it is on. */
    var onTurn: (Int) -> Unit = {}
    var onPress = {}

    /** Ticks since the last press. Whoever hammers on the button wants to run, not to leave the score. */
    private var calm = 0

    /** How long the score has been up, from 0 to 1: a button counts from 1 on, for the first presses are left over from the game. */
    val patience get() = (pause.toDouble() / PATIENCE_TICKS).coerceAtMost(1.0)

    init {
        if (place == Place.TITLE) build(1)
        window.addEventListener("hashchange", {
            fromLink()?.let {
                broken = false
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
        broken = false
        // A crew stays with the team it chose.
        if (booth.versus && place != Place.SIDES && !known) {
            game = null
            place = Place.SIDES
            pause = 0
            return
        }
        sound.ready()
        place = Place.GAME
        if (known) begin() else {
            crew = Random.nextInt(Crews.COUNT)
            game = Game(null, 0, 0, input, sound, learning = true)
        }
    }

    /** From the warm-up to the rooftop itself. */
    fun begin() {
        target = guest?.takeIf { it.replay.map == map } ?: board.best(map).firstOrNull()
        game = Game(map, crew, if (booth.versus) side else 0, input, sound, fresh = !known, learning = !skilled, help = if (skilled) Help.NONE else if (Guide.leads(map) && map !in led) Help.LINES else Help.PLACES)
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

    /** Back to the title, where the next crew begins as every crew does. [alone] if nobody is there any more: then a run that a link brought goes, too. */
    fun home(alone: Boolean = false) {
        game = null
        welcome(alone)
        rest(Place.TITLE)
    }

    private fun welcome(alone: Boolean) {
        val gone = alone || day != Board.today()
        if (gone) guest = null
        // Whoever chose a rooftop and then left before the end may still want it.
        if (gone || known) map = guest?.replay?.map ?: rooftop()
        known = false
        skilled = false
        led.clear()
        day = Board.today()
    }

    /** Somebody else takes over right at the score: another name, the first rooftop and the warm-up. */
    fun newCrew() {
        welcome(alone = false)
        play()
    }

    /** Shows a run without a mistake on the rooftop just played. */
    fun showPerfect() {
        game = null
        rest(Place.WATCH, proof(), asked = true)
    }

    /** The run a link brought, as a picture and a clip to keep. */
    fun keep() {
        if (guest == null) return
        game = null
        place = Place.KEEP
        pause = 0
    }

    /** On, as fast as the game allows: past the warm-up, the rest of a turn, the replay or the score. */
    private fun skip() {
        val g = game
        when {
            place == Place.END -> if (shouldGoOn) goOn() else play()
            place != Place.GAME || g == null -> play()
            g.warmUp -> begin()
            g.lastWord || g.reading -> g.go()
            g.mayFinish -> g.finish()
            else -> g.skip()
        }
    }

    fun rename() {
        val r = result ?: return
        board.remove(r)
        crew = Random.nextInt(Crews.COUNT)
        result = board.add(Replay(r.replay.map, crew, r.replay.tracks, r.replay.side), r.cause, r.before + r.code)
    }

    fun clear() {
        board.clear()
        result = null
        home(alone = true)
    }

    fun tick() {
        input.read()
        if (halted) return
        if (input.back) return onBack()
        if (input.start) return skip()
        if (result != null && place != Place.END && ++resultAge > KEEP_SECONDS * TICKS_PER_SECOND) result = null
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
                if (input.pressed) play() else if (++pause > SIDES_SECONDS * TICKS_PER_SECOND) home(alone = true)
            }
            // On somebody's own phone nothing is in a hurry.
            Place.KEEP -> {}
            Place.GAME -> repeat(game!!.pace) { gameTick() }
            Place.END -> {
                pause++
                if (deserted(END_SECONDS)) return home(alone = true)
                val turn = steer()
                if (turn != 0 && patience >= 1) {
                    onTurn(turn)
                    pause = PATIENCE_TICKS
                }
                val sure = input.pressed && patience >= 1 && calm >= CALM_TICKS
                calm = if (input.pressed) 0 else calm + 1
                if (sure) onPress()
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
        } else if (g.phase == Game.Phase.SHOW && saved !== g) {
            // Five turns make a run, whether or not anybody stays for the replay.
            saved = g
            result = board.add(g.replay, booth.cause(g.replay.side))
            resultAge = 0
            known = true
            if (result!!.lights == LIGHTS) if (g.help == Help.LINES) led += map else skilled = true
        } else if (g.phase == Game.Phase.END) {
            resultAge = 0
            sound.end(result!!.lights)
            place = Place.END
            pause = 0
        } else if (g.waits && deserted(IDLE_SECONDS)) home(alone = true)
    }

    /** A phone that no booth has set up is somebody's own. There nobody is waiting for the next turn. */
    private val own get() = !booth.staffed && window.matchMedia("(pointer: coarse) and ((max-width: 600px) or (max-height: 600px))").matches

    /** Ticks without a touch. The replay is there to be watched, so the score counts from when it came up. */
    private val quiet get() = if (place == Place.END) minOf(input.quiet, pause) else input.quiet

    /** Nobody has touched anything for that long. */
    private fun deserted(seconds: Int) = !own && quiet >= seconds * TICKS_PER_SECOND

    /** Seconds until the game gives this crew up, once there are only a few. */
    val leaving: Int?
        get() {
            val limit = when {
                own || halted -> return null
                place == Place.GAME && game?.waits == true -> IDLE_SECONDS
                place == Place.END -> END_SECONDS
                else -> return null
            }
            return (limit - quiet / TICKS_PER_SECOND).takeIf { it <= WARNING_SECONDS }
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
        if (!reel.over) {
            repeat(if (place == Place.TITLE) BUILD_SPEED else 1) { if (!reel.over) reel.advance() }
            // A booth's own best run plays without sound, over and over.
            if (place == Place.WATCH && asked) sound.hear(reel.frame)
        } else if (++pause > PAUSE_TICKS) {
            if (place == Place.TITLE && shown < backdrop.replay.tracks.size) return build(shown + 1)
            // Whoever scanned a run has seen it now, and may want to have it.
            if (place == Place.WATCH && asked && backdrop === guest) return keep()
            // Nobody has touched anything for a whole round, or it is another day.
            if (guest == null && (place == Place.WATCH || day != Board.today())) home(alone = true)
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

    /** Some apps write the signs of a code as numbers when they pass a link on. */
    private fun fromLink() = Board.read(window.location.hash.drop(1)) ?: try {
        Board.read(js("decodeURIComponent")(window.location.hash.drop(1)).unsafeCast<String>())
    } catch (_: Throwable) {
        null
    }

    /** Where a new crew begins: the pinned rooftop, the one of the day if the booth wants that, or the gentlest. */
    private fun rooftop() = booth.map ?: if (!booth.daily) 0 else
        (Date().let { Date.UTC(it.getFullYear(), it.getMonth(), it.getDate()) } / 86_400_000).toInt() % MAPS.size

    private companion object {
        /** Five friends may take their time over a plan. */
        const val IDLE_SECONDS = 90
        const val END_SECONDS = 60
        const val WARNING_SECONDS = 10
        const val SIDES_SECONDS = 30
        const val KEEP_SECONDS = 180
        const val PAUSE_TICKS = 3 * TICKS_PER_SECOND / 4

        /** Ticks for one while the title builds a run up. */
        const val BUILD_SPEED = 3
        const val PATIENCE_TICKS = 4 * TICKS_PER_SECOND
        const val CALM_TICKS = 3 * TICKS_PER_SECOND / 4
    }
}
