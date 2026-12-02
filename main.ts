// The Alarm Clock's Funniest Excuse — make.fun entry (program/v1).
// Writes the clock's one-line excuse to /output/entry.txt.
// Deterministic, offline, stdlib-only: the line is a fixed string.
import { mkdirSync, writeFileSync } from "node:fs";

// The excuse, spoken by the clock itself. The twist: the alarm clock
// pressed snooze on *itself* — the one job it had, it dodged like its owner.
const LINE = "I hit snooze on myself. Even I need five more minutes.";

// Gate guard: the line must be a single line of 1-100 characters.
if (LINE.length < 1 || LINE.length > 100 || LINE.includes("\n")) {
  throw new Error("excuse line violates the 1-100 char single-line gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
