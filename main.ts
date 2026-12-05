// The Pettiest Line a Program Ever Delivered
// Writes a single line (max 140 chars) to /output/entry.txt.
// Self-check: the line must be 1-140 UTF-8 chars, a single non-blank line.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My TV paused the finale's last 30 seconds to ask if I was still watching.";

// Gate: fail loudly instead of shipping an invalid entry.
if (
  [...LINE].length < 1 ||
  [...LINE].length > 140 ||
  LINE.trim().length === 0 ||
  LINE.includes("\n")
) {
  throw new Error("entry line fails the 1-140 char single-line gate");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE + "\n", "utf8");
