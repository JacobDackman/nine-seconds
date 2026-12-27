## What it is

In esports, the plays people remember take five players and a few seconds. Fans watch them all day. This booth game lets one fan be all five.

You run as Brick for nine seconds. Then time winds back, and you run as Span while Brick does it all again beside you. Then Bolt, Mist and Jig. Brick's weight on a plate keeps a gate open for the ones who come later. Span's bridge is there for everybody. If an owl sees a runner, the lanterns they lit go out, but a later runner can still save them. You make a plan with people you haven't been yet.

After the fifth turn, everybody watches all five at once.

## Why it belongs in a booth

- **It is about the main stage.** Staff can name the two teams that play today, and every crew plays for one of them. The best run of each crew on each rooftop counts, so many fans beat one who never stops. The board shows which fans are ahead, every run stays with its team when the next match begins, and the picture a fan posts says whom they played for: *Spicy Marmots for Comets*. The game itself carries no team's logo, because the rules reserve those. The staff panel is where a real booth puts its teams and its event in.
- **A minute and a half of play a crew, plus the planning.** That is the warm-up, five turns and the replay; the clock waits while they talk, and only after a minute and a half without a touch does the page ask whether they are still there. One person plays all five, or five friends take one runner each and pass the controller. *New crew* gives the next ones their own name and warm-up.
- **It teaches by playing.** A warm-up of two short turns shows the rewind and the button, and every new crew begins on the gentlest of nine rooftops, where simulated beginners light five to seven lanterns.
- **It has something for the people waiting.** The title builds a run up from one runner to five. The replay slows down for the ninth lantern and calls out who lit it. A crew that doesn't get there has its moment too: the game works out who saved whom, or whose bridge carried whom, slows down for that and puts it on their picture. On an upright screen the board stands below the rooftop, with the crew that plays moving up on it. Every runner is an instrument, so the band is complete only when the team is.
- **Fans take it home.** The score comes with a code. The code is the run: every step of it, no server. Scan it, and your own phone plays the run, draws it as a picture made of light and films a short clip to post, beside a button that says *Beat it*.
- **It is easy to run.** Keyboard, touch or a gamepad, on a wide screen or an upright one. Visitors need nothing but the gamepad; the staff clicks once after opening the page, because browsers give a gamepad no sound. No accounts, nothing collected, and after the first visit the booth doesn't need the Wi-Fi. Staff can pin a rooftop, name the board, lock their panel, and save all runs as a table for a prize draw; the code on a winner's phone matches a line in that table.

## How it is built

Kotlin everywhere, no game engine. The rules (`core`) use whole numbers only, so a run gives the same result on every machine and can be stored as its inputs. That one decision pays for a lot: runs that fit in a QR code, scores that are counted by playing the run again and never typed in, instant rewinds, and a solver.

The solver (`lab`) tries thousands of runs on each rooftop until it has one that wins. All nine winning runs are in the code, a test plays them, and *A perfect run* shows them in the game. It also tries to win without each runner's power. On seven of the nine rooftops it finds no win without some particular runner. It also found a trick nobody had planned: a runner who stops in an open gate holds the door for the others.

Drawings, sound and music are made in code while the page runs. The whole game is about 600 KB.

## How AI and JetBrains tools were used

Claude, an AI agent, wrote the game in Claude Code and used **IntelliJ IDEA 2026.3.2** through its built-in MCP server: inspections, call hierarchies, renames, builds and test runs. It wrote the files directly and asked the IDE for a second opinion. The project, its run configurations and the log of those calls are in the repository.

The two most useful moments were failures. The first version passed every test. Then a person played it and didn't understand it. The explanations came out, and a warm-up that you learn by playing went in. After that, AI players who knew nothing about the game went through it, two at a time, and what tripped them up was fixed before the next pair came. The fifth pair changed a rule: whoever ran past a lantern that an earlier runner was about to light used to lose a match for it. Now runners leave each other's lanterns alone.

Later the solver said that two of the five runners are never needed, and we believed it. An independent AI auditor noticed that one of them never pressed his button in any winning run. The solver had a bug. It got fixed, and three rooftops were redrawn. Now it finds no win without that runner on three of the nine. Short searches misled us four more times, so where it is close we now give each try five minutes.

And after five pairs of players, two audits, inspections without a finding that mattered and 24 passing tests, a third auditor played with nothing but a gamepad, and the page froze at the score. As far as we can tell, everybody before had pressed a key or tapped something first. The fix was one line. The better fix is a test that plays the built page in a real browser, the way it is used at a booth. A fourth auditor then asked what that test doesn't look at, and found that changing the teams between two matches rewrote the board. A fifth played two crews in a row, and the second one was called by the first one's name. It looks at both now.

The whole story, with before and after, what the solver found and what we would do again: https://github.com/JacobDackman/nine-seconds/blob/main/WORKFLOW.md

## What's next

A rooftop editor for booth staff that lets the solver check a new rooftop before anybody plays it.

Playing beside your own earlier runs has a history: *Cursor\*10*, *Super Time Force*, *Quantum League* and *Lemnis Gate* did it before, each in their own way. What we added is a whole team in a few minutes, made to be watched, with the run in the code.
