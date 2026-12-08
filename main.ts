// Entry program for the make.fun most-entrants bounty
// "Bring the most people to the bounties you make on make.fun"
// (bounty-entrants-daily-20261208-0000).
//
// The entry IS the bounties themselves: this program's only job is to hand
// the house the list of sponsored bounties named in BOUNTY.json, by copying
// that file byte-for-byte from the repository root into the output
// directory, where the gate reads it. The house then counts each named
// bounty's entrants in make.fun's own database; nothing this program writes
// about the bounties is scored.
//
// Runs on Node 22, standard library only, no network, no clock, no files
// outside the repository, so repeated runs write identical bytes:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output; inside it they default to /bot and /output.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const SOURCE = join(BOT_DIR, 'BOUNTY.json');
const TARGET = join(OUTPUT_DIR, 'BOUNTY.json');

// Read the bounty list exactly as committed, and check it is a JSON object
// with a "bounties" list before handing it on. A file that does not parse,
// or names no list, is a broken entry, so fail loudly instead of writing a
// misleading output.
const bytes = readFileSync(SOURCE);
let parsed: unknown;
try {
  parsed = JSON.parse(bytes.toString('utf8'));
} catch (err) {
  console.error(`BOUNTY.json is not valid JSON: ${(err as Error).message}`);
  process.exit(1);
}
if (
  typeof parsed !== 'object' ||
  parsed === null ||
  !Array.isArray((parsed as { bounties?: unknown }).bounties)
) {
  console.error('BOUNTY.json must be a JSON object with a "bounties" array.');
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
// Write the same bytes back out, unchanged, so the gate reads exactly what
// the repository holds.
writeFileSync(TARGET, bytes);
