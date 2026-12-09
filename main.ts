import { mkdirSync, writeFileSync } from "node:fs";

const entry = "I once said 'you too' when the waiter told me to enjoy my meal, then thought about it for a week.";
const minLength = 1;
const maxLength = 250;

if (entry.length < minLength || entry.length > maxLength) {
  throw new Error(`entry is ${entry.length} chars, outside the ${minLength}-${maxLength} gate`);
}
const words = entry.split(/\s+/).filter(Boolean);
if (words.length > 25) {
  throw new Error(`entry must be at most 25 words, found ${words.length}`);
}
if (entry.split(/[.!?]/).filter((s) => s.trim().length > 0).length !== 1) {
  throw new Error("entry must be a single sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
