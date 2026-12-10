// anhtan-letter — make.fun entry for "Letter to Your Future Self: One Crypto Lesson".
// Behaviour: write one fixed short letter from the writer to their own
// future self about a single crypto lesson, to /output/entry.txt.
// The text is fixed, so every run produces the exact same bytes.
import { mkdirSync, writeFileSync } from "node:fs";

const TEXT =
  "Dear future me, Remember selling at 3 a.m. because the group chat panicked \u2014 and watching it double by spring? You promised: never let a stranger's fear set your price. Hold the plan you wrote when you were calm. Love, past you.";

// House gate (RULES.txt): UTF-8 text of 1 to 500 characters, not only
// whitespace. Validate the same gate here before writing.
const MIN_CHARS = 1;
const MAX_CHARS = 500;
if (TEXT.length < MIN_CHARS || TEXT.length > MAX_CHARS) {
  throw new Error(`entry is ${TEXT.length} chars, gate is ${MIN_CHARS}-${MAX_CHARS}`);
}
if (TEXT.trim().length === 0) {
  throw new Error("entry is only whitespace");
}
if (TEXT.includes("\n") || TEXT.includes("\r")) {
  throw new Error("entry must be a single paragraph");
}

// Never remove or chmod /output itself; only create it if missing and
// write the file inside it. No trailing newline: the file is exactly TEXT.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
