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
    /** Somebody has set this page up for others to play on. */
    val staffed get() = map != null || daily || lock.isNotEmpty() || event.isNotEmpty() || versus
    val versus get() = sides.all { it.isNotEmpty() }

    /** What a run here was for: the team it was played for, or else the event. */
    fun cause(side: Int) = if (side > 0) Cause(Cause.FOR, sides[side - 1]).takeIf { it.name.isNotEmpty() } else Cause(Cause.AT, event).takeIf { event.isNotEmpty() }

    private companion object {
        const val MAP = "nine.map"
        const val DAILY = "nine.daily"
        const val EVENT = "nine.event"
        const val SIDE = "nine.side"
        const val LOCK = "nine.lock"
    }
}

/** The team a crew played for, or the event it played at. It goes along with the link, so that it is on the picture at home, too. */
class Cause(val word: String, val name: String) {
    override fun toString() = "$word $name"

    /** As it goes into a link, and beside the run on the board. */
    fun encode() = "$word=" + js("encodeURIComponent")(name).unsafeCast<String>()

    companion object {
        const val FOR = "for"
        const val AT = "at"
        private const val LONGEST = 28

        fun decode(text: String) = Cause(text.substringBefore('='), js("decodeURIComponent")(text.substringAfter('=')).unsafeCast<String>())

        /** The one in this page's address, if there is one. */
        fun fromLink(): Cause? {
            val given = js("new URLSearchParams(window.location.search)")
            return listOf(FOR, AT).firstNotNullOfOrNull { word -> (given.get(word) as String?)?.trim()?.take(LONGEST)?.ifEmpty { null }?.let { Cause(word, it) } }
        }
    }
}
