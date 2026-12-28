## What it is

In esports, the plays people remember take five players and a few seconds. This booth game lets one fan be all five.

You run as Brick for nine seconds. Then time winds back, and you run as Span while Brick does it all again beside you. Then Bolt, Mist and Jig. Brick's weight on a plate keeps a gate open for the ones who come later. Span's bridge is there for everybody. If an owl sees a runner, the lanterns they lit go out, but a later runner can still save them. You make a plan with people you haven't been yet.

After the fifth turn, everybody watches all five at once.

## Why it belongs in a booth

- **It is about the main stage.** On a Cloud9 match day, staff type in the two teams that play. Between maps their fans light lanterns for them, and the board on the booth's screen shows which side is ahead. The best run of each crew on each rooftop counts, so many fans beat one who never stops. The picture a fan posts says whom they played for: *Spicy Marmots for Comets*. The game carries no team's logo, because the rules reserve those.
- **A crew takes about two minutes, plus the planning.** The clock waits while they talk. One person plays all five, or five friends take one runner each and pass the controller.
- **It teaches by playing.** Two short warm-up turns show the rewind and the button. Every new crew then begins on the gentlest of nine rooftops, where simulated beginners light five to seven lanterns. Until a crew has lit all nine once, time slows down whenever their runner stands still, so there is time to think.
- **It gives the queue something to watch.** The title builds a run up from one runner to five. The replay slows down for the ninth lantern, or, for a crew that doesn't get there, for whoever saved or carried whom. On an upright screen the board stands below the rooftop, and the crew that plays climbs it turn by turn.
- **Fans take it home.** The score comes with a QR code, and the code is the run itself. Scan it, and your own phone plays the run, draws it as a picture made of light and films a short clip to post, beside a button that says *Beat it*.
- **It is easy to run.** Gamepad, touch or keyboard, on a wide screen or an upright one. No accounts, no server, nothing collected, and after the first visit the booth doesn't need the Wi-Fi. Staff can pin a rooftop, name the board, lock their panel, and save all runs as a table for a prize draw.

## How it is built

Kotlin everywhere, no game engine. The rules use whole numbers only, so a run gives the same result on every machine and can be stored as its inputs. That one decision pays for a lot: runs that fit in a QR code, scores that are counted by playing the run again and never typed in, instant rewinds, and a solver.

The solver tries thousands of runs on each rooftop until it has one that wins. All nine winning runs are in the code, a test plays them, and *A perfect run* shows them in the game. It also tries to win without each runner's power: on seven of the nine rooftops it finds no win without some particular runner.

Drawings, sound and music are made in code while the page runs. Every runner is an instrument, so the band is complete only when the team is. The whole game is about 700 KB, and less than 200 KB over the network.

## How AI and JetBrains tools were used

Claude, an AI agent, wrote the game in Claude Code and used **IntelliJ IDEA 2026.3.2** through its built-in MCP server for a second opinion: inspections, call hierarchies, renames, builds and test runs. On the first day the compiler was content with the code, and the IDE wasn't: it listed a function and two key codes that nothing used any more, and [the next commit](https://github.com/JacobDackman/nine-seconds/commit/edc18b4) took them out. The log of those calls is in the repository.

The two most useful moments were failures.

**Everything passed, and nobody understood it.** The first version had rules, sound, scores and tests, all green. Then a person played it and said they didn't understand how to play or what the goal was. The explanations came out, and a warm-up that you learn by playing went in. After that, AI players who knew nothing about the game went through it, two at a time, and what tripped them up was fixed before the next pair came. When the person played again, they got the lanterns and the bridge, and said the rest went by too quickly. No AI player could have said that: the clock stood still while they were thinking. Now it slows down for newcomers.

**The solver was wrong, and we believed it.** It said that two of the five runners are never needed. An independent AI auditor looked at the winning runs and noticed that one of them, Bolt, never once pressed his button. One comparison in the solver was wrong. It got fixed, three rooftops were redrawn, and now it finds no win without Bolt on three of the nine.

A later auditor played with nothing but a gamepad, and the page froze at the score. As far as we can tell, everybody before had touched a key or the screen first. Now a test plays the built page in a real browser the way a booth uses it, on ten screen sizes.

The whole story, with before and after: https://github.com/JacobDackman/nine-seconds/blob/main/WORKFLOW.md

## What's next

A rooftop editor for booth staff that lets the solver check a new rooftop before anybody plays it.

Playing beside your own earlier runs has a history: *Cursor\*10*, *Super Time Force*, *Quantum League* and *Lemnis Gate* did it before, each in their own way. What we added is a whole team in a few minutes, made to be watched, with the run in the code.
