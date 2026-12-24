package nine.web

import kotlinx.browser.document
import kotlinx.browser.window
import nine.CIRCLE
import nine.LIGHTS
import nine.MAPS
import nine.Runner
import nine.TICKS_PER_SECOND
import nine.TURN_TICKS
import nine.Track
import nine.World
import org.w3c.dom.HTMLCanvasElement
import org.w3c.dom.HTMLElement
import kotlin.math.ceil

private val POWERS = mapOf(
    Runner.BRICK to "Leaves a brick on a plate, so its gate stays open.",
    Runner.SPAN to "Lays a bridge over a gap.",
    Runner.BOLT to "Leaps over gaps.",
    Runner.MIST to "Makes fog. Owls can’t see through it.",
    Runner.JIG to "Leaves a dancing dummy. Owls can’t look away.",
)

/** The page around the game: clock, lanterns, team, cards. Only touches what changed. */
class Screen {
    var onPlay = {}
    private val root = find("game")
    private val stage = Stage(find("stage") as HTMLCanvasElement, find("room"))
    private val clock = find("clock")
    private val lights = List(LIGHTS) { find("lights").appendChild(document.createElement("li")) as HTMLElement }
    private val team = Runner.entries.map { r ->
        (find("team").appendChild(document.createElement("li")) as HTMLElement).also { li ->
            li.title = r.label
            li.style.setProperty("--by", TINTS[r.ordinal])
            li.appendChild(canvas(96, 96).also { bust(it, r.ordinal) })
        }
    }
    private val idle = Frame(World(MAPS[0], Runner.entries.map { Track() }))
    private var said = HashMap<HTMLElement, String>()
    private var cardFor = -1

    init {
        find("play").onclick = { onPlay() }
        find("again").onclick = { onPlay() }
    }

    fun show(game: Game?, kind: Input.Kind, time: Double) {
        val phase = game?.phase?.name?.lowercase() ?: "title"
        if (root.dataset["phase"] != phase) root.dataset["phase"] = phase
        val f = game?.frame ?: idle
        stage.draw(f, game?.me ?: -1, time, if (game?.phase == Game.Phase.READY) game.trails else emptyList())
        if (game == null) return
        val left = TURN_TICKS - f.tick
        say(clock, (ceil(left * 10.0 / TICKS_PER_SECOND) / 10).asDynamic().toFixed(1) as String)
        clock.className = if (left > 3 * TICKS_PER_SECOND) "" else if (left > TICKS_PER_SECOND) "late" else "last"
        for ((i, li) in lights.withIndex()) {
            val by = f.takenBy.sortedBy { if (it < 0) 9 else 0 }.getOrElse(i) { -1 }
            li.classList.toggle("lit", by >= 0)
            li.style.setProperty("--by", TINTS.getOrElse(by) { "transparent" })
        }
        for ((i, li) in team.withIndex()) {
            li.classList.toggle("now", i == game.me)
            li.classList.toggle("ran", game.me < 0 || i < game.me)
            li.classList.toggle("out", (f.runners.getOrNull(i)?.caughtAt ?: -1) >= 0)
        }
        if (game.me >= 0) card(game, kind)
        if (game.phase == Game.Phase.END) end(game)
    }

    private fun card(game: Game, kind: Input.Kind) {
        val r = Runner.entries[game.me]
        if (cardFor != game.me) {
            cardFor = game.me
            root.style.setProperty("--me", TINTS[game.me])
            say(find("who"), r.label)
            say(find("power"), POWERS.getValue(r))
            bust(find("portrait") as HTMLCanvasElement, game.me)
        }
        val left = game.frame.runners[game.me].usesLeft
        val uses = find("uses")
        if (uses.dataset["left"] != "$left/${game.me}") {
            uses.dataset["left"] = "$left/${game.me}"
            uses.innerHTML = (0 until r.uses).joinToString("") { if (it < left) "<i></i>" else "<i class=\"spent\"></i>" }
        }
        say(
            find("hint"),
            if (game.phase != Game.Phase.READY) "" else when (kind) {
                Input.Kind.KEYS -> "Arrows to run, Space to use it. The clock starts when you do."
                Input.Kind.PAD -> "Stick to run, any button to use it. The clock starts when you do."
                Input.Kind.TOUCH -> "Left thumb runs, right thumb taps."
            },
        )
    }

    private fun end(game: Game) {
        val n = game.score
        say(find("score"), "$n of $LIGHTS")
        say(find("verdict"), when (n) {
            LIGHTS -> "Cloud nine!"
            in 7..8 -> "So close."
            in 4..6 -> "Good crew."
            else -> "The owls had a nice day."
        })
        val out = game.frame.runners.filter { it.caughtAt >= 0 }.map { Runner.entries[it.who].label }
        say(find("detail"), if (out.isEmpty()) "Nobody was caught." else "Caught: ${out.joinToString()}.")
    }

    private fun bust(on: HTMLCanvasElement, who: Int) = on.pen().run {
        clearRect(0.0, 0.0, on.width.toDouble(), on.height.toDouble())
        at(on.width * 0.5, on.height * 0.93, on.width * 0.88) { runner(who, CIRCLE / 8, 0.0, false) }
    }

    private fun say(e: HTMLElement, text: String) {
        if (said[e] != text) {
            said[e] = text
            e.textContent = text
        }
    }

    private fun find(id: String) = document.getElementById(id) as HTMLElement
}

private operator fun org.w3c.dom.DOMStringMap.get(key: String) = asDynamic()[key] as? String
private operator fun org.w3c.dom.DOMStringMap.set(key: String, value: String) {
    asDynamic()[key] = value
}
