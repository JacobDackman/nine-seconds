package nine

/** Ticks in a second. Everything in the game happens on a tick. */
const val TICKS_PER_SECOND = 60

/** A turn lasts nine seconds. */
const val TURN_TICKS = 9 * TICKS_PER_SECOND

/** Length of a tile. Positions are whole numbers, so every machine plays a run the same way. */
const val TILE = 1024

/** Lights on every map. */
const val LIGHTS = 9

/** How far a runner gets in a tick: about 4.6 tiles a second. */
const val SPEED = 78

/** Half the width of a runner. */
const val RADIUS = 310

/** How close a runner must be to light a lantern. */
const val REACH = 1040

/** A lantern is tall: from behind, a runner lights it from this much farther away. */
const val LANTERN_HEIGHT = 360

/** How close Brick must be to a plate to put a brick on it. */
const val PLATE_REACH = 1400

/** Lanterns each runner can light. Five times two is ten, so nine takes the whole team. */
const val MATCHES = 2

/** Ticks a lookout must see a runner to catch them. */
const val CATCH_TICKS = 18

/** The team, in the order they play. Each has one button and one thing it does. */
enum class Runner(val label: String, val uses: Int) {
    BRICK("Brick", 2),
    SPAN("Span", 2),
    BOLT("Bolt", 3),
    MIST("Mist", 2),
    JIG("Jig", 2),
}

const val LEAP_TICKS = 20
const val LEAP_LENGTH = 3 * TILE
const val FOG_TICKS = 4 * TICKS_PER_SECOND
const val FOG_RADIUS = 1900
const val DECOY_TICKS = 4 * TICKS_PER_SECOND
const val DECOY_RANGE = 8 * TILE
