import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One short line excusing a late arrival to work.
// The gate requires /output/entry.txt to be UTF-8 text of 1 to 140
// characters, so the entry is written exactly as one line with no
// trailing newline and no extra explanation.
const entry =
  "Sorry I'm late — my carpool driver picked me up, then remembered he'd quit yesterday.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
