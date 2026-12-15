// Odin Step 2 — A knight can jump in eight directions.
// Each pair is [change in x, change in y]. A minus sign goes left or down.
const OFFSETS = [
    [2, 1], [1, 2], [-1, 2], [-2, 1],
    [-2, -1], [-1, -2], [1, -2], [2, -1],
];

function isOnBoard(square) {
    return Array.isArray(square)
        && square.length === 2
        && [square[0], square[1]].every((n) => Number.isInteger(n) && n >= 0 && n < 8);
}

// Odin Step 3 — Generate neighbors only when we need them.
function legalMoves([x, y]) {
    return OFFSETS
        .map(([dx, dy]) => [x + dx, y + dy])
        .filter(isOnBoard);
}

// Fresh arrays such as [2, 1] can describe the same square.
// The string "2,1" gives those arrays the same name in the Set.
const keyFor = ([x, y]) => `${x},${y}`;

// Odin Step 5 — Follow the remembered links backward, then reverse the route.
function buildPath(entry) {
    const path = [];
    for (let current = entry; current !== null; current = current.previous) {
        path.push(current.square);
    }
    return path.reverse();
}

export function knightMoves(start, end) {
    if (!isOnBoard(start) || !isOnBoard(end)) {
        throw new RangeError("Use [x, y] coordinates from 0 to 7.");
    }

    const first = { square: [...start], previous: null };
    const queue = [first];
    const seen = new Set([keyFor(start)]);
    const target = keyFor(end);

    // Odin Step 4 — Read the oldest entry first. Advance the index instead
    // of shifting the entire array. New entries go at the back.
    for (let front = 0; front < queue.length; front++) {
        const current = queue[front];
        if (keyFor(current.square) === target) return buildPath(current);

        for (const next of legalMoves(current.square)) {
            const key = keyFor(next);
            if (seen.has(key)) continue;

            // Mark a square as soon as it joins the line. If another route finds
            // it later, the first route already reached it in as few moves.
            seen.add(key);
            queue.push({ square: next, previous: current });
        }
    }

    // Every square on this board is reachable. This catches a broken search.
    throw new Error("No route found.");
}