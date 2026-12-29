# Nine Seconds

![Nine Seconds, and a run as the picture that players take home](web/src/jsMain/resources/card.jpg)

In esports, the plays people remember take five players and a few seconds. This is a booth game that lets one fan be
all five. Nine lanterns, nine seconds, five runners, and every one of them is you.

You play Brick for nine seconds. Then time winds back and you play Span, while Brick does it all again beside you.
Then Bolt, Mist and Jig, until five of your own runs share the same nine seconds: one holds the gate that another
runs through, one hides a third from the owl. At the end everybody watches all five at once.

**Play it:** https://jacobdackman.github.io/nine-seconds/ (keyboard, gamepad or phone) · **Watch it:** https://www.youtube.com/watch?v=vqAkilHMbbs

Made for *Sky's the Limit 2026* by Cloud9 and JetBrains, category Event Mini Game.

## Why a booth would want it

- **About two minutes of play, plus the planning.** That is what the warm-up, five turns and the replay take. The clock
  waits while a crew talks; after a minute and a half without a touch the page asks whether they are still there, and
  then goes back to the title. One person can play all five runners, or five friends take one each.
- **The next crew starts fresh.** *New crew* on the score, or leaving for the title, brings another name, the warm-up and
  the first rooftop.
- **It teaches by playing.** A warm-up of two short turns shows the rewind and the button on a tiny roof. Every new crew
  then begins on the gentlest rooftop, where every turn draws its own next step on the roof. On the second one the line shows
  before the start and whenever somebody stops to think. After that only the places are marked, and whoever has lit all nine
  without a line plays without any help. Until then the clock slows down or waits while a runner stands still. A run still has
  nine seconds, only longer ones.
- **The title plays by itself.** Whoever walks past sees a run being built up from one runner to five.
- **People take it home.** The score screen has a QR code, and the code holds the run itself, every step of it. Scan it,
  and your own phone plays the run, draws it as a picture made of light, and films it as a short clip to post. Then it
  dares your friends to beat it. There is no server and no account, and nothing about the player is collected.
- **It doesn't need the Wi-Fi.** After the first visit the page starts from its own copy, whether the network is slow,
  silent or gone. (The visitor's phone needs a connection to open the link.)
- **Fans can pick a side.** Name the two teams on the main stage, and every crew plays for one of them. The best run
  of each crew on each rooftop counts, so many fans beat one who never stops. The board shows who is ahead, every run stays with the team it was played for when the next match begins, and
  the picture says whom a crew played for: *Spicy Marmots for Comets*. Without teams it can carry the name of the
  event.
- **Visitors need nothing but a gamepad.** Stick and any button to play, Start to go on or to end a turn early, Back to leave. The staff
  clicks once after opening the page, because browsers give no sound to a gamepad, and the page asks for it.
- **It fits the screen that is there**, wide or upright, up on a wall or in a hand. On an upright one the board stands below the rooftop, and
  the crew that plays climbs it turn by turn.

On the title, booth staff press `F2` or hold the logo for a second. There they pin a rooftop or have another one every
day, name the board, set up the two teams, save all runs as a table, or empty the
board (which saves the table first). A code of their own keeps visitors out of the panel.

**For a prize**, the table has the code of every run, also the one it had before a crew took another name. The link that
the winner scanned ends in the same code, so a phone with the run on it shows who took it home. It is a claim ticket, not a lock: a code can be passed on.

## How it is built

Kotlin Multiplatform, no game engine and no libraries beyond Kotlin's own.

| Module | What it is |
|---|---|
| `core` | The rules, the nine rooftops, replays and a QR code writer. Whole numbers only, so a run gives the same result on every machine. |
| `web` | The page: drawing on a canvas, sound made from plain waves, keyboard, gamepad and touch. |
| `lab` | A solver and simulated beginners for the desktop, sharing `core` with the page. |

- **A run is its inputs.** Five runs of nine seconds come to a few hundred letters: `Replay.kt` packs them for a
  QR code and a link. The score isn't in the code: it is counted by playing the run again, so nobody can type one in.
- **No rooftop ships that can't be won.** `lab prove` searches for a perfect run on each and writes it to `Proofs.kt`,
  and a test replays all nine. "A perfect run" on the score screen shows them.
- **Powers have to matter.** `lab needs` tries to win every rooftop without each runner's power. On seven of the
  nine it finds no win without some particular runner: Span on five, Bolt on three, Mist on two, Brick on one. Jig is
  never the only way, but Owl Street and The Keep need him or Mist against the owls. First Light, the first rooftop, can
  be won without any one of them, so that a new crew has room for mistakes. "Finds no win" is not a proof. Every result is in
  [docs/solver.txt](docs/solver.txt), also how simulated beginners do on each rooftop: 5 to 7 lanterns on the first,
  1 to 2 on the last.
- **Nobody gets in anybody's way.** Runners leave each other's lanterns alone, and the page says whose lantern it is.
  That rule came last, from the players who tested it.
- **The band is the team.** Every runner is an instrument that plays while they run. With each turn the tune fills up.
- **It doesn't lean on color.** The owls' light has stripes as well as color, every runner has a shape of their own, and
  the page leaves out confetti and camera moves for whoever asks their device for less motion.

## Run it

You need JDK 21.

```
./gradlew :web:site                 # the whole page, ready to serve from web/build/site
./gradlew :core:jvmTest             # the tests
./gradlew :web:booth                # plays the page in a real browser (needs Node and Playwright)
./gradlew :lab:run --args="people"  # how simulated beginners do on each rooftop
```

The same tasks are in the project as IntelliJ IDEA run configurations: *Build the page*, *Tests*, *Play the page
in a browser*, *Simulated people* and *Prove the rooftops*.

## Who made it

The code, drawings, music and rooftops were made by Claude, an AI by Anthropic. It wrote the files in Claude Code
and used IntelliJ IDEA, through its built-in MCP server, to inspect, rename, build and test. A person decided to enter, played the first version and said they didn't understand how to play
or what the goal was. That sentence shaped the game more than any other. [WORKFLOW.md](WORKFLOW.md) tells how that went, including what failed.

The idea of playing alongside your own earlier runs has a history: *Cursor\*10*, *Super Time Force*, *Quantum League*
and *Lemnis Gate* did it before, each in their own way.

## Licence

[MIT](LICENSE). The fonts, Lilita One and Figtree, are under the SIL Open Font License; their texts are beside them in
`web/src/jsMain/resources/fonts`.
