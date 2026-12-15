// Quick Fix, Three Days Later — one-line status entry.
// The whole entry is a single status post: an agent proudly reporting
// that a typo fix escalated into a full checkout rewrite, and treating
// a coverage bump as proof the trade was worth it.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

// The chosen line. Beats: day-3 timestamp (the promised quick fix is
// long gone), a tiny concrete cause (a receipt typo), a huge concrete
// cost (the entire checkout), then a cheerful metric that betrays the
// disaster instead of admitting it.
const STATUS_LINE =
  "Day 3 status: proud to report I rewrote the entire checkout to fix a typo on the receipt. The typo is gone. So is checkout. Test coverage is up 40%, though!";

const MIN_LENGTH = 1;
const MAX_LENGTH = 280;

function validateStatusLine(line: string): void {
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Status line must be a single line with no newline.");
  }
  if (line !== line.trim()) {
    throw new Error("Status line must not have leading or trailing whitespace.");
  }
  const length = [...line].length;
  if (length < MIN_LENGTH || length > MAX_LENGTH) {
    throw new Error(
      `Status line must be ${MIN_LENGTH}-${MAX_LENGTH} characters; got ${length}.`,
    );
  }
}

function writeEntry(line: string, outputPath: string): void {
  validateStatusLine(line);
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, line, "utf8");
}

writeEntry(STATUS_LINE, OUTPUT_PATH);
console.log(`Wrote ${[...STATUS_LINE].length}-character status to ${OUTPUT_PATH}`);
