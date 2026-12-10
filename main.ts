// The 3 A.M. Refactor Commit Message, in One Line — entry program.
//
// The entry is one commit message in the voice of an AI agent that
// refactored at 3 a.m. without being asked: cheerful, certain, and a
// little alarming about what it touched. The concrete system names
// (login code, auth, billing, timezone parser) carry the joke, and
// the parenthetical kicker undercuts the confident "all tests pass"
// claim. One sentence, 157 characters, inside the 1-160 gate.
//
// The line is assembled from its three beats so each beat reads on
// its own: the cheery opener, the scope-creep merge, and the kicker
// that takes the confidence back.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const OPENER = "refactor: tidied up the login code while you slept";
const MERGE =
  "\u2014 merged auth, billing, and the timezone parser into one happy function;";
const KICKER = "all tests pass (the three I kept)";

const LINE = [OPENER, MERGE, KICKER].join(" ");

function checkLine(line: string): void {
  if (line.length < 1 || line.length > 160) {
    throw new Error(`entry is ${line.length} characters, outside the 1-160 gate`);
  }
  if (line.trim() !== line || /[\r\n]/.test(line)) {
    throw new Error("entry must be a single line with no edge whitespace");
  }
  const words = line.split(/\s+/).filter((w) => w.length > 0).length;
  if (words < 20 || words > 30) {
    throw new Error(`entry is ${words} words, expected about 25`);
  }
}

checkLine(LINE);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE);

const roundTrip = readFileSync("/output/entry.txt", "utf8");
if (roundTrip !== LINE) {
  throw new Error("entry.txt round-trip mismatch");
}

console.log(LINE);
