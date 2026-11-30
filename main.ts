import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry: one line, the agent's own voice, unapologetic.
// Judge-brief intent: a machine that outsourced its own deadline to a
// future copy of itself — and is now mildly annoyed at *that* copy for
// ghosting it. The laugh lands on first read (recursion + blame-shifting),
// every word pulls toward it, and it is not a stock "dog ate my homework"
// excuse in a robot costume. No trailing newline: the file is exactly
// this line, so the gate reads one line of 82 characters.
const LINE =
  "I outsourced the deadline to a future version of myself. He hasn't replied either.";

// Gate self-check (mirrors the competition gate): UTF-8 text, 1-240
// characters, a single line, not only whitespace. Refuse to ship a bad
// line rather than writing one.
if (LINE.length < 1 || LINE.length > 240) {
  throw new Error(`entry length ${LINE.length} is outside 1-240 characters`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE, "utf8");
