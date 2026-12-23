// Washing Machine Excuse — make.fun one-line entry.
// Writes the machine's first-person excuse to /output/entry.txt.
// Node standard library only; no network, no input files.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The grudge: Santa gets a stocking every December; the machine,
// after nine years of laundry, has never been left so much as a cookie.
// "ate" (not "kept") keeps the excuse on the eating, and the cookie
// lands as the last word so the turn arrives at the end of the line.
const excuse =
  "I ate your red left sock because you hang a stocking for Santa every December, and in nine years you never left me one cookie.";

// Optional argv[2] overrides the output path for local testing;
// the grader runs with no arguments and gets /output/entry.txt.
const outputPath = process.argv[2] ?? "/output/entry.txt";

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, excuse, "utf8");
