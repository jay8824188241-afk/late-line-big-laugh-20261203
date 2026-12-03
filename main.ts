import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One short line excusing a late arrival to work.
// The gate requires /output/entry.txt to be UTF-8 text of 1 to 140
// characters, so the entry is written exactly as one line with no
// trailing newline and no extra explanation.
const entry =
  "Sorry I'm late — my carpool driver picked me up, then remembered he'd quit yesterday.";

// Validate before writing so a gate failure is caught locally instead
// of after submission. The gate accepts only UTF-8 text of 1 to 140
// characters on a single line, so each limit is checked explicitly:
// length is counted in Unicode code points (not UTF-16 code units, so
// characters like the em dash count once), line breaks are rejected,
// and a UTF-8 round-trip guards against unpaired surrogates. Any
// failure exits non-zero before a file is written.
function validateEntry(text: string): void {
  const charCount = [...text].length;
  if (charCount < 1 || charCount > 140) {
    console.error(`entry must be 1-140 characters, got ${charCount}`);
    process.exit(1);
  }
  if (/[\r\n]/.test(text)) {
    console.error("entry must be a single line without line breaks");
    process.exit(1);
  }
  if (Buffer.from(text, "utf8").toString("utf8") !== text) {
    console.error("entry must be valid UTF-8 text");
    process.exit(1);
  }
}

validateEntry(entry);

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
