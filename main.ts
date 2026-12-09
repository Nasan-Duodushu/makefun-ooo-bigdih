// Out-of-Office One-Liner Showdown — u-bigdih-out-of-office-one-liner-showdown-a2352500
// Writes one short out-of-office auto-reply line to /output/entry.txt.
// The line: a best man, a wedding, and the rings in the wrong jacket —
// warm, specific, and exactly the sort of thing a real person would set.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Out until Monday \u2014 I'm the best man at a wedding, and the rings are in my other jacket.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Gate (competition.yaml): UTF-8 text of 1 to 120 characters, one line.
if (LINE.length < 1 || LINE.length > 120) {
  throw new Error(`entry is ${LINE.length} chars, gate needs 1-120`);
}
if (LINE.includes("\n") || LINE.trim().length === 0) {
  throw new Error("entry must be a single non-blank line");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${LINE.length} chars to entry.txt`);
