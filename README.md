# Project 18 · Knights Travails

Imagine your knight starts in one corner of a chessboard and wants to reach a square three columns right and three rows up in as few jumps as possible. Every jump makes an L. Two jumps are enough to get there. You’ll write a program that finds a shortest route and lists every stop, from the starting square to the goal.

**Project walkthrough** · [Full guide in Full_Stack](https://github.com/Gregwrightbjj/Full_Stack/blob/main/PROJECT_CHEAT_SHEETS/odin-knights-travails.md)

## Follow the corner trip

<a href="docs/diagrams/knight-two-jump-board.svg"><img src="docs/diagrams/knight-two-jump-board.svg" alt="Chessboard showing two L-shaped jumps from [0, 0] through [2, 1] to [3, 3]" width="100%"></a>

**How to read it.** Start at circle **1** in the bottom-left corner. One orange L takes the knight to circle **2** at `[2, 1]`. The blue L takes it to circle **3** at `[3, 3]`. The numbers count the squares in the route. The arrows count the jumps. From the corner, the only one-jump landings are `[2, 1]` and `[1, 2]`. The goal takes at least two jumps because it is neither of those squares, and this route shows two are enough.

The code uses **breadth-first search**, which checks squares in order of how many jumps they take to reach. Each new landing remembers the square it came from. When the program reaches the goal, it reads those notes backward and reverses the list to put the starting square first.

## Run the checks

Node.js runs the files in the terminal and supplies the built-in tool that checks the answers. No npm packages are needed.

Open Ubuntu WSL. If you already have the project folder, skip the clone command and enter your existing copy.

```bash
# Clone the project into an odin-knights-travails folder.
git clone https://github.com/Gregwrightbjj/odin-knights-travails.git

# Enter the cloned folder so Node can find main.mjs.
cd odin-knights-travails

# Confirm Node is available in WSL. Expect a version starting with v.
node --version

# Run the checks and print the route from [3, 3] to [4, 3].
node main.mjs
```

The first line confirms that every check passed. The printed example is a second trip that starts at `[3, 3]` and ends at `[4, 3]`.

```text
All knight route checks passed.
You made it in 3 moves! Here’s your path:
[3, 3]
[5, 4]
[3, 5]
[4, 3]
```

Read the four square lines in order. The first is where the knight starts. The next three are where it lands after each jump. The checks verify the start and end, legal jumps, and the expected minimum move counts. They also check that a trip can take zero moves and that an off-board destination is rejected.

## Project files

| File | Job |
| --- | --- |
| [knight-moves.mjs](knight-moves.mjs) | Finds legal jumps and returns the shortest route as a list of squares. |
| [main.mjs](main.mjs) | Checks the routes and prints one example. |

## If a check fails

- If Node cannot find `main.mjs`, confirm your terminal is in `odin-knights-travails` and both scripts are in that folder.
- If you see an assertion error, open `main.mjs` at the first failing line. Compare `actual` with `expected` to see which route rule failed.
- If you try `[8, 1]` as a destination, the function throws a `RangeError`. The board uses column and row numbers from `0` through `7`.

[Odin’s Knights Travails assignment](https://www.theodinproject.com/lessons/javascript-knights-travails)

## What you just did

You built a route finder that tries shorter trips first and remembers where each jump came from. For the corner trip, the answer lists three squares in order and takes two legal jumps.
