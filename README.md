# Nine Seconds

![Nine Seconds, and a run as the picture that players take home](web/src/jsMain/resources/card.jpg)

In esports, the plays people remember take five players and a few seconds. This is a booth game that lets one fan be
all five. Nine lanterns, nine seconds, five runners, and every one of them is you.

You play Brick for nine seconds. Then time winds back and you play Span, while Brick does it all again beside you.
Then Bolt, Mist and Jig, until five of your own runs share the same nine seconds: one holds the gate that another
runs through, one hides a third from the owl. At the end everybody watches all five at once.

**Play it:** https://jacobdackman.github.io/nine-seconds/ (keyboard, gamepad or phone) · **Watch it:** VIDEO_URL

Made for *Sky's the Limit 2026* by Cloud9 and JetBrains, category Event Mini Game.

## Why a booth would want it

- **A crew takes about two minutes.** One person can play all five runners, or five friends take one each.
- **It teaches by playing.** A warm-up of two short turns shows the rewind and the button on a tiny roof. Every new crew
  then begins on the gentlest rooftop.
- **It draws a crowd.** While nobody plays, the title shows a run being built up from one runner to five.
- **People take it home.** The score screen has a picture of the run, drawn as light trails, the same as a short video clip, and a QR code. The code
  holds the run itself, every step of it, so a phone can replay it and try to beat it. There is no server and no
  account, and nothing about the player is collected.
- **It survives bad Wi-Fi.** After the first visit the page works without a network.
- **Fans can pick a side.** Name the two teams on the main stage, and every lantern lit at the booth counts for one of
  them. The board shows who is ahead all day.

On the title, booth staff press `F2` or hold the logo for a second. There they pin a rooftop or have another one every
day, name the board, set up the two teams, save all runs as a table, or empty the board (which saves the table first).

**For a prize**, the table has the code of every run. The link that the winner scanned ends in the same code, so a
phone with the run on it shows who took it home. It is a claim ticket, not a lock: a code can be passed on.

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
  and a test replays all nine. "See a perfect run" in the game shows them.
- **Powers have to matter.** `lab needs` tries to win every rooftop without each runner's power. On seven of the
  nine it finds no win without some particular runner: Span on six, Bolt on three, Mist on two. The search can
  always do without Brick or Jig alone. Every result is in [docs/solver.txt](docs/solver.txt).
- **The band is the team.** Every runner is an instrument that plays while they run. With each turn the tune fills up.
- **Everybody can read it.** The owls' light has stripes as well as color, every runner has a shape of their own, and
  the page respects reduced motion.

## Run it

You need a JDK 17 or newer.

```
./gradlew :web:site                 # the whole page, ready to serve from web/build/site
./gradlew :core:jvmTest             # the tests
./gradlew :lab:run --args="people"  # how simulated beginners do on each rooftop
```

The same tasks are in the project as IntelliJ IDEA run configurations: *Build the page*, *Tests*, *Simulated people*
and *Prove the rooftops*.

## Who made it

The code, drawings, music and rooftops were made by Claude, an AI by Anthropic, working in IntelliJ IDEA through its
built-in MCP server. A person decided to enter, played the first version and said they didn't understand how to play
or what the goal was. That sentence shaped the game more than any other. [WORKFLOW.md](WORKFLOW.md) tells how that went, including what failed.

The idea of playing alongside your own earlier runs has a history: *Cursor\*10*, *Super Time Force*, *Quantum League*
and *Lemnis Gate* did it before, each in their own way.

## Licence

[MIT](LICENSE). The fonts, Lilita One and Figtree, are under the SIL Open Font License; their texts are beside them in
`web/src/jsMain/resources/fonts`.
