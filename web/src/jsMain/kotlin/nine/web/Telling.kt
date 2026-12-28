package nine.web

import nine.LIGHTS
import nine.Moment
import nine.Runner
import nine.TURN_TICKS

private val Moment.ninth get() = kind == Moment.Kind.LAST && lit == LIGHTS

/** What the replay slows down for: nothing beats a ninth lantern. */
fun List<Moment>.climax() = find { it.ninth } ?: firstOrNull()

/** What a picture says: with all nine lit the score has said that already, so a rescue is the better story. */
fun List<Moment>.boast() = if (any { it.ninth }) find { it.kind == Moment.Kind.RESCUE } ?: climax() else firstOrNull()

fun Moment.told(): String {
    val hero = Runner.entries[who]
    if (kind == Moment.Kind.LAST) return if (ninth) "${hero.label} lit the ninth with ${seconds(TURN_TICKS - 1 - tick)}\u00a0s left" else "${hero.label} lit lantern number $lit"
    val them = names(helped.map { Runner.entries[it].label })
    return if (kind == Moment.Kind.RESCUE) (if (lullaby) "${hero.label} lit the ninth and saved $them" else "${hero.label} saved $them from the owl") else when (hero) {
        Runner.BRICK -> "Brick held the gate for $them"
        Runner.SPAN -> "Span’s bridge carried $them"
        Runner.MIST -> "Mist’s fog hid $them"
        Runner.JIG -> "Jig’s dummy covered $them"
        Runner.BOLT -> "Bolt made way for $them"
    }
}

fun names(all: List<String>) = if (all.size == 1) all[0] else all.dropLast(1).joinToString() + " and " + all.last()
