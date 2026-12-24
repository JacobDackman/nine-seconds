package nine

/** Steps in a full circle. Zero points right and angles grow clockwise, as on a screen. */
const val CIRCLE = 1024

/** Directions a runner can move in. */
const val WAYS = 16

private const val HALF = CIRCLE / 2

/**
 * Sine times 1024, in whole numbers only. Bhaskara's formula from the seventh century is within 0.2%
 * and, unlike a platform's own sine, it can't differ between a browser and a server.
 */
fun sine(angle: Int): Int {
    val a = angle.mod(CIRCLE)
    val x = a % HALF
    val hump = x * (HALF - x)
    val s = (16 * hump) / ((5 * HALF * HALF - 4 * hump) / TILE)
    return if (a < HALF) s else -s
}

fun cosine(angle: Int): Int = sine(angle + CIRCLE / 4)

/** The shortest way round from one angle to another, from -512 to 511. */
fun turnBetween(from: Int, to: Int): Int = (to - from + HALF).mod(CIRCLE) - HALF

/** The angle of a vector, found by halving the half circle it lies in. Good to one step. */
fun angleOf(dx: Int, dy: Int): Int {
    var low = if (dy > 0 || (dy == 0 && dx > 0)) 0 else HALF
    var width = HALF
    while (width > 1) {
        width /= 2
        val middle = low + width
        if (cosine(middle) * dy - sine(middle) * dx >= 0) low = middle
    }
    return low
}
