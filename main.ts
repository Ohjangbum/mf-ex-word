// Entry program for the "One Word From Your Ex" bounty (Node 22, stdlib only).
// Writes exactly one word — the word an ex would use to describe the entrant.
//
// The word is "Expensive": clean and playful, never hateful. It is the kind
// of word an ex says with a sigh and a smile — a complaint that doubles as
// a compliment, painfully honest and instantly relatable. No trailing
// newline, so the entry is exactly 9 bytes (fewer bytes wins an exact tie).
//
// The bounty gate requires the entry text to be 1-24 characters of UTF-8.
// The guard below enforces that here, so a bad word fails loudly at build
// time instead of silently failing the gate.
//
// Local check:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//   # writes out/entry.txt, byte-identical on every run

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const WORD = 'Expensive';

// Bounty gate: entry must be 1-24 characters (not only whitespace).
const MAX_ENTRY_CHARS = 24;
if (
  WORD.length < 1 ||
  WORD.length > MAX_ENTRY_CHARS ||
  WORD.trim().length === 0
) {
  throw new Error(
    `entry word must be 1-${MAX_ENTRY_CHARS} characters, got ${WORD.length}`,
  );
}

const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(targetDir, { recursive: true });
writeFileSync(join(targetDir, 'entry.txt'), WORD, 'utf8');
