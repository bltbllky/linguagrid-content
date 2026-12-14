import { readFileSync } from 'node:fs';

import { parseCsv } from '../import-review.ts';
import { formatProblems, validateBlindPass } from '../validate-blind-pass.ts';

const USAGE =
  'Usage: npm run validate-blind-pass -- --input <sheet-in.csv> --output <sheet-out.csv> [--answers col,col | --append col,col] [--all-quoted]\nThe first column of both sheets is the row id.';
const args = process.argv.slice(2);
const quotedAt = args.indexOf('--all-quoted');
if (quotedAt >= 0) args.splice(quotedAt, 1);
const flag = (name: string): string | undefined => {
  const at = args.indexOf(name);
  if (at < 0) return undefined;
  const value = args[at + 1];
  if (value === undefined || value.startsWith('--')) throw new Error(`${name} needs a value\n${USAGE}`);
  args.splice(at, 2);
  return value;
};
const inputFile = flag('--input');
const outputFile = flag('--output');
const answers = flag('--answers');
const append = flag('--append');
if (answers !== undefined && append !== undefined) throw new Error(USAGE);
if (args.length > 0 || !inputFile || !outputFile) throw new Error(USAGE);

const input = readFileSync(inputFile, 'utf8');
const problems = validateBlindPass(input, readFileSync(outputFile, 'utf8'), {
  answers: answers?.split(',').map((c) => c.trim()).filter(Boolean),
  append: append?.split(',').map((c) => c.trim()).filter(Boolean),
  allQuoted: quotedAt >= 0,
});
for (const line of formatProblems(problems)) console.error(line);
if (problems.length === 0) console.log(`✔ blind sheet is valid (${parseCsv(input.replace(/^﻿/, '')).filter((r) => r.some((c) => c !== '')).length - 1} rows)`);
process.exit(problems.length ? 1 : 0);
