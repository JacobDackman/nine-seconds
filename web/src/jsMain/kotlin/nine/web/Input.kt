package nine.web

import kotlinx.browser.document
import kotlinx.browser.window
import nine.WAYS
import org.w3c.dom.HTMLElement
import org.w3c.dom.events.KeyboardEvent
import org.w3c.dom.pointerevents.PointerEvent
import kotlin.math.PI
import kotlin.math.abs
import kotlin.math.atan2
import kotlin.math.hypot
import kotlin.math.roundToInt

/** Reads keyboard, gamepad and touch as the same two things: a way to go and one button. */
class Input {
    /** What the player last used, so that hints name the right keys. */
    enum class Kind { KEYS, PAD, TOUCH }

    var kind = if (window.matchMedia("(pointer: coarse)").matches) Kind.TOUCH else Kind.KEYS
        private set
    var way = 0
        private set
    var button = false
        private set

    /** The button went down since the last [read]. */
    var pressed = false
        private set

    /** The small buttons in the middle of a gamepad went down since the last [read]: on, and out. */
    var start = false
        private set
    var back = false
        private set
    private var small = false

    /** Ticks since anybody touched anything: a key, a stick, a button, the screen or the mouse. */
    var quiet = 0
        private set

    private val keys = mutableSetOf<String>()

    /** Keys that went down since the last [read]: a tap shorter than a tick still counts. */
    private val taps = mutableSetOf<String>()
    private var tapped = false
    private var stick: Stick? = null
    private var thumb: Int? = null
    private val knob = document.getElementById("stick") as HTMLElement

    private class Stick(val id: Int, val x: Double, val y: Double) {
        var dx = 0.0
        var dy = 0.0
    }

    init {
        for (e in listOf("keydown", "pointerdown", "pointermove", "wheel")) window.addEventListener(e, { quiet = 0 })
        window.addEventListener("keydown", { e ->
            e as KeyboardEvent
            // Typing in the staff panel is not playing.
            if ((e.target as? HTMLElement)?.tagName in FIELDS) return@addEventListener
            if (e.code in KEYS || e.code in BUTTONS) {
                // Enter and Space on a focused button stay the button's own.
                if (e.code in BUTTONS && (e.target as? HTMLElement)?.tagName == "BUTTON") return@addEventListener
                e.preventDefault()
                kind = Kind.KEYS
                if (!e.repeat && e.code in BUTTONS) tapped = true
                keys += e.code
                taps += e.code
            }
        })
        window.addEventListener("keyup", { keys -= (it as KeyboardEvent).code })
        window.addEventListener("blur", { keys.clear() })
        val pad = document.getElementById("touch") as HTMLElement
        pad.addEventListener("pointerdown", { e ->
            e as PointerEvent
            if (e.pointerType == "mouse") return@addEventListener
            e.preventDefault()
            kind = Kind.TOUCH
            if (e.clientX < window.innerWidth * 0.55 && stick == null) {
                stick = Stick(e.pointerId, e.clientX.toDouble(), e.clientY.toDouble())
                knob.style.left = "${e.clientX}px"
                knob.style.top = "${e.clientY}px"
                knob.hidden = false
            } else {
                thumb = e.pointerId
                tapped = true
            }
        })
        pad.addEventListener("pointermove", { e ->
            e as PointerEvent
            val s = stick?.takeIf { it.id == e.pointerId } ?: return@addEventListener
            s.dx = e.clientX - s.x
            s.dy = e.clientY - s.y
            // On a large screen the stick is drawn larger, and reaches further.
            val reach = knob.offsetWidth * 0.39
            val far = hypot(s.dx, s.dy)
            val k = if (far > reach) reach / far else 1.0
            (knob.firstElementChild as HTMLElement).style.transform = "translate(${s.dx * k}px,${s.dy * k}px)"
        })
        for (end in listOf("pointerup", "pointercancel")) window.addEventListener(end, { e ->
            e as PointerEvent
            if (stick?.id == e.pointerId) {
                stick = null
                knob.hidden = true
                (knob.firstElementChild as HTMLElement).style.transform = ""
            }
            if (thumb == e.pointerId) thumb = null
        })
    }

    /** Takes a reading. Call it once a tick. */
    fun read() {
        val before = button
        var dx = axis("ArrowRight", "KeyD") - axis("ArrowLeft", "KeyA")
        var dy = axis("ArrowDown", "KeyS") - axis("ArrowUp", "KeyW")
        button = keys.any { it in BUTTONS } || thumb != null
        stick?.let {
            if (hypot(it.dx, it.dy) > 12) {
                dx = it.dx
                dy = it.dy
            }
        }
        var on = false
        var out = false
        for (p in gamepads()) {
            if (p == null) continue
            val held = p.buttons.unsafeCast<Array<dynamic>>()
            var x = (p.axes[0] as? Double) ?: 0.0
            var y = (p.axes[1] as? Double) ?: 0.0
            if (held.size > 15) {
                if (held[14].pressed as Boolean) x = -1.0
                if (held[15].pressed as Boolean) x = 1.0
                if (held[12].pressed as Boolean) y = -1.0
                if (held[13].pressed as Boolean) y = 1.0
            }
            if (hypot(x, y) > if (way > 0) LET_GO else 0.35) {
                dx = x
                dy = y
                kind = Kind.PAD
            }
            if (held.size > START) {
                out = out || held[BACK].pressed as Boolean
                on = on || held[START].pressed as Boolean
            }
            if (held.indices.any { it !in 12..15 && it != BACK && it != START && held[it].pressed as Boolean }) {
                button = true
                kind = Kind.PAD
            }
        }
        start = on && !small
        back = out && !small
        small = on || out
        if (small) kind = Kind.PAD
        taps.clear()
        val to = if (dx == 0.0 && dy == 0.0) 0 else steady(atan2(dy, dx) * WAYS / (2 * PI))
        // Starting and stopping happen at once. A turn waits a moment for the one before, or a shaky stick makes a run too long for its code.
        age++
        if (to != way && (to == 0 || way == 0 || age >= TURN_REST)) {
            way = to
            age = 0
        }
        // Let go and pressed again since the last reading: first the one, then on the next tick the other.
        val twice = tapped && before
        // A tap shorter than a tick still counts.
        if (tapped) button = !twice
        pressed = button && !before
        quiet = if (way > 0 || button || start || back) 0 else quiet + 1
        tapped = twice
    }

    /** The nearest way, but a stick between two of them stays with the one it had. That keeps runs short too. */
    private fun steady(turn: Double): Int {
        val off = (turn - (way - 1) + WAYS / 2.0).mod(WAYS.toDouble()) - WAYS / 2.0
        return if (way > 0 && abs(off) < 0.75) way else turn.roundToInt().mod(WAYS) + 1
    }

    /** Some pages may not ask for gamepads. They play on with keys. */
    private fun gamepads(): Array<dynamic> = try {
        window.navigator.asDynamic().getGamepads().unsafeCast<Array<dynamic>?>() ?: emptyArray()
    } catch (_: Throwable) {
        emptyArray()
    }

    private fun axis(vararg codes: String) = if (codes.any { it in keys || it in taps }) 1.0 else 0.0

    /** Ticks since the way last changed. */
    private var age = 0

    private companion object {
        const val TURN_REST = 4

        /** Where every gamepad that browsers know has these two. */
        const val BACK = 8
        const val START = 9

        /** A stick that has been pushed counts until it is almost back in the middle. */
        const val LET_GO = 0.25
        val KEYS = setOf("ArrowRight", "ArrowLeft", "ArrowUp", "ArrowDown", "KeyW", "KeyA", "KeyS", "KeyD")
        val FIELDS = setOf("INPUT", "SELECT")
        val BUTTONS = setOf("Space", "Enter", "KeyJ", "KeyX")
    }
}
