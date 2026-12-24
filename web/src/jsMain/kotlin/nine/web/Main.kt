package nine.web

import kotlinx.browser.window
import nine.TICKS_PER_SECOND

/** The most ticks to catch up on after the page was away. */
private const val MOST_TICKS = 5.0

fun main() {
    val pages = window.navigator.asDynamic().serviceWorker
    try {
        if (pages != undefined) pages.register("worker.js").catch { _: dynamic -> }
    } catch (_: Throwable) {
        // Without it the game only needs a network to load.
    }
    val app = App()
    val screen = Screen(app)
    var last = window.performance.now()
    var owed = 0.0
    fun loop(now: Double) {
        owed = minOf(owed + (now - last) * TICKS_PER_SECOND / 1000, MOST_TICKS)
        last = now
        while (owed >= 1) {
            owed--
            app.tick()
        }
        screen.show(now / 1000)
        window.requestAnimationFrame(::loop)
    }
    window.requestAnimationFrame(::loop)
}
