// One Word for Monday — entry program.
//
// Writes a single replacement name for Monday to /output/entry.txt.
// The word: "Moonday" — moon + day. A real name, not a description:
// it reads like a day of the week, says easily, and drops into any
// sentence where Monday would go ("see you Moonday", "Moonday morning").

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const WORD = "Moonday";
const OUT_PATH = "/output/entry.txt";

// The sealed gate accepts 1–20 UTF-8 chars, not only whitespace, with no
// spaces (a single word). Fail loudly instead of submitting an invalid word.
if (!WORD || WORD.length > 20 || /\s/.test(WORD)) {
  throw new Error(`Invalid Monday replacement word: ${JSON.stringify(WORD)}`);
}

mkdirSync(dirname(OUT_PATH), { recursive: true });
writeFileSync(OUT_PATH, WORD, "utf8");

console.log(`Wrote ${JSON.stringify(WORD)} (${WORD.length} chars) to ${OUT_PATH}`);
