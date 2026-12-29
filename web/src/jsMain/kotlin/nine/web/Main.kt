package nine.web

import kotlinx.browser.window
import nine.TICKS_PER_SECOND

/** The most ticks to catch up on after the page was away. */
private const val MOST_TICKS = 5.0

/** After so many frames in a row that went wrong, the page goes back to its title. */
private const val MOST_TROUBLE = 30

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
    var trouble = 0
    fun loop(now: Double) {
        // First of all, so that nothing that goes wrong below can stop the page for good.
        window.requestAnimationFrame(::loop)
        owed = minOf(owed + (now - last) * TICKS_PER_SECOND / 1000, MOST_TICKS)
        last = now
        try {
            while (owed >= 1) {
                owed--
                app.tick()
            }
            screen.show(now / 1000)
            trouble = 0
        } catch (e: Throwable) {
            if (trouble == 0) console.error(e)
            if (++trouble % MOST_TROUBLE == 0) app.home()
        }
    }
    window.requestAnimationFrame(::loop)
}
