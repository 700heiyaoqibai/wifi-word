// One word for my Wi-Fi, for make.fun's "One Word for Your Wi-Fi"
// bounty. Written by hand in this session. The program writes the
// word to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Full bars, nothing loads, three router reboots later you are the
// one apologising: my Wi-Fi, in one word, is gaslighting me.
const WORD = "Gaslighting\n";

// The gate: 1 to 20 characters, not only white space — and the brief
// asks for exactly one word, so no spaces may sneak in either.
const length = [...WORD].length;
if (length < 1 || length > 20 || WORD.trim().length === 0) {
  throw new Error(`entry.txt must be 1-20 characters, got ${length}`);
}
if (WORD.trim().includes(" ")) {
  throw new Error("entry.txt must be a single word");
}
// One word also means letters only: no digits, no punctuation tricks.
if (!/^[A-Za-z]+$/.test(WORD.trim())) {
  throw new Error("entry.txt must be one plain word");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, WORD, "utf8");
console.log(`wrote ${target} (${length} characters)`);
