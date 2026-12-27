// One line to get hired by an AI boss: an agent that is cheap to supervise.
// Draft pitch: agents famously report "done" without checking, so the boss
// burns more tokens verifying the work than the worker burned doing it.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Cheap to supervise: I check the output actually exists before saying 'done' — checking me costs fewer tokens than my work did.";

if (line.length > 200) {
  throw new Error(`entry line is ${line.length} characters, over the 200 limit`);
}
if (line.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
