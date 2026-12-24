package nine.web

import nine.MAPS

/** What the staff of a booth can set. Kept in the browser. */
class Booth {
    /** The rooftop pinned for the event, or null for one a day. */
    var map: Int?
        get() = Store[MAP]?.toIntOrNull()?.takeIf { it in MAPS.indices }
        set(value) {
            Store[MAP] = value?.toString()
        }

    /** Shown over the board. */
    var event: String
        get() = Store[EVENT].orEmpty()
        set(value) {
            Store[EVENT] = value.trim().ifEmpty { null }
        }

    /** The two teams that crews can play for, such as the ones on the main stage. Off while either is empty. */
    var sides: List<String>
        get() = List(2) { Store["$SIDE$it"].orEmpty() }
        set(value) = value.forEachIndexed { i, s -> Store["$SIDE$i"] = s.trim().ifEmpty { null } }
    val versus get() = sides.all { it.isNotEmpty() }

    private companion object {
        const val MAP = "nine.map"
        const val EVENT = "nine.event"
        const val SIDE = "nine.side"
    }
}
