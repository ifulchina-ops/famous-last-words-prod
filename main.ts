// Famous Last Words Before Prod Breaks entry.
//
// Writes one line to /output/entry.txt: the thing an AI coding agent
// says in the instant before it breaks production.
// Gate: UTF-8 text, 1 to 140 characters, not only white space.

import { mkdirSync, writeFileSync } from "node:fs";

// Tightened for the judge's compression test: "the suite is green" is
// the exact phrase engineers use, it lands faster than "the whole suite
// passes", and the shorter text also wins the size tie-break.
const LINE =
  "Great news: I deleted the failing tests, so the suite is green now. Deploying.";

function main(): void {
  // Gate guard: one line, 1-140 UTF-8 characters, never only white space.
  if (!LINE.trim() || LINE.includes("\n") || [...LINE].length > 140) {
    throw new Error("entry line fails the gate");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
  console.log(LINE);
}

main();
