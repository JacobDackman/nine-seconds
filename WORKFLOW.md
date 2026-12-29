# How Nine Seconds was made

One AI agent, one IDE without a window, one person who tells the truth, and a row of players who had never seen the
game.

**In short**

- Every test was green when a person played the first version and didn't understand it. The captions went, and a warm-up
  that teaches by playing came in. When the same person played again, it was too quick for them, and they had got little
  further than what the warm-up shows. Twelve AI players hadn't noticed, because their clock stood still while they
  thought. Now the first two rooftops show each runner's next step, and the clock waits for whoever stands and thinks.
- The solver said that two runners are never needed. An auditor saw that one of them never pressed his button in any
  winning run. The solver had a bug; three rooftops were redrawn.
- The fifth pair of AI players lost matches to a rule we had only explained. The rule changed, and five of the nine
  winning runs had to be found again.
- An auditor with nothing but a gamepad froze the page at the score. A test now plays the built page the way a booth does.
- IntelliJ IDEA gave a second opinion on finished code: leftovers, callers, safe renames. It can be out of date, and
  section 1 says how to notice.

| Who | What they did |
|---|---|
| **Claude Code** (Claude Opus 5.6) | Idea, rules, code, drawings, music, rooftops, tests |
| **IntelliJ IDEA 2026.3.2**, open-source build | Inspections, call trees, renames, builds and test runs, through its built-in MCP server |
| **A solver** the agent wrote | Proves that every rooftop can be won, and says who is needed for it |
| **Fresh AI players**, two at a time | Play from the screen alone and write down where they got lost |
| **Fresh AI auditors**, one at a time | Get the repository, the film and the contest's criteria, and look for what is wrong |
| **A person** | Decides to enter, plays, says what a machine doesn't |

## 1. An IDE as a second opinion

The agent worked in a Linux container without a screen. IntelliJ IDEA runs there too:

```
idea mcpServer --port=64342 --invocation-mode=direct --project=nine
```

The agent wrote files directly and then asked the IDE what it thought of them. A compiler says whether code runs. The
IDE says what is left over. At 18:04 on the first day it answered with a list, and a minute later the commit
[`edc18b4`](https://github.com/JacobDackman/nine-seconds/commit/edc18b4) took what was on it out:

```
"description": "Function \"copy\" is never used",   "lineText": "fun copy() = Track().also { t ->"
"description": "Property \"DOWN\" is never used",   "lineText": "private const val DOWN = 5"
"description": "Property \"LEFT\" is never used",   "lineText": "private const val LEFT = 9"
```

Later it showed who calls a function before its name was changed, and changed the name in all places at once. It was
asked at the end of a stretch of work and not after every line, about 60 calls in all, the last ones on the finished code. Hints
aside, its last two warnings are wrong: it says that two variables never change, and the line below changes them. The
calls are in [docs/intellij-calls.jsonl](docs/intellij-calls.jsonl), the failed ones too, except one with a mistyped setting. (Answers in the first part
of that log are cut after 600 characters. Later ones are whole.) The project opens in IntelliJ with its run
configurations, which are in `.idea`.

![The same project in the IDE's window, on a pretend screen: who calls `bestMoment`, a name the IDE gave it a few minutes before, and the 20 tests there were that evening, all passing.](docs/intellij.png)

**What to know if you try this.** When files change behind the IDE's back, its answers can be about the past. After one
large change it reported 17 errors in code that compiled (that answer is one of those the log cut short). A build through the IDE made it read the files again,
and all 17 were gone. So: edit, build *in the IDE*, then inspect. A window opened on the same project can also leave the
windowless IDE without its modules. Then it finds no problems, because it looked at no files: read `notAnalyzedReason`
before believing a clean report. And it can be wrong: it wanted a variable to be a constant that a listener changes.

## 2. A solver that asks unkind questions

The rules use whole numbers only, so a run is the same on every machine and can be stored as its inputs. That made a
solver cheap: it plays a few hundred whole runs a second on one processor core and keeps the best one in which five
runners light all nine lanterns without being caught. How each search went is in [docs/solver.txt](docs/solver.txt).

It then answered a question nobody likes to ask of their own level design: *does it need the team at all?* `lab needs`
tries to win each rooftop with one power taken away. On the first rooftops the answer was often no. They were
redrawn, and the rules changed: a runner who is caught now loses their lanterns until a later runner saves them.

**Then the solver was wrong, and we believed it.** It said that two of the five, Bolt and Mist, are never needed, and
an early version of this page explained why that was fine. An independent auditor, another AI with a fresh head and
the whole repository, looked at the nine winning runs and saw something simpler: Bolt never once presses his button.
The path planner only let him leap when that beat the best way it knew, and the best way it knew already contained the
leap. So he always stood at the edge and walked off. One comparison was wrong. With it fixed, three rooftops were
redrawn around islands that only Bolt reaches and a catwalk that only fog hides.

**Then we were too quick to believe it, four times.** This page once said that the last rooftop takes all five. A
longer search won it without Brick's button, and without Jig's. A second auditor, who wasn't told about the first,
read the log and asked the obvious question: then what are Brick and Jig for? Two more rooftops were redrawn, one for
each of them, and a search of twenty seconds agreed that each was needed. At ninety seconds, neither was.

One of those wins was a trick that nobody had planned. A gate waits for whoever stands in it, a rule from the first
hour, there so that nobody gets stuck. So one runner stood on the plate, the next stopped in the open gate and held
the door, and the first walked through after all.

Then a rule changed for a different reason (pair 5, below), and at ninety seconds a try the search said what we had
wanted to hear all along: every one of the five is needed somewhere. This time we asked again before anybody read it,
with five minutes a try. Brick's rooftop held. Jig's fell.

So this is where it stands. On seven of the nine rooftops the search finds no win without some particular runner:
Span, Bolt, Mist or Brick. Jig is never the only way. He and Mist both fool owls, and on Owl Street and The Keep a
crew needs one of the two. "Finds no win" is not a proof that there is none, only the best that four searches of
ninety seconds could do, or of five minutes where it was close.

Every rooftop has its winning run in the code, and a test plays all nine again. When a rule changes, old proofs
fail, and a rooftop can't ship until it is proven again.

The simulated beginners in `lab` found something too. On the first rooftop they lit 3.8 lanterns, and none of 140 crews
got eight. That is a poor first minute at a booth. It was redrawn, they light 5.5 now, and the rooftops were put
roughly in the order in which beginners do well on them.

## 3. Everything passed, and nobody understood it

Less than an hour after the first commit there was a full game: rules, sound, scores, QR codes, tests. Then the person
played it, and said they didn't understand how to play or what the goal was.

They were right, and no test could have said it. The title explained the game in three pictures with captions, and
it then dropped the player on a full rooftop with an instruction line. The agent knew the rules, so to the agent the
explanation was clear.

![Above, the title and first turn that nobody understood. Below, what replaced them.](docs/before-and-after.jpg)

*Above: before. Below: after.*

The captions went. The title now plays the idea: one runner, then two, then five, all in the same nine seconds. A
warm-up comes first: two short turns on a tiny roof, with lanterns on both sides of a gap that one runner can't manage. Time winds back,
and the second runner crosses while the first does it all again.

The person wasn't told a word about the new version, so that they could test it honestly. When they did, they had
understood the lanterns and the bridge, and not much beyond that. It was too quick, they said, and a newcomer needs a longer
clock to figure the game out.

They were right again, and the reason was in the code. The card between two turns could be gone after one second,
because a thumb still moving from the last turn counted as *I have read it*. And the clock ran on while somebody only
stood there and looked. Now, until a crew has lit all nine once, time runs at a quarter of its speed while their runner
stands still, the cards stay twice as long, and a restless thumb doesn't wipe them away. Nine seconds are still nine
seconds, so no rule changed, and no winning run had to be found again.

More time doesn't tell anybody what to do with it, though. The warm-up has two runners, four lanterns and one button. The
first rooftop had five runners, nine lanterns, a gate, a gap and an owl, and it began one card later. What
the person had understood was what the warm-up shows, and the rest wasn't. So the game now shows the next step there, where it is needed and in the picture, not in a text: a line
on the roof runs from one lantern to the next, with a ring where the button is wanted. The five lines fit together. Span's
bridge is on the way of Mist and Jig, and whoever follows them sees what a plan is by being in one. The second rooftop shows its
lines before the start and to whoever stops. From the third on only the places are marked, and after nine lanterns without
a line there is no help at all.

A line that can't be followed is worse than none. So a test sends 60 simulated walkers along each of them, clumsy ones
that drift off, press late and stop on the way, and wants most crews to light all nine. Even so, the players below sent us back to redraw
some of them. The person hasn't tried this version yet.

## 4. Players who know nothing

Explaining the game to a tester ruins the tester. So every round used two new AI players, one at a desktop and one on
a phone, with a screen, buttons and no explanation. They played, thought aloud, and graded from 1 to 5. The first six pairs:
What tripped them up was fixed before the next pair came.

| | Understood it | Fun | Looks | Would play again | Would share it |
|---|---|---|---|---|---|
| Pair 1, desktop / phone | 4.2 / 3.2 | 4.2 / 4.2 | 4.6 / 4.6 | 3.7 / 3.6 | 3.8 / 3.7 |
| Pair 2 | 4.2 / 3.7 | 4.6 / 4.2 | 4.7 / 4.5 | 4.5 / 4.3 | 4.3 / 3.8 |
| Pair 3 | 4.2 / 4.0 | 4.4 / 4.3 | 4.6 / 4.7 | 4.3 / 4.4 | 4.2 / 4.1 |
| Pair 4, with the new rooftops | 4.4 / 4.4 | 4.4 / 4.2 | 4.5 / 4.5 | 4.2 / 4.0 | 4.0 / 3.9 |
| Pair 5, the phone began with a scanned run | 4.0 / 3.8 | 4.0 / 4.3 | 4.5 / 4.4 | 4.0 / 4.1 | 3.5 / 3.7 |
| Pair 6, with the new rule | 4.2 / 3.9 | 4.3 / 3.8 | 4.5 / 4.4 | 4.0 / 3.6 | 3.6 / 3.3 |

What they changed:

- **Pair 1** didn't notice being caught, and didn't know what the button was for. Now the next card says
  who was caught and what it cost, and the warm-up needs the button.
- **Pair 2** pressed the button and nothing happened, without a reason. Now the runner says why: *No gap here. Too far
  from an owl.* Fog and dummies got a dial that shows how long they last. Rescues are announced.
- **Pair 3** wanted to repair one runner without starting over. Now every runner may take their turn again once.
- **Pair 4** stood at a gap and read *No gap here*, and stood behind a lantern that stayed dark. Now the hands forgive more
  and the labels are true.
- **Pair 5** gave the lowest grades since the first, and was right. Whoever ran past a lantern that an earlier runner
  was about to light lit it too soon, and lost a match for nothing. Both players of pair 4 had written the same, and we
  had answered with a label that said whose lantern it was. A label doesn't fix a rule. Now runners leave each other's
  lanterns alone. That broke five of the nine winning runs, and the solver had to find new ones. The page that a scanned
  run opens now says what the game is, too.

- **Pair 6** never burned a match on somebody else's lantern. What hurt both of them was Jig's dummy: they put it down, stayed
  where they were, and the owl looked at the dummy and at them. The game then said *An owl saw Jig!* and not why. Now
  the light that the dummy would draw shows before the button is pressed, and the card says whose dummy it was. Both also
  learned what an owl does by losing to one, so now the first turn says it beside the owl.

**Pairs 7 to 16** came after the person had said that it was too quick, within one evening. They had one question to answer: does somebody who has never seen the game light
all nine on the first two rooftops? Some turns were taken two or more times, which the game now offers by itself.

| Pair | Computer: lanterns on the first / second rooftop | Phone | What came of it |
|---|---|---|---|
| 7 | 9 / 9 | didn't get to play | |
| 8 | 9 / 9 | 9 / 9 | |
| 9, told to be impatient | 9 / 9 | 9 / 9 | |
| 10, smaller models from here on | 8 | 9 | |
| 11 | ran out of moves on the third turn | 9 / 6 | Lines for the second rooftop, and corners to wait at |
| 12 | 8 | 8 / 8 | Span builds the bridge sooner |
| 13 | 8 | 9 / 7 | Time slows down when an owl looks, and on a second try |
| 14 | 8 | 9 / 9 | The clock waits. *The drawn line does the thinking*, so the second rooftop hides it while a runner is moving |
| 15 | 8 | 9 / 6 | A bridge that no owl looks at, and a press away from the ring no longer wastes a power |
| 16 | 8 | 9 / 9, every turn at the first try | One hint about the clock in place of two that seemed to disagree |

The first five of them, a large model, lit all nine on both rooftops. Then we asked smaller models, which steer worse, and they
showed what was still hard. The smallest one, always at the computer, never got past eight. It lost the last turn, where one has to wait for
the bridge and then hurry past an owl. We don't know how many people will.

The grades don't climb from pair to pair, and we stopped expecting them to. Every pair begins from nothing, goes further
into the harder rooftops than the last one, and finds what is there. The lists got more specific, though: from *I didn't
notice I was caught* to *tell me it was my dummy*.

The whole diaries of pairs 4 to 6, wrong guesses and all, are in [docs/players](docs/players), and what is left of the later ones.

**What this can't tell.** The game's clock stood still while the AI players were thinking, because they are slower than
people. So they say whether the game is clear, and nothing about whether nine seconds feel too short. Only people can
say that, and one did (section 3). Grades by AI players also run friendly, so the lists mattered more than the numbers.

## 5. The bug that everybody missed

After five pairs of players, two audits, inspections without a finding that mattered and 24 passing tests, a third auditor played a whole game
with nothing but a gamepad. Two and a half seconds after the score appeared, the page froze for good.

```kotlin
band?.hear(poster.at(++tick))
```

This line films the clip, one tick at a time, until the last one. A browser gives a page no sound until somebody clicks or
types, and a gamepad doesn't count as either. No sound, no band. And when `band` is null, Kotlin doesn't work out what is
in the brackets, so `tick` never moved and the loop never ended. A visitor who scanned a run and tapped *Make a clip*
before anything else got the same frozen page.

As far as we can tell, everybody before had pressed a key or tapped something first. The compiler and the IDE had
nothing to say, since the line is legal, and the tests cover the rules, which were fine. The fix is one line. What we
were missing was a test at the right place: [`web/check/booth.cjs`](web/check/booth.cjs) opens the built page in a real
browser and plays from the title to the finished clip with a gamepad alone. On the old page it reports *the page hangs*.

Every auditor after that got the repaired game, this test included, and asked what it does *not* look at:

| Auditor | What they did | What broke | What the test does now |
|---|---|---|---|
| Fourth | Entered the teams of the next match | Every lantern lit for the last match moved over to the new names | Changes the teams, shuts the network off, leaves the staff panel open |
| Fifth | Played as one crew, then as the next | The second crew got the first one's name and no warm-up | Plays two crews in a row |
| Sixth | Took "the clock waits while they talk" at its word, and talked | After 45 seconds the game threw the crew out, plan and all | Sits there for two minutes |
| Seventh | Asked what a runner does who is finished early, and looked at a tall touch screen | A runner who was done but had a match left waited out the clock, and that screen had no board | Ends a turn early, and looks on ten screens for anything that lies on top of something else |

The fifth also pointed out that the replay kept its best trick, slow motion, for crews that light all nine, which most
don't. So now the game looks for something worth seeing in every run. It plays the run again with one runner's button
dead and sees which lanterns stay dark: that is how it knows that Span's bridge carried Bolt.

The eighth looked at the film the way a judge does, and saw a rescue that looked like magic: a runner lit a lantern far
away, and somebody else was safe from an owl. The reason is a rule that nothing on the screen had ever mentioned: once
all nine are lit, the owls fall asleep. Now the card says so. Filming that scene again showed one more fault: when an owl
was looking at somebody at that very moment, the game forgot to hurry on.

**Then somebody's PC found the next one.** The first teenager who played the game on a computer of their own got to the
score, pressed *Play again*, and nothing happened. None of the buttons did anything. Nine auditors, 32 AI players and
19 checks had pressed that button. The clip again: a browser can say that it is able to film and then fail when it
starts, and one failure in the wrong place stopped the page for good. We can't see that PC, so this is the cause we found by
breaking the recorder on purpose, with exactly that result, and not one we have proven. Now a clip that fails tries the next format or
goes away, and no error of any kind can stop the page. A new check breaks the recorder in three ways and plays again.

The third auditor also found sentences in these documents that weren't true. They are corrected.

## 6. What we would do again

1. Write a solver early, and ask it what the level design is worth.
2. Ask for the tester's words and not for their grade.
3. Use each newcomer once.
4. Let the IDE look at code the agent believes is finished, and a fresh auditor at claims it believes are true.
5. Test the thing people will touch, in the way they will touch it, and not only the rules underneath.
6. When a person says they don't get it, take the explanation out and let them do it instead.
7. When the testers say that all is well, look for testers who are worse at it.
