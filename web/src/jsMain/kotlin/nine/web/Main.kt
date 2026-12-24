package nine.web

import kotlinx.browser.window
import nine.MAPS
import nine.TICKS_PER_SECOND

/** The most ticks to catch up on after the page was away. */
private const val MOST_TICKS = 5

fun main() {
    val input = Input()
    val screen = Screen()
    var game: Game? = null
    screen.onPlay = { game = Game(MAPS[0], input) { } }
    var last = window.performance.now()
    var owed = 0.0
    fun loop(now: Double) {
        owed = minOf(owed + (now - last) * TICKS_PER_SECOND / 1000, MOST_TICKS.toDouble())
        last = now
        while (owed >= 1) {
            owed--
            input.read()
            val g = game
            if (g == null || g.phase == Game.Phase.END) {
                if (input.pressed) screen.onPlay()
            } else g.tick()
        }
        screen.show(game, input.kind, now / 1000)
        window.requestAnimationFrame(::loop)
    }
    window.requestAnimationFrame(::loop)
}
