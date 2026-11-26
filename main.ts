// Snooze Button Roast — make.fun entry
// Writes one roast line to /output/entry.txt (OUTPUT_PATH override for local tests).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "My alarm clock rang at 6 AM on a Saturday like a rooster who just got promoted to HR and now takes attendance.";

// The gate requires UTF-8 text of 1–200 characters, not only whitespace,
// on a single line.
function validate(text: string): void {
  const chars = [...text];
  if (chars.length < 1 || chars.length > 200) {
    throw new Error(`Entry must be 1–200 characters, got ${chars.length}`);
  }
  if (!text.trim()) throw new Error("Entry must not be only whitespace");
  if (/[\r\n]/.test(text)) throw new Error("Entry must be a single line");
}

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
validate(ENTRY);
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY + "\n", "utf8");
console.log(`Wrote ${[...ENTRY].length}-char entry to ${outPath}`);
