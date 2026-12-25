package nine

/** A place on the map, in [TILE] units. */
data class Spot(val x: Int, val y: Int) {
    val col get() = x / TILE
    val row get() = y / TILE

    companion object {
        /** The middle of a tile. */
        fun of(col: Int, row: Int) = Spot(col * TILE + TILE / 2, row * TILE + TILE / 2)
    }
}

/** A lookout that sweeps a cone of light to and fro. */
data class Lookout(val at: Spot, val facing: Int, val sweep: Int, val period: Int, val phase: Int)

/**
 * A rooftop. In the text form each character is a tile:
 *
 * `#` wall, `.` roof, a space is open sky, `*` a light, `1` to `5` where each runner starts,
 * `a` to `d` a plate and `A` to `D` the gate it holds open, `<` `>` `^` `v` a lookout and where it faces.
 */
class GameMap(val name: String, val rows: List<String>, private val watch: Watch = Watch()) {
    /** How the lookouts of a map move. */
    data class Watch(val sweep: Int = 128, val period: Int = 240)

    val width = rows.maxOf { it.length }
    val height = rows.size
    private val tiles = CharArray(width * height) { i -> rows[i / width].getOrElse(i % width) { ' ' } }

    val lights: List<Spot> = find { it == '*' }

    /** Where the runners start. A full crew has five; the warm-up has fewer. */
    val starts: List<Spot> = Runner.entries.indices.mapNotNull { r -> find { it == '1' + r }.singleOrNull() }
    val lookouts: List<Lookout> = buildList {
        for (row in 0 until height) for (col in 0 until width) {
            val way = "> v < ^ ".indexOf(tile(col, row))
            if (way < 0 || tile(col, row) == ' ') continue
            add(Lookout(Spot.of(col, row), way * CIRCLE / 8, watch.sweep, watch.period, size * watch.period / 3))
        }
    }

    val plates = tiles.count { it in 'a'..'d' }

    init {
        for (c in 'a'..'d') {
            require(find { it == c }.isEmpty() == find { it == c.uppercaseChar() }.isEmpty()) { "$name: plate $c and its gate" }
        }
    }

    fun tile(col: Int, row: Int): Char =
        if (col in 0 until width && row in 0 until height) tiles[row * width + col] else ' '

    fun isWall(col: Int, row: Int) = tile(col, row).let { it == '#' || it in "<>^v" }
    fun isSky(col: Int, row: Int) = tile(col, row) == ' '

    /** The gate at a tile, 0 to 3, or -1. */
    fun gateAt(col: Int, row: Int) = tile(col, row).let { if (it in 'A'..'D') it - 'A' else -1 }

    /** The plate at a tile, 0 to 3, or -1. */
    fun plateAt(col: Int, row: Int) = tile(col, row).let { if (it in 'a'..'d') it - 'a' else -1 }

    private fun find(test: (Char) -> Boolean) = tiles.indices.filter { test(tiles[it]) }.map { Spot.of(it % width, it / width) }
}
