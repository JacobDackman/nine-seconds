package nine.web

import nine.MAPS

/** What the staff of a booth can set. Kept in the browser. */
class Booth {
    /** The rooftop pinned for the event, or null while crews may choose. */
    var map: Int?
        get() = Store[MAP]?.toIntOrNull()?.takeIf { it in MAPS.indices }
        set(value) {
            Store[MAP] = value?.toString()
        }

    /** Every day begins on another rooftop. Otherwise every new crew begins on the gentlest. */
    var daily: Boolean
        get() = Store[DAILY] != null
        set(value) {
            Store[DAILY] = if (value) "on" else null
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
    /** Opens the staff panel. Without one, anybody who finds the panel may use it. */
    var lock: String
        get() = Store[LOCK].orEmpty()
        set(value) {
            Store[LOCK] = value.trim().ifEmpty { null }
        }
    val versus get() = sides.all { it.isNotEmpty() }

    private companion object {
        const val MAP = "nine.map"
        const val DAILY = "nine.daily"
        const val EVENT = "nine.event"
        const val SIDE = "nine.side"
        const val LOCK = "nine.lock"
    }
}
