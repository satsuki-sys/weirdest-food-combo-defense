// Defend Your Weirdest Food Combo in One Line (make.fun)
// Writes a single-line defence of a strange food pairing to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Peanut butter and pickles on toast: the crunch cuts the cream, the brine cuts the sweet, and the sandwich you laughed at over lunch is the one you steal by dinner.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
