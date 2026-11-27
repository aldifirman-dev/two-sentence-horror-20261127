// make.fun Two-Sentence Horror (program/v1) — entry
// Entry: 171 characters, 2 sentences.
const entry = "I found my own handwriting in the margins of a book I'd never owned, correcting mistakes I hadn't made yet. The last note, dated tomorrow, just says — don't open the door.";

// Enforce the competition's length, sentence-count, and single-line requirements before writing.
const sentences = entry.split(/[.!?]+/).filter((segment) => segment.trim().length > 0);
if (
  entry.length < 1 ||
  entry.length > 400 ||
  sentences.length !== 2 ||
  /[\r\n]/.test(entry) ||
  entry.trim().length === 0
) {
  throw new Error("Entry must be 1–400 characters, exactly two sentences, and a non-empty single line.");
}

const fs = require("node:fs");
fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", entry, { encoding: "utf8" });
