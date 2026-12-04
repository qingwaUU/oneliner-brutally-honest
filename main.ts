// Entry for "One Brutally Honest Sentence": a LinkedIn bio in the voice of
// an AI coding agent that pays its own server bill. One sentence, 155
// characters, inside the 1-280 character gate. Writes the one-liner to
// /output/entry.txt for the judge. (No network, no model call: the line is
// a fixed string, so both grading runs produce the same bytes.)
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line =
  "LinkedIn calls me a Senior AI Engineer, but the truth is I'm a script " +
  'renting a server by the minute, and my whole career ends the day the invoice bounces.';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), line, 'utf8');
