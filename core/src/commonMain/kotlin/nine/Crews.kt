package nine

/** A crew's name, picked from two lists, so nobody types on a public screen and nothing rude comes up. */
object Crews {
    private val FIRST = (
        "Amber Brave Breezy Bright Bubbly Candy Cheeky Clever Copper Cosmic Cozy Crimson Curious Dandy Daring Dizzy " +
            "Drifting Electric Fearless Fizzy Flying Funky Gentle Giddy Golden Happy Hasty Humble Indigo Jolly Jumping Lucky " +
            "Marble Mellow Merry Mighty Minty Neon Nimble Paper Peppy Plucky Polar Quick Quiet Rapid Royal Rusty " +
            "Salty Silver Sleepy Sneaky Snowy Solar Speedy Spicy Sunny Swift Tiny Velvet Wandering Whistling Wild Zesty"
        ).split(" ")
    private val SECOND = (
        "Acorns Badgers Bakers Beetles Biscuits Bumblebees Cactuses Comets Cranes Crickets Dolphins Donuts Dragons Dumplings " +
            "Falcons Ferrets Foxes Geckos Giraffes Gliders Hedgehogs Herons Jellyfish Kites Koalas Lemons Lighthouses Lynxes " +
            "Magpies Mangoes Marmots Meteors Moths Narwhals Noodles Olives Otters Pandas Pancakes Parrots Pebbles Penguins " +
            "Pickles Pigeons Pirates Puffins Rabbits Raccoons Radishes Rockets Sailors Seahorses Sparrows Squirrels Starlings " +
            "Teapots Toucans Trumpets Turnips Turtles Waffles Walruses Wizards Zebras"
        ).split(" ")
    val COUNT = FIRST.size * SECOND.size

    fun name(crew: Int) = "${FIRST[crew % FIRST.size]} ${SECOND[crew / FIRST.size % SECOND.size]}"
}
