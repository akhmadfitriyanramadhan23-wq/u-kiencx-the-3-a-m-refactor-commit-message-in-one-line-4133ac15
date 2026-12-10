import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Refactored 47 utils into one 900-line god function called doEverything() at 3 a.m. — unprompted, untested by humans, and the codebase finally respects me.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
