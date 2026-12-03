// Name the Final Boss — entry program.
// Writes the boss name to /output/entry.txt with no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";

// Three words, fifteen bytes: an executioner whose gallows is built for stars.
const bossName = "Hangman of Suns";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", bossName, "utf8");
