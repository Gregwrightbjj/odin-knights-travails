import assert from "node:assert/strict";
import { knightMoves } from "./knight-moves.mjs";

// Odin Step 1 — Decide what a correct route should look like first.
// Both examples include the starting square. One jump visits two squares.
assert.deepEqual(knightMoves([0, 0], [1, 2]), [[0, 0], [1, 2]]);
assert.deepEqual(knightMoves([3, 3], [3, 3]), [[3, 3]]);

// Check an answer even when there are several equally short routes.
function checkRoute(start, end, expectedMoves) {
    const route = knightMoves(start, end);
    assert.deepEqual(route[0], start);
    assert.deepEqual(route.at(-1), end);
    assert.equal(route.length - 1, expectedMoves);

    for (const square of route) {
        assert.ok(square.every((n) => Number.isInteger(n) && n >= 0 && n < 8));
    }

    // A legal jump changes one coordinate by 1 and the other by 2.
    // Absolute value lets us check left and down the same way as right and up.
    for (let i = 1; i < route.length; i++) {
        const [x, y] = route[i - 1];
        const [nextX, nextY] = route[i];
        const distances = [Math.abs(nextX - x), Math.abs(nextY - y)].sort((a, b) => a - b);
        assert.deepEqual(distances, [1, 2]);
    }
}

checkRoute([0, 0], [3, 3], 2);
checkRoute([3, 3], [0, 0], 2);
checkRoute([0, 0], [7, 7], 6);
checkRoute([3, 3], [4, 3], 3);
assert.throws(() => knightMoves([0, 0], [8, 1]), RangeError);
console.log("All knight route checks passed.");

// Odin Step 5 — Show the move count and every landing in order.
const route = knightMoves([3, 3], [4, 3]);
console.log(`You made it in ${route.length - 1} moves! Here’s your path:`);
for (const [x, y] of route) console.log(`[${x}, ${y}]`);