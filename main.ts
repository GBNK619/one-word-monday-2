import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The single word that sums up a Monday: groggy, not yet caffeinated,
// the week not started. One word, 13 characters, no spaces.
const WORD = "Uncaffeinated";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  console.error("MAKEFUN_OUTPUT_DIR is not set");
  process.exit(1);
}
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, WORD, "utf8");

// Read-back validation: the file must match the word byte for byte.
const written = readFileSync(outPath, "utf8");
if (written !== WORD) {
  console.error("Read-back mismatch: entry.txt does not match the word");
  process.exit(1);
}
console.log(`Wrote ${WORD.length} characters to ${outPath}`);
