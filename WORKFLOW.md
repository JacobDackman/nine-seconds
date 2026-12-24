# How Nine Seconds was made

One AI agent, one IDE without a window, one person who tells the truth, and a row of players who had never seen the game.

| Who | What they did |
|---|---|
| **Claude Code** (Claude Opus 5.6) | Idea, rules, code, drawings, music, rooftops, tests |
| **IntelliJ IDEA 2026.3.2**, open-source build | Inspections, call trees, renames, builds and test runs, through its built-in MCP server |
| **A solver** the agent wrote | Proves that every rooftop can be won, and says who is needed for it |
| **Fresh AI players**, two at a time | Play from the screen alone and write down where they got lost |
| **A person** | Decides to enter, plays, says what a machine doesn't |

## 1. An IDE as a second opinion

The agent worked in a Linux container without a screen. IntelliJ IDEA runs there too:

```
idea mcpServer --port=64342 --invocation-mode=direct --project=nine
```

The agent wrote files directly and then asked the IDE what it thought of them. A compiler says whether code runs. The
IDE says what is left over: a parameter nobody reads, a `!!` on something that can't be null, an import nothing uses any
more. It answered who calls what before something was moved, and renamed things in all places at once. The calls are in
[docs/intellij-calls.jsonl](docs/intellij-calls.jsonl), the failed ones too. The project opens in IntelliJ with its
run configurations, which are in `.idea`.

![The same project in the IDE's window, on a pretend screen: who calls `bestMoment`, a name the IDE gave it a few minutes before, and all 20 tests passing.](docs/intellij.png)

**What to know if you try this.** When files change behind the IDE's back, its answers can be about the past. After one
large change it reported 17 errors in code that compiled. A build through the IDE made it read the files again,
and all 17 were gone. So: edit, build *in the IDE*, then inspect. And it can be wrong: it wanted a variable to be a
constant that a listener changes.

## 2. A solver that asks unkind questions

The rules use whole numbers only, so a run is the same on every machine and can be stored as its inputs. That made a
solver cheap: about 38,000 tries per rooftop until five runners light all nine lanterns without being caught.

It then answered a question nobody likes to ask of their own level design: *does it need the team at all?* `lab needs`
tries to win each rooftop with one power taken away. On the first rooftops the answer was often no. They were
redrawn, and the rules changed: a runner who is caught now loses their lanterns until a later runner saves them.
Now seven of the nine can't be won without at least one particular runner. The solver also says that Bolt and Mist
are never the one who is missing: for something that plays this precisely they save time, not the run.

Every rooftop has its winning run in the code, and a test plays all nine again. When a rule changes, old proofs
fail, and a rooftop can't ship until it is proven again. That happened five times.

## 3. Everything passed, and nobody understood it

Less than an hour after the first commit there was a full game: rules, sound, scores, QR codes, tests. Then the person played it, and said they
didn't understand how to play or what the goal was.

They were right, and no test could have said it. The title explained the game in three pictures with captions, and
it then dropped the player on a full rooftop with an instruction line. The agent knew the rules, so to the agent the
explanation was clear.

![Above, the title and first turn that nobody understood. Below, what replaced them.](docs/before-and-after.jpg)

*Above: before. Below: after.*

The captions went. The title now plays the idea: one runner, then two, then five, all in the same nine seconds. The
first ten seconds are a warm-up with two lanterns on each side of a gap that one runner can't manage. Time winds
back, and the second runner crosses while the first does it all again. The person hasn't been told a word about the new version,
so that they can test it honestly.

## 4. Players who know nothing

Explaining the game to a tester ruins the tester. So every round used two new AI players, one at a desktop and one on
a phone, with a screen, buttons and no explanation. They played, thought aloud, and graded from 1 to 5.
Everything on their lists was dealt with before the next pair came.

| | Understood it | Fun | Looks | Would play again | Would share it |
|---|---|---|---|---|---|
| Pair 1, desktop / phone | 4.2 / 3.2 | 4.2 / 4.2 | 4.6 / 4.6 | 3.7 / 3.6 | 3.8 / 3.7 |
| Pair 2 | 4.2 / 3.7 | 4.6 / 4.2 | 4.7 / 4.5 | 4.5 / 4.3 | 4.3 / 3.8 |
| Pair 3 | 4.2 / 4.0 | 4.4 / 4.3 | 4.6 / 4.7 | 4.3 / 4.4 | 4.2 / 4.1 |

What they changed:

- **Pair 1** didn't notice being caught, and didn't know what the button was for. Now the next card says
  who was caught and what it cost, and the warm-up needs the button.
- **Pair 2** pressed the button and nothing happened, without a reason. Now the runner says why: *No gap here. Too far
  from an owl.* Fog and dummies got a dial that shows how long they last. Rescues are announced.
- **Pair 3** wanted to repair one runner without starting over. Now every runner may take their turn again once.

**What this can't tell.** The game's clock stood still while the AI players were thinking, because they are slower than
people. So they say whether the game is clear, and nothing about whether nine seconds feel too short. Only people can
say that. Grades by AI players also run friendly, so the lists mattered more than the numbers.

## 5. What we would do again

1. Write a solver early, and ask it what the level design is worth.
2. Ask for the tester's words and not for their grade.
3. Use each newcomer once.
4. Let the IDE look at code the agent believes is finished.
5. When a person says they don't get it, take the explanation out and let them do it instead.
