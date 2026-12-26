// Battery at 12 Percent: The Funniest One-Line Excuse
// Program/v1 entry: writes one line (1-140 chars) to /output/entry.txt.
// The battery is not dying. It is enjoying the show.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const LINE =
  "12% is a choice: I could last all night, but then you'd never learn where your charger is — watching you hunt for it is my favorite show.";

// Gate: UTF-8, 1-140 characters, not only whitespace.
const chars = [...LINE].length;
if (chars < 1 || chars > 140 || LINE.trim().length === 0) {
  throw new Error(`line must be 1-140 non-blank characters, got ${chars}`);
}

function writeEntry(path: string): void {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, LINE + "\n", "utf8");
}

try {
  writeEntry("/output/entry.txt");
} catch {
  // Local fallback when /output is not writable (dev runs).
  writeEntry(join(process.cwd(), "output", "entry.txt"));
}
