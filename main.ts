// Pitch a Game in One Line
// make.fun competition: u-shino-pitch-a-game-in-one-line-a0014c57
//
// A game pitch in one line. The hook is the reversal: the dragon is
// retired, the job is a food truck, and every customer is a knight
// the dragon chose not to eat. Cozy on the surface, with a predator
// running the till underneath it, and a five-star review from every
// knight who survived lunch.

const ENTRY =
  "A cozy game where you play a retired dragon running a food truck, and every customer is a knight you decided not to eat.";

// The gate for this bounty is 1 to 140 characters of UTF-8 text, not
// only whitespace, and the entry must stay one line. Refuse to write
// an entry that cannot pass it.
if (ENTRY.length < 1 || ENTRY.length > 140 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${ENTRY.length} characters, outside the 1-140 gate`);
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}

import { mkdirSync, writeFileSync } from "node:fs";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(ENTRY);
