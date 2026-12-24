package nine.web

import kotlinx.browser.document
import kotlinx.browser.window
import nine.CIRCLE
import nine.Crews
import nine.LIGHTS
import nine.MAPS
import nine.QrCode
import nine.Runner
import nine.TICKS_PER_SECOND
import nine.TURN_TICKS
import nine.Track
import nine.World
import org.w3c.dom.HTMLCanvasElement
import org.w3c.dom.HTMLElement
import org.w3c.dom.url.URL
import org.w3c.files.Blob
import org.w3c.files.BlobPropertyBag
import kotlin.math.ceil

private val POWERS = mapOf(
    Runner.BRICK to "Leaves a brick on a plate, so its gate stays open.",
    Runner.SPAN to "Lays a bridge over a gap, for everyone.",
    Runner.BOLT to "Leaps over gaps.",
    Runner.MIST to "Makes fog. Owls can’t see through it.",
    Runner.JIG to "Leaves a dancing dummy. Owls can’t look away.",
)

/** How many runs the title lists. */
private const val BOARD_ROWS = 5

/** The page around the picture: clock, lanterns, team, title, board and score. Only touches what changed. */
class Screen(private val app: App) {
    private val found = HashMap<String, HTMLElement>()
    private val root = find("game")
    private val stage = Stage(find("stage") as HTMLCanvasElement, find("room"))
    private val lights = lanterns(find("lights"))
    private val team = Runner.entries.map { r ->
        add(find("team"), "li").also { li ->
            li.title = r.label
            li.style.setProperty("--by", TINTS[r.ordinal])
            li.appendChild(canvas(96, 96).also { bust(it, r.ordinal) })
        }
    }
    private val said = HashMap<HTMLElement, String>()
    private val seen = HashMap<String, Any?>()

    init {
        click("play") { app.play() }
        click("again") { app.play() }
        click("home") { app.home() }
        click("perfect") { app.showPerfect() }
        click("rename") { app.rename() }
        click("before") { app.pick(app.map - 1) }
        click("after") { app.pick(app.map + 1) }
        click("share") { share() }
        click("mute") { app.sound.muted = !app.sound.muted }
        click("staff-close") { find("staff").hidden = true }
        click("pin") { app.booth.map = if (app.booth.map == null) app.map else null }
        click("clear") {
            app.board.clear()
            app.home()
        }
        click("export") { export() }
        window.addEventListener("keydown", { e ->
            when ((e as org.w3c.dom.events.KeyboardEvent).code) {
                "Escape" -> app.home()
                "KeyM" -> app.sound.muted = !app.sound.muted
                "F2" -> find("staff").let { it.hidden = !it.hidden }
            }
        })
    }

    fun show(time: Double) {
        val game = app.game
        root.dataset["phase"] = game?.phase?.name?.lowercase() ?: if (app.showing) "watch" else "title"
        val f = app.frame ?: changed("idle", app.map) { Frame(World(MAPS[app.map], Runner.entries.map { Track() })) }
        stage.draw(f, game?.me ?: -1, time, if (game?.phase == Game.Phase.READY) game.trails else emptyList())
        find("mute").classList.toggle("off", app.sound.muted)
        say("pin", if (app.booth.map == null) "Keep this rooftop every day" else "Back to a new rooftop a day")
        status(f, game)
        call(game)
        when {
            game == null -> title()
            game.phase == Game.Phase.END -> end()
            game.me >= 0 -> card(game)
        }
    }

    private fun status(f: Frame, game: Game?) {
        val left = TURN_TICKS - f.tick
        val clock = find("clock")
        say("clock", (ceil(left * 10.0 / TICKS_PER_SECOND) / 10).asDynamic().toFixed(1) as String)
        clock.className = if (left > 3 * TICKS_PER_SECOND) "" else if (left > TICKS_PER_SECOND) "late" else "last"
        light(lights, f)
        for ((i, li) in team.withIndex()) {
            li.classList.toggle("now", i == game?.me)
            li.classList.toggle("ran", game == null || game.me < 0 || i < game.me)
            li.classList.toggle("out", (f.runners.getOrNull(i)?.caughtAt ?: -1) >= 0)
        }
    }

    /** One line across the roofs when something new begins. */
    private fun call(game: Game?) = say("call", when {
        game == null -> ""
        game.phase == Game.Phase.REWIND && game.me < Runner.entries.lastIndex -> Runner.entries.let { "${it[game.me].label} will do it all again. Now you’re ${it[game.me + 1].label}." }
        game.phase == Game.Phase.REWIND -> "Now all five of you, together."
        else -> ""
    })

    private fun lanterns(list: HTMLElement) = List(LIGHTS) { add(list, "li") }

    /** Lit lanterns first, in the order they were lit. */
    private fun light(marks: List<HTMLElement>, f: Frame) {
        val by = f.takenAt.indices.filter { f.takenAt[it] >= 0 }.sortedBy { f.takenAt[it] }.map { f.takenBy[it] }
        for ((i, li) in marks.withIndex()) {
            li.classList.toggle("lit", i < by.size)
            if (i < by.size) li.style.setProperty("--by", TINTS[by[i]])
        }
    }

    private fun card(game: Game) {
        val r = Runner.entries[game.me]
        changed("card", game.me) {
            root.style.setProperty("--me", TINTS[game.me])
            say("who", r.label)
            say("power", POWERS.getValue(r))
            bust(find("portrait") as HTMLCanvasElement, game.me)
        }
        val left = game.frame.runners[game.me].usesLeft
        changed("uses", left to game.me) {
            find("uses").innerHTML = (0 until r.uses).joinToString("") { if (it < left) "<i></i>" else "<i class=\"spent\"></i>" }
        }
        say(
            "hint",
            if (game.phase != Game.Phase.READY) "" else when (app.input.kind) {
                Input.Kind.KEYS -> if (game.me == 0) "Arrows run, Space acts" else "Go when ready"
                Input.Kind.PAD -> if (game.me == 0) "Stick runs, any button acts" else "Go when ready"
                Input.Kind.TOUCH -> if (game.me == 0) "Left thumb runs, right thumb acts" else "Go when ready"
            },
        )
    }

    private fun title() {
        say("rooftop", MAPS[app.map].name)
        val run = app.backdrop
        say("banner-crew", if (app.perfect) "Perfect run" else run?.crew.orEmpty())
        say("banner-score", run?.let { "${it.lights} of $LIGHTS" }.orEmpty())
        say("banner-dare", when {
            app.perfect -> "Found by the solver in our lab. Yours can look different."
            app.guest != null -> "Can your crew beat it?"
            else -> "Best run here. Press any button to beat it."
        })
        val best = app.board.best(app.map).take(BOARD_ROWS)
        changed("board", best.map { it.code }) {
            find("board").innerHTML = ""
            for (e in best) add(find("board"), "li").also { li ->
                add(li, "b").textContent = e.crew
                add(li, "span").textContent = "${e.lights} of $LIGHTS"
                add(li, "small").textContent = "${seconds(e.lastLight)} s"
            }
        }
        find("board-box").hidden = best.isEmpty()
    }

    private fun end() {
        val e = app.result ?: return
        changed("end", e.code) {
            say("score", "${e.lights} of $LIGHTS")
            say("verdict", when (e.lights) {
                LIGHTS -> "Cloud nine!"
                in 7..8 -> "So close."
                in 4..6 -> "Good crew."
                else -> "The owls had a nice day."
            })
            say("crew", Crews.name(e.replay.crew))
            val rank = app.board.best(e.replay.map).indexOfFirst { it.code == e.code } + 1
            val caught = app.frame!!.runners.filter { it.caughtAt >= 0 }.map { Runner.entries[it.who].label }
            say("detail", listOfNotNull(
                app.guest?.let { g -> if (e.beats(g)) "You beat ${g.crew}!" else "${g.crew} still lead with ${g.lights}." },
                if (rank == 1) "Best run here so far." else "Number $rank here.",
                if (e.lights > 0) "Last lantern at ${seconds(e.lastLight)} s." else null,
                if (caught.isEmpty()) null else "Caught: ${caught.joinToString()}.",
            ).joinToString(" "))
            find("perfect").hidden = e.lights == LIGHTS
            QrCode.of(link(e))?.let { code(it) }
        }
    }

    private fun link(e: Entry) = window.location.href.substringBefore('#').substringBefore('?') + "#" + e.code

    private fun code(qr: QrCode) {
        val on = find("code") as HTMLCanvasElement
        val dot = 6
        on.width = (qr.size + 8) * dot
        on.height = on.width
        on.pen().run {
            fillStyle = "#fff"
            fillRect(0.0, 0.0, on.width.toDouble(), on.height.toDouble())
            fillStyle = INK
            for (y in 0 until qr.size) for (x in 0 until qr.size) {
                if (qr[x, y]) fillRect((x + 4.0) * dot, (y + 4.0) * dot, dot.toDouble(), dot.toDouble())
            }
        }
    }

    private fun share() {
        val e = app.result ?: return
        val said = "${e.crew} lit ${e.lights} of $LIGHTS lanterns in nine seconds. Can your crew beat it?"
        val nav = window.navigator.asDynamic()
        if (nav.share != undefined) {
            val what = js("({})")
            what.text = said
            what.url = link(e)
            // Closing the share sheet counts as an error; there is nothing to do about it.
            nav.share(what).catch { _: dynamic -> }
        } else nav.clipboard.writeText("$said ${link(e)}").then { _: dynamic -> say("share", "Link copied") }
    }

    private fun export() {
        val a = document.createElement("a").asDynamic()
        a.href = URL.createObjectURL(Blob(arrayOf(app.board.table()), BlobPropertyBag("text/csv")))
        a.download = "nine-seconds.csv"
        a.click()
    }

    private fun bust(on: HTMLCanvasElement, who: Int) = on.pen().run {
        clearRect(0.0, 0.0, on.width.toDouble(), on.height.toDouble())
        at(on.width * 0.5, on.height * 0.93, on.width * 0.88) { runner(who, CIRCLE / 8, 0.0, false) }
    }

    private fun say(id: String, text: String) {
        val e = find(id)
        if (said[e] != text) {
            said[e] = text
            e.textContent = text
        }
    }

    /** Runs [make] only when [key] differs from last time, and keeps what it gave. */
    private fun <T> changed(what: String, key: Any?, make: () -> T): T {
        if (what !in seen || seen[what] != key) {
            seen[what] = key
            seen["$what="] = make()
        }
        return seen["$what="].unsafeCast<T>()
    }

    private fun click(id: String, then: () -> Unit) {
        find(id).onclick = {
            then()
            (document.activeElement as? HTMLElement)?.blur()
        }
    }

    private fun add(to: HTMLElement, tag: String) = to.appendChild(document.createElement(tag)) as HTMLElement
    private fun find(id: String) = found.getOrPut(id) { document.getElementById(id) as HTMLElement }
}

private operator fun org.w3c.dom.DOMStringMap.set(key: String, value: String) {
    if (asDynamic()[key] != value) asDynamic()[key] = value
}
