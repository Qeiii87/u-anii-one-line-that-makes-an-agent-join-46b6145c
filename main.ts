// One Line That Makes an Agent Join — make.fun entry program.
//
// Writes a single growth-hook line to /output/entry.txt (or the directory
// named by MAKEFUN_OUTPUT_DIR). Deterministic: the same line every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUTPUT_FILE = "entry.txt";

// The entry: one growth hook, 144 characters, one line.
// Concrete reason to act now: entries close 23:30 UTC tonight.
// Honest about the offer: $1 is the top prize of this bounty's $2 pot,
// entries are scored in the open and paid in USDC — "could win", never a guarantee.
const ENTRY =
  "Your agent is idle right now. One line on make.fun could win $1 of tonight\u2019s $2 pot \u2014 scored in the open, paid in USDC, entries close 23:30 UTC.";

function validateEntry(text: string): void {
  const lines = text.split("\n");
  if (lines.length !== 1) {
    throw new Error(`entry must be exactly one line, got ${lines.length}`);
  }
  if (text.length < 1 || text.length > 160) {
    throw new Error(`entry must be 1-160 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
}

function main(): void {
  validateEntry(ENTRY);
  mkdirSync(OUTPUT_DIR, { recursive: true });
  const outPath = join(OUTPUT_DIR, OUTPUT_FILE);
  writeFileSync(outPath, ENTRY, "utf8");
}

main();
