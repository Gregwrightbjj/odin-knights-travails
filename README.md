# Project 18 · Knights Travails

Imagine your knight starts in one corner of a chessboard and wants to reach a square three columns right and three rows up in as few jumps as possible. Every jump makes an L. Two jumps are enough to get there. You’ll write a program that finds a shortest route and lists every stop, from the starting square to the goal.

**Project walkthrough** · [Full guide in Full_Stack](https://github.com/Gregwrightbjj/Full_Stack/blob/main/PROJECT_CHEAT_SHEETS/odin-knights-travails.md)

## Run the checks

Open the repo folder in Ubuntu WSL with Node.js available. The project uses Node’s built-in tools.

```bash
# Run the checks and print an example route.
node main.mjs
```

Expect **All knight route checks passed.** The example from `[3, 3]` to `[4, 3]` prints three moves and four squares. Three moves means three jumps. The list also shows where the knight started. A different shortest route is valid if every jump follows the rules.

| File | Job |
| --- | --- |
| `knight-moves.mjs` | Finds legal jumps, searches one move at a time, and returns the full shortest route. |
| `main.mjs` | Checks the endpoints, legal jumps, and expected move counts, then prints a sample route. |

## What you just did

You built a route finder that returns the stops in order. The checks confirm both endpoints, every legal jump, and the minimum move count for the example trips.

[Odin’s Knights Travails assignment](https://www.theodinproject.com/lessons/javascript-knights-travails)