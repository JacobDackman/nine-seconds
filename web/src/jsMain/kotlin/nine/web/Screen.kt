package nine.web

import kotlinx.browser.document
import kotlinx.browser.window
import nine.*
import org.w3c.dom.HTMLButtonElement
import org.w3c.dom.HTMLCanvasElement
import org.w3c.dom.HTMLElement
import org.w3c.dom.HTMLInputElement
import org.w3c.dom.HTMLSelectElement
import org.w3c.dom.events.KeyboardEvent
import org.w3c.dom.url.URL
import org.w3c.files.Blob
import org.w3c.files.BlobPropertyBag
import kotlin.math.ceil
import kotlin.math.min

private val POWERS = mapOf(
    Runner.BRICK to "Leaves a brick on a plate, so its gate stays open.",
    Runner.SPAN to "Lays a bridge over a gap, for everyone.",
    Runner.BOLT to "Leaps ahead, over gaps too.",
    Runner.MIST to "Leaves fog. For 4 seconds, owls can’t see into it.",
    Runner.JIG to "Owls turn to your dummy. Run the other way!",
)

/** What a new crew's runners are for on the rooftops with lines. */
private val JOBS = listOf(
    listOf(
        "Follow the line. Leave a brick, light two lanterns.",
        "Build a bridge for the others. Light two lanterns.",
        "Brick opens the gate. Leap ahead, light two more.",
        "Cross Span’s bridge. Owls can’t see you in your fog.",
        "The owl looks at your dummy. Keep to the top wall!",
    ),
    listOf(
        "Light two lanterns. A brick on the plate opens the gate.",
        "One lantern here, one over there. Build a bridge!",
        "Wait for Span’s bridge. Then leap to the island.",
        "Fog at the gate, fog again inside. Then hurry back!",
        "Wait for Span, leave your dummy, then run across.",
    ),
)

/** What the last two should try after an owl saw them there. */
private val RETRIES = listOf(
    listOf("Make the fog first, then light the lantern.", "Stay above the red light, close to the wall."),
    listOf("Make fog at the gate, then again inside.", "Leave the dummy when the bridge is there, then run."),
)

/** What the button does, in a word. */
private val DEEDS = listOf("Brick", "Bridge", "Leap", "Fog", "Dummy")

/** Holding the logo this long opens the staff panel, where there is no keyboard. */
private const val LONG_PRESS = 1200

/** Two team names with more letters than this get smaller ones. */
private const val LONG_NAMES = 20

/** How many runs the title lists. */
private const val BOARD_ROWS = 5

/** The same during a game, on a screen that has room for it. The crew that plays comes on top of that. */
private const val LIVE_ROWS = 3

/** A code with more dots than this is hard to scan, so then it gives up some of its spare parts. */
private const val EASY_VERSION = 12

/** With more dots a side than this a code gets more room on the page. */
private const val DENSE = 80

/** The page around the picture: clock, lanterns, team, title, board and score. Only touches what changed. */
class Screen(private val app: App) {
    private val found = HashMap<String, HTMLElement>()
    private val said = HashMap<HTMLElement, String>()
    private val seen = HashMap<String, Any?>()
    private val root = find("game")
    private val stage = Stage(find("stage") as HTMLCanvasElement, find("room"))
    private val lights = List(LIGHTS) { add(find("lights"), "li") }
    private val team = Runner.entries.map { r ->
        add(find("team"), "li").also { li ->
            li.title = r.label
            li.style.setProperty("--by", TINTS[r.ordinal])
            li.appendChild(canvas(96, 96).also { bust(it, r.ordinal) })
        }
    }
    private val sheets = find("end")
    private val staff = Staff(app, ::find) { save() }

    init {
        click("play") { app.play() }
        click("again") { app.play() }
        click("next") { app.goOn() }
        click("others") { app.newCrew() }
        click("home") { leave() }
        app.onBack = { leave() }
        app.onTurn = { turn -> choose(turn) }
        app.onPress = { find(chosen).click() }
        click("dare") { app.play() }
        click("have") { app.keep() }
        // The picture itself starts the game too, so a tap anywhere on a scanned link works.
        find("watch").onclick = { app.play() }
        var held = 0
        find("logo").addEventListener("pointerdown", { held = window.setTimeout({ staff.open() }, LONG_PRESS) })
        for (end in listOf("pointerup", "pointerleave", "pointercancel")) find("logo").addEventListener(end, { window.clearTimeout(held) })
        click("skip") { if (app.game?.warmUp == true) app.begin() else app.game?.skip() }
        click("go") { app.game?.go() }
        click("redo") { app.game?.redo() }
        click("done") { app.game?.finish() }
        click("rename") { app.rename() }
        click("perfect") { app.showPerfect() }
        click("before") { app.pick(app.map - 1) }
        click("after") { app.pick(app.map + 1) }
        click("share") { share() }
        click("keep") { keep() }
        click("film") { if (film == null) makeClip(app.kept!!) else keepFilm() }
        // The click that wakes the sound must not turn it off again.
        var waking = false
        find("mute").addEventListener("pointerdown", { waking = find("mute").classList.contains("asleep") })
        click("mute") {
            if (!waking) app.sound.muted = !app.sound.muted
            waking = false
        }
        for (i in 1..2) click("side-$i") {
            app.side = i
            app.play()
        }
        window.addEventListener("keydown", { e ->
            e as KeyboardEvent
            if (e.target is HTMLInputElement && e.code != "Escape") return@addEventListener
            when (e.code) {
                "Escape" -> if (app.halted) staff.close() else leave()
                "KeyR" -> app.game?.redo()
                "KeyN" -> app.game?.finish()
                "KeyM" -> app.sound.muted = !app.sound.muted
                "F2" -> if (app.halted) staff.close() else staff.open()
            }
        })
    }

    /** The button beside the score that a press takes. */
    private var chosen = "again"

    private fun choose(turn: Int) {
        val all = listOf("again", "others", "next", "perfect", "rename").filter { !find(it).hidden }
        chosen = all[(all.indexOf(chosen) + turn).mod(all.size)]
    }

    /** Leaves for the title. In the middle of a game it takes a second press, for nobody wants to lose a run by a slip. */
    private fun leave() {
        val b = find("home")
        val busy = app.place == App.Place.GAME && app.game?.phase != Game.Phase.SHOW
        if (busy && !b.classList.contains("sure")) {
            b.classList.add("sure")
            window.setTimeout({ b.classList.remove("sure") }, 3000)
        } else {
            b.classList.remove("sure")
            app.home()
        }
    }

    fun show(time: Double) {
        val game = app.game
        root.dataset["phase"] = if (app.place == App.Place.GAME) game!!.phase.name.lowercase() else if (app.place == App.Place.KEEP) "end" else app.place.name.lowercase()
        root.classList.toggle("kept", app.place == App.Place.KEEP)
        root.dataset["with"] = app.input.kind.name.lowercase()
        val f = app.frame
        // For whoever plays the page from outside: the browser test and the film.
        root.dataset["tick"] = "${f.tick}"
        root.classList.toggle("warm", game?.warmUp == true)
        root.classList.toggle("first", game?.warmUp == true && game.me == 0)
        root.classList.toggle("slow", game?.slow == true)
        val key = when (app.input.kind) {
            Input.Kind.KEYS -> "Space"
            Input.Kind.PAD -> "Press"
            Input.Kind.TOUCH -> null
        }
        stage.draw(f, if (game?.over == true) -1 else game?.me ?: -1, time, game?.takeIf { it.me >= 0 }, key,
            names = game?.phase == Game.Phase.SHOW || app.place == App.Place.WATCH, earlier = game?.takeIf { it.part < 1.0 }?.earlier, part = game?.part ?: 1.0, moment = game?.moment)
        telling(game)
        find("mute").classList.toggle("off", app.sound.muted)
        // Browsers don't take a gamepad for somebody who wants sound.
        find("mute").classList.toggle("asleep", app.sound.asleep && app.input.kind == Input.Kind.PAD && !app.sound.muted)
        root.classList.toggle("down", sheets.scrollTop > 30)
        status(f, game)
        val soon = app.leaving
        find("leaving").hidden = soon == null
        if (soon != null) say("leaving", "Still there? $soon")
        if (app.place != App.Place.END && app.place != App.Place.KEEP) {
            seen -= "end"
            clip?.stop()
            clip = null
        }
        when (app.place) {
            App.Place.TITLE -> title()
            App.Place.WATCH -> banner()
            App.Place.SIDES -> sides()
            App.Place.GAME -> {
                call(game!!)
                live(game)
                if (game.me >= 0) card(game)
            }
            App.Place.END, App.Place.KEEP -> end(time)
        }
    }

    private fun status(f: Frame, game: Game?) {
        // With all nine lit the clock stands at the time that was left: that is what counts.
        val won = f.asleep && game?.warmUp != true
        val left = TURN_TICKS - if (won) f.takenAt.max() else f.tick
        say("clock", if (won) seconds(left - 1) else (ceil(left * 10.0 / TICKS_PER_SECOND) / 10).asDynamic().toFixed(1) as String)
        find("clock").className = if (won) "won" else if (game?.hurry == true) "fast" else if (game?.calm == true || (game?.drag ?: 1) > 1) "calm" else if (left > 3 * TICKS_PER_SECOND) "" else if (left > TICKS_PER_SECOND) "late" else "last"
        // Lit lanterns first, in the order they were lit.
        val by = f.takenAt.indices.filter { f.takenAt[it] >= 0 }.sortedBy { f.takenAt[it] }.map { f.takenBy[it] }
        val goal = if (game == null) null else app.target
        for ((i, li) in lights.withIndex()) {
            li.hidden = i >= f.takenAt.size
            li.classList.toggle("lit", i < by.size)
            li.classList.toggle("goal", goal != null && i == goal.lights - 1)
            if (i < by.size) li.style.setProperty("--by", TINTS[by[i]])
        }
        say("target", goal?.let { if (it.lights == LIGHTS) "To beat: 9 with ${seconds(it.left)}\u00a0s left" else "To beat: ${it.lights} by ${it.crew}" }
            ?: if (game?.me == 0 && game.phase == Game.Phase.READY && !game.warmUp) rooftop(app.map) else "")
        for ((i, li) in team.withIndex()) {
            li.hidden = i >= f.map.starts.size
            li.classList.toggle("now", i == game?.me)
            li.classList.toggle("ran", game == null || game.me < 0 || i < game.me)
            li.classList.toggle("out", (f.runners.getOrNull(i)?.caughtAt ?: -1) >= 0)
        }
    }

    /** In the replay: what it has just taken its time for. */
    private fun telling(game: Game?) {
        val on = game?.telling == true
        find("moment").hidden = !on
        if (on) say("moment", game.moment!!.told() + "!")
    }

    /** Between two turns: what the last one changed, and who is next. */
    private fun call(game: Game) {
        val on = game.phase == Game.Phase.REWIND
        find("call").hidden = !on
        if (on) {
            val next = if (game.again) Runner.entries[game.me] else if (game.warmUp && !game.over) Runner.SPAN else Runner.entries.getOrNull(game.me + 1).takeIf { !game.over }
            val me = Runner.entries[game.me].label
            val lit = app.frame.map.lights.indices.count { game.after.takenAt[it] >= 0 }
            say("call-next", when {
                game.again -> "Once more!"
                game.over -> "You were both of them!"
                game.warmUp -> "Back in time!"
                game.news.out -> "An owl saw ${names(game.news.lost + me)}!"
                game.lastWord -> "$lit of $LIGHTS"
                next == null -> "Now all five at once!"
                else -> "Next: ${next.label}"
            })
            say("call-news", when {
                game.again && game.me == 0 -> "$me has two matches, so light both lanterns."
                game.again && game.news.out -> "An owl saw $me. " + if (game.me >= Runner.MIST.ordinal) RETRIES[app.map][game.me - Runner.MIST.ordinal] else "Stay out of the red light."
                game.again && !game.warmUp -> "$me’s line isn’t done yet. Now there is more time for it."
                game.again -> (if (lit == app.frame.map.lights.size - 1) "One lantern is" else "Two lanterns are") + " still dark across the gap."
                game.over -> if (Guide.leads(app.map)) "Now five runners and nine lanterns. Follow the line on the roof." else "Now five runners, nine lanterns, nine seconds."
                game.warmUp -> "$me does it all again. Now you are ${next!!.label}."
                game.news.dummy && game.news.out -> "$me’s dummy made the owl look there. Stay out of the light, even when you are done."
                game.news.cost -> "$me’s lanterns went out. Stay out of the light, even when you are done."
                game.news.out -> "Stay out of the light, even when you are done."
                game.news.dummy -> "But $me’s dummy made an owl look at ${names(game.news.lost)}."
                game.news.lost.isNotEmpty() -> "But this time an owl saw ${names(game.news.lost)}."
                game.news.again.isNotEmpty() -> "${names(game.news.again)} got a little further. Then an owl saw them after all."
                game.news.lullaby -> "All nine are lit, so the owls fell asleep. ${names(game.news.saved)} ${if (game.news.saved.size == 1) "is" else "are"} safe!"
                game.news.saved.isNotEmpty() -> "You saved ${names(game.news.saved)} from the owl!"
                game.news.idle -> "$me lit nothing this time. Take the turn again?".takeIf { game.mayRedo } ?: "$me will do that again beside you."
                game.lastWord -> "Redo this last turn, or watch all five at once."
                next == null -> "Everybody watch."
                else -> "$me will do all of that again beside you."
            })
            say("call-pass", when {
                game.warmUp -> ""
                next == null -> if (!game.lastWord || game.news.out) (if (lit == LIGHTS) "All nine are lit!" else "$lit of $LIGHTS are lit.") else ""
                game.again -> ""
                game.news.out -> "A later runner can still save $me. Next: ${next.label}"
                game.me == 0 -> "$lit of $LIGHTS so far. Playing with friends? Swap now."
                game.learning -> "$lit of $LIGHTS so far."
                else -> ""
            })
        }
        say("skip", if (app.input.kind == Input.Kind.PAD) "Start: skip" else "Skip")
        find("go").hidden = !(on && (game.lastWord || game.reading))
        find("go").style.visibility = if (game.lastWord || game.onward) "" else "hidden"
        if (on) {
            say("go", if (game.again) "Try again" else if (game.lastWord || game.me == game.frame.map.starts.lastIndex && !game.warmUp) "Watch" else "Go on")
            find("go").dataset["key"] = when (app.input.kind) {
                Input.Kind.KEYS -> "Space"
                Input.Kind.PAD -> "Press"
                Input.Kind.TOUCH -> ""
            }.takeIf { game.reading && !game.lastWord }.orEmpty()
        }
        val mayRedo = game.mayRedo && game.phase != Game.Phase.PLAY
        find("redo").hidden = !mayRedo
        if (mayRedo) {
            val again = Runner.entries[if (on) game.me else game.me - 1].label
            val pad = app.input.kind == Input.Kind.PAD
            say("redo-text", if (pad) "Hold a button to redo $again’s turn once" else "Redo $again’s turn once")
            find("redo-key").hidden = app.input.kind != Input.Kind.KEYS
            find("redo").style.setProperty("--held", "${(game.redoing * 100).toInt()}%")
        }
    }

    private fun card(game: Game) {
        val r = Runner.entries[game.me]
        changed("card", Triple(game.me, game.warmUp, game.help)) {
            root.style.setProperty("--me", TINTS[game.me])
            say("who", r.label)
            say("power", if (game.warmUp && game.me == 0) "Two lanterns. Walk up to one to light it." else if (game.help == Help.LINES) JOBS[app.map][game.me] else POWERS.getValue(r))
            bust(find("portrait") as HTMLCanvasElement, game.me)
        }
        val left = game.frame.runners[game.me].usesLeft
        val button = when (app.input.kind) {
            Input.Kind.KEYS -> "Space"
            Input.Kind.PAD -> "Button"
            Input.Kind.TOUCH -> ""
        }
        say("uses-key", button)
        say("uses-left", "× $left")
        find("uses").classList.toggle("spent", left == 0)
        // One button at a time.
        find("uses").hidden = game.idle
        say("act-what", DEEDS[game.me])
        say("act-left", "× $left")
        find("act").classList.toggle("can", stage.can)
        find("act").classList.toggle("on", stage.works)
        find("done").hidden = !game.mayFinish
        if (game.mayFinish) {
            say("done-text", if (game.idle && game.frame.runners.last().caughtAt >= 0) "Go on" else (if (game.idle) "Done! " else "Done? ") + if (r == Runner.entries.last()) "See all five" else "Next runner")
            say("done-key", when (app.input.kind) {
                Input.Kind.KEYS -> if (game.idle) "Space" else "N"
                Input.Kind.PAD -> if (game.idle) "Press" else "Start"
                Input.Kind.TOUCH -> ""
            })
        }
        find("hint").classList.toggle("nudge", game.nudge > 0)
        say("hint", if (game.phase != Game.Phase.READY) (if (game.idle) "" else if (game.frame.runners.last().caughtAt >= 0) "An owl saw you!" else if (game.doomed) "An owl will look here" else if (game.calm && !game.mayFinish && game.guide?.done != true) (if (game.frozen || game.warmUp || app.map != Guide.FIRST) "Take your time" else "") else "")
            else if (game.me == 0 && !game.learning) "Full speed now. Move to start"
            else if (game.me == 0 && game.help == Help.PLACES && !game.fresh) "No line now. Move to start"
            else if (game.me > 0 || !game.warmUp) "Move to start the clock" else when (app.input.kind) {
            Input.Kind.KEYS -> "Run with the arrow keys"
            Input.Kind.PAD -> "Run with the stick"
            Input.Kind.TOUCH -> "Drag your left thumb to run"
        })
    }

    private fun title() {
        say("loop", if (app.broken) "That code is damaged. Scan it again." else "Demo")
        say("rooftop", rooftop(app.map))
        find("rooftops").hidden = app.booth.map != null
        say("event", heading())
        val best = app.board.best(app.map).take(BOARD_ROWS)
        changed("board", best.map { it.code }) {
            find("board").innerHTML = if (best.isEmpty()) "<li>No runs here yet.</li>" else ""
            for (e in best) row(find("board"), e.crew, e.lights, e.left)
        }
        tally(1)
        find("board-box").hidden = app.board.size == 0 && !app.booth.versus
        val last = app.result
        find("last").hidden = last == null
        if (last != null) changed("last", last.code) {
            say("last-crew", last.crew)
            find("last").classList.toggle("dense", code(last, find("last-code") as HTMLCanvasElement) > DENSE)
        }
    }

    private fun heading() = app.booth.event.ifEmpty { "Best crews" }

    private fun row(on: HTMLElement, crew: String, lights: Int, left: Int) = add(on, "li").also { li ->
        add(li, "b").textContent = crew
        add(li, "span").textContent = "$lights of $LIGHTS"
        add(li, "small").textContent = if (lights == LIGHTS) "${seconds(left)}\u00a0s left" else ""
    }

    /** On a screen that stands upright there is room below the rooftop: the board, and where this crew is on it so far. */
    private fun live(game: Game) {
        say("live-event", heading())
        tally(3)
        // What the runners before are going to light counts already, but not while everybody watches.
        val sure = game.before.takeIf { game.phase != Game.Phase.SHOW }
        val lit = if (game.warmUp) -1 else game.frame.takenAt.indices.count { game.frame.takenAt[it] >= 0 || (sure?.takenAt?.get(it) ?: -1) >= 0 }
        // Their run is on the board from the replay on, and here once is enough.
        val best = app.board.best(app.map).filter { it !== app.result || game.phase != Game.Phase.SHOW }.take(LIVE_ROWS)
        val left = if (lit == LIGHTS) TURN_TICKS - 1 - game.frame.takenAt.indices.maxOf { i -> game.frame.takenAt[i].takeIf { it >= 0 } ?: sure!!.takenAt[i] } else 0
        changed("live", Triple(best.map { it.code }, lit, left)) {
            find("live-board").innerHTML = ""
            val place = best.count { it.lights > lit || (lit == LIGHTS && it.lights == lit && it.left > left) }
            val rows = best.map { Triple(it.crew, it.lights, it.left) }.toMutableList()
            if (lit >= 0) rows.add(place, Triple(app.crewName, lit, left))
            for ((i, r) in rows.withIndex()) row(find("live-board"), r.first, r.second, r.third).classList.toggle("us", lit >= 0 && i == place)
        }
    }

    private fun rooftop(map: Int) = "${map + 1}. ${MAPS[map].name}"

    /** The two teams' lanterns of the day, as a tug of war. */
    private fun tally(box: Int) {
        val on = app.booth.versus
        find("tally-$box").hidden = !on
        if (!on) return
        val sums = List(2) { app.board.total(app.booth.sides[it]) }
        for (i in 0..1) say("tally-$box-$i", "${sums[i]} ${app.booth.sides[i]}")
        find("tally-$box").style.setProperty("--fit", "${min(1.0, LONG_NAMES.toDouble() / app.booth.sides.sumOf { it.length })}")
        find("tally-$box").style.setProperty("--share", "${if (sums.sum() == 0) 50 else sums[0] * 100 / sums.sum()}%")
    }

    private fun sides() {
        for (i in 1..2) {
            say("side-$i", app.booth.sides[i - 1])
            find("side-$i").classList.toggle("on", app.side == i)
        }
    }

    private fun banner() {
        val run = app.backdrop
        say("banner-crew", if (app.perfect) "A perfect run" else run.crew)
        say("banner-score", "${run.lights} of $LIGHTS")
        say("banner-dare", when {
            app.perfect -> "Every rooftop can be done."
            app.guest != null -> "Can your crew beat it?"
            else -> "Best run here."
        })
        say("beat", if (app.perfect) "Play" else "Beat it")
        find("have").hidden = app.guest == null || app.backdrop !== app.guest
    }

    private fun end(time: Double) {
        val e = app.kept ?: return
        tally(2)
        // What a press takes, as soon as it does.
        val key = mapOf(Input.Kind.KEYS to "Space", Input.Kind.PAD to "Press")[app.input.kind].takeIf { app.patience >= 1 && app.place == App.Place.END }
        for (id in listOf("next", "again", "others", "perfect", "rename")) find(id).dataset["key"] = key.takeIf { id == chosen }.orEmpty()
        changed("end", e.code) {
            say("score", "${e.lights} of $LIGHTS")
            say("verdict", when (e.lights) {
                LIGHTS -> if (e.replay.map == MAPS.lastIndex) "The last roof is yours!" else "All nine!"
                in 7..8 -> "So close!"
                in 5..6 -> "Good crew!"
                0 -> "The owls win!"
                else -> "One more go?"
            })
            say("crew", e.crew)
            val rank = app.board.best(e.replay.map).indexOfFirst { it.code == e.code } + 1
            val caught = app.frame.runners.filter { it.caughtAt >= 0 }.map { Runner.entries[it.who].label }
            val goal = app.target
            say("detail", listOfNotNull(
                when {
                    goal == null -> null
                    !e.beats(goal) && !goal.beats(e) -> "As good as the best so far."
                    goal.crew == e.crew -> if (e.beats(goal)) "Better than your last run!" else "Your last run was better."
                    e.beats(goal) -> if (e.lights == goal.lights) "You were faster than ${goal.crew}!" else "You beat ${goal.crew}!"
                    else -> "${goal.crew} still lead with ${goal.lights}" + if (goal.lights == e.lights) ", only faster." else "."
                },
                // Whoever came with a run that is still better knows that this one isn't the best.
                if (rank == 0) null else if (rank == 1) "Best run on ${MAPS[e.replay.map].name} today.".takeIf { goal == null || !goal.beats(e) } else "Number $rank on ${MAPS[e.replay.map].name} today.",
                if (e.lights == LIGHTS) "${seconds(e.left)}\u00a0s left on the clock." else null,
                if (caught.isEmpty() || goal != null) null else "Caught: ${names(caught)}.",
            ).joinToString(" "))
            find("perfect").hidden = e.lights == LIGHTS
            find("next").hidden = !app.mayGoOn
            chosen = if (app.shouldGoOn) "next" else "again"
            say("next", if (!app.shouldGoOn) "Next rooftop" else (if (e.replay.map == MAPS.lastIndex) "Back to " else "Next: ") + MAPS[(e.replay.map + 1) % MAPS.size].name)
            find("next").className = if (app.shouldGoOn) "big" else "plain"
            find("again").className = if (app.shouldGoOn) "plain" else "big"
            find("end").scrollTop = 0.0
            say("share", "Share")
            say("keep", "Save picture")
            val cause = app.cause(e)?.toString()
            say("dare-crew", listOfNotNull(e.crew, cause).joinToString(" "))
            say("dare-score", "${e.lights} of $LIGHTS")
            find("take").classList.toggle("dense", code(e, find("code") as HTMLCanvasElement) > DENSE)
            val small = canvas(1, 1).also { code(e, it, 1) }.takeIf { it.width > 1 }
            shot = Poster(e, cause, stage, small).let { p -> canvas(p.width, p.height).also { p.finish(it.pen()) } }
            hang(shot!!)
            // Ready before it is asked for: a share sheet only opens straight from a press.
            shot!!.toBlob({ picture = it }, "image/png")
            badge = small
            film = null
            clip?.stop()
            clip = null
            find("film").hidden = !Clip.possible
            // A page that nobody has touched yet has no sound to film.
            if (app.place == App.Place.END) makeClip(e) else say("film-text", "Make a clip")
        }
        // The picture on the page comes about once more while it is being filmed.
        clip?.let {
            if (it.show(time)) hang(if (it.progress < 1) it.canvas else shot!!)
            if (it.failed) {
                clip = null
                hang(shot!!)
                if (Clip.possible) makeClip(e) else find("film").hidden = true
            }
        }
        find("film").style.setProperty("--held", "${((clip?.progress ?: 0.0) * 100).toInt().coerceAtMost(100)}%")
        (find("film") as HTMLButtonElement).disabled = film == null && clip != null
    }

    private fun makeClip(e: Entry) {
        if (clip != null) return
        app.sound.ready()
        say("film-text", "Making a clip")
        // On a page that nobody has touched before, the tap that asks for the clip is also what brings the sound.
        app.sound.wake {
            if (clip == null && app.kept === e && (app.place == App.Place.END || app.place == App.Place.KEEP)) {
                clip = Clip.of(e, app.cause(e)?.toString(), stage, badge, app.sound) {
                    film = it
                    say("film-text", "Save clip")
                }
                if (clip == null) find("film").hidden = true
            }
        }
    }

    /** Puts a picture in the frame beside the score. */
    private fun hang(what: HTMLCanvasElement) = (find("photo") as HTMLCanvasElement).run {
        if (width != what.width) {
            width = what.width
            height = what.height
        }
        pen().drawImage(what, 0.0, 0.0)
    }

    /** The picture of the last run, and the same as a file. */
    private var shot: HTMLCanvasElement? = null
    private var picture: Blob? = null

    /** Its code, small enough for the corner of the picture. */
    private var badge: HTMLCanvasElement? = null

    /** The run as a short film, once it is made. */
    private var clip: Clip? = null
    private var film: Blob? = null

    private fun keepFilm() {
        val e = app.kept ?: return
        val what = film ?: return
        val name = "nine-seconds-${e.lights}-of-$LIGHTS.${if (what.type == "video/mp4") "mp4" else "webm"}"
        if (toPhone(what, name)) say("film-text", "Saved")
    }

    /** A phone keeps pictures and films from its share sheet, not from a download. True if it was a download. */
    private fun toPhone(what: Blob, name: String): Boolean {
        if (app.input.kind == Input.Kind.TOUCH && send(what, name)) return false
        download(what, name)
        return true
    }

    private fun keep() {
        val e = app.kept ?: return
        if (toPhone(picture ?: return, "nine-seconds-${e.lights}-of-$LIGHTS.png")) say("keep", "Saved")
    }

    private fun link(e: Entry): String {
        val cause = app.cause(e)?.let { "?" + it.encode().replace("%20", "+") }
        return window.location.href.substringBefore('#').substringBefore('?') + cause.orEmpty() + "#" + e.code
    }

    /** Draws a run's code and says how many dots a side has. A run too long for any code leaves the space empty, never somebody else's code. */
    private fun code(e: Entry, on: HTMLCanvasElement, dot: Int = 6): Int {
        val qr = QrCode.of(link(e))?.takeIf { it.version <= EASY_VERSION } ?: QrCode.of(link(e), QrCode.Level.LOW)
        on.hidden = qr == null
        if (qr == null) return 0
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
        return qr.size
    }

    private fun share() {
        val e = app.kept ?: return
        val said = "${e.crew} lit ${e.lights} of $LIGHTS lanterns in nine seconds. Can your crew beat it?"
        val nav = window.navigator.asDynamic()
        try {
            if (nav.share != undefined) {
                val what = js("({})")
                what.text = said
                what.url = link(e)
                val some = picture?.let { attached(it, "nine-seconds.png") }
                if (some != null) what.files = some.files
                // Closing the share sheet counts as an error; there is nothing to do about it.
                nav.share(what).catch { _: dynamic -> }
            } else nav.clipboard.writeText("$said ${link(e)}").then({ _: dynamic -> say("share", "Link copied") }, { _: dynamic -> copy("$said ${link(e)}") })
        } catch (_: Throwable) {
            copy("$said ${link(e)}")
        }
    }

    /** Something to hand to the share sheet with a file in it, or null if this device takes none. */
    private fun attached(what: Blob, name: String): dynamic {
        val nav = window.navigator.asDynamic()
        val some = js("({})")
        some.files = arrayOf(js("(b, n) => new File([b], n, { type: b.type })")(what, name))
        return if (nav.canShare != undefined && nav.canShare(some) as Boolean) some else null
    }

    private fun send(what: Blob, name: String): Boolean {
        val some = attached(what, name) ?: return false
        window.navigator.asDynamic().share(some).catch { _: dynamic -> }
        return true
    }

    /** The old way to copy, for pages that may not use the new one. */
    private fun copy(text: String) {
        val box = document.body!!.appendChild(document.createElement("textarea")).asDynamic()
        box.value = text
        box.select()
        val done = document.asDynamic().execCommand("copy") as Boolean
        box.remove()
        say("share", if (done) "Link copied" else "Couldn’t copy the link")
    }

    private fun save() = download(Blob(arrayOf(app.board.table()), BlobPropertyBag("text/csv")), "nine-seconds.csv")

    private fun download(what: Blob, name: String) {
        val a = document.createElement("a").asDynamic()
        a.href = URL.createObjectURL(what)
        a.download = name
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

    /** Runs [make] only when [key] differs from last time. */
    private fun changed(what: String, key: Any?, make: () -> Unit) {
        if (what in seen && seen[what] == key) return
        seen[what] = key
        make()
    }

    private fun click(id: String, then: () -> Unit) {
        find(id).onclick = {
            // The picture behind some of the buttons is one too.
            it.stopPropagation()
            then()
            (document.activeElement as? HTMLElement)?.blur()
        }
    }

    private fun add(to: HTMLElement, tag: String) = to.appendChild(document.createElement(tag)) as HTMLElement
    private fun find(id: String) = found.getOrPut(id) { document.getElementById(id) as HTMLElement }
}

/** The panel for the people who run the booth. Nobody can play while it is open. */
private class Staff(private val app: App, private val find: (String) -> HTMLElement, save: () -> Unit) {
    private val roof = find("staff-roof") as HTMLSelectElement
    private val event = find("staff-event") as HTMLInputElement
    private val sides = List(2) { find("staff-side-$it") as HTMLInputElement }
    private val clear = find("staff-clear")
    private val lock = find("staff-lock") as HTMLInputElement
    private val key = find("staff-key") as HTMLInputElement

    init {
        roof.innerHTML = "<option value=\"\">Start on ${MAPS[0].name}</option><option value=\"$DAILY\">Another one every day</option>" +
            MAPS.withIndex().joinToString("") { (i, m) -> "<option value=\"$i\">Only ${m.name}</option>" }
        find("staff-save").onclick = { save() }
        find("staff-close").onclick = { close() }
        find("staff-back").onclick = { close() }
        key.oninput = { if (key.value == app.booth.lock) enter() }
        for (sheet in listOf("staff", "staff-door")) for (e in listOf("pointerdown", "keydown", "input")) find(sheet).addEventListener(e, { wait() })
        clear.onclick = {
            if (clear.classList.contains("sure")) {
                // Whoever pressed this by mistake still has every run in the table.
                save()
                app.clear()
                ask(false)
            } else ask(true)
        }
    }

    fun open() {
        if (!app.mayHalt) return
        app.halted = true
        wait()
        if (app.booth.lock.isEmpty()) return enter()
        key.value = ""
        find("staff-door").hidden = false
        key.focus()
    }

    private fun enter() {
        find("staff-door").hidden = true
        lock.value = app.booth.lock
        roof.value = app.booth.map?.toString() ?: if (app.booth.daily) DAILY else ""
        event.value = app.booth.event
        for ((i, s) in sides.withIndex()) s.value = app.booth.sides[i]
        ask(false)
        find("staff").hidden = false
        wait()
        roof.focus()
    }

    fun close() {
        app.halted = false
        window.clearTimeout(away)
        if (!find("staff-door").hidden) {
            find("staff-door").hidden = true
            return
        }
        app.booth.lock = lock.value
        app.booth.map = roof.value.toIntOrNull()
        app.booth.daily = roof.value == DAILY
        app.booth.event = event.value
        app.booth.sides = sides.map { it.value }
        find("staff").hidden = true
        app.home(alone = true)
    }

    private var away = 0

    /** If whoever opened it has walked off, the booth goes on by itself. */
    private fun wait() {
        window.clearTimeout(away)
        away = window.setTimeout({ close() }, if (find("staff-door").hidden) PANEL_IDLE else DOOR_IDLE)
    }

    private fun ask(sure: Boolean) {
        clear.classList.toggle("sure", sure)
        clear.textContent = if (sure) "Yes, save the table and forget ${app.board.size} runs" else "Empty the board"
    }

    private companion object {
        const val DAILY = "day"

        /** Milliseconds without a touch before the code box and the panel close by themselves. */
        const val DOOR_IDLE = 20_000
        const val PANEL_IDLE = 120_000
    }
}

private operator fun org.w3c.dom.DOMStringMap.set(key: String, value: String) {
    if (asDynamic()[key] != value) asDynamic()[key] = value
}
