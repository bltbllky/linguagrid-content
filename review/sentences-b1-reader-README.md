# T-485 native read and B1 spot check: README

Prepared 2026-12-13 (content-editor) for T-485 (ADR-026 rule 6). The sentence data is not changed by these files.

## Files

| File | Who gets it | What it is |
|---|---|---|
| `sentences-b1-reader-instructions.md` | the reader (and the owner: last section) | the task sheet, plain English |
| `sentences-b1-reader-sample.csv` | the reader | 100 Dutch sentences (50 A2, 50 B1): `row,level,dutch,verdict,note`, verdict and note empty |
| `sentences-b1-reader-key.csv` | PM only, never the reader | `row,level,word_id` for the 100 rows |
| `sentences-b1-owner-spot-tr.md` | the owner | 20 + 30 B1 sentences with their Turkish text |
| `sentences-b1-owner-spot-en.md` | the owner | 20 + 30 B1 sentences with their English text |

## Who does what
1. The owner gives the instructions and the sample CSV to Reader 1 (a native Dutch speaker, unpaid; no name is recorded).
2. Reader 1 marks each row `OK`, `X` or `?` (about 1 hour) and returns the file to the owner, who passes it to the PM.
3. The owner reads the first 20 rows of each owner sheet (tr, en) and tells the PM the ids he marks wrong.
4. The PM writes `review/sentences-b1-reader.md` (Reader 1, native Dutch speaker; date; the 100 verdicts with notes mapped
   through the key; `X` count per level) and the tally rows, then lists the `X` and `?` rows for a fix PR.

## Pass rules
- **Reader (ADR-026 risk, T-485 criterion 1):** errors are the `X` marks, counted per level of 50 rows. Above 4% fails the
  level: 0 to 2 `X` passes, 3 or more fails (more than 4 `X` in all 100 is the same rate). A failing level falls back to a
  mixed source, not to shipping. `?` is not an error; each `?` is listed with its note.
- **Owner spot check (ADR-026 rule 6, ADR-019 rule 5 numbers), per language:** 0 errors in the first 20 pass. 1 error: read
  the 30 extension rows too; the language passes with at most 1 error in all 50. 2 or more errors (in the 20, or in the 50)
  stop that language's B1 sentence import, and those B1 sentences are not released for it.

## Where the result is recorded
`review/spot-check-tally.csv` (`date,sheet,lang,words,errors,seed,note`), one row per language and level:

```
<date>,sentences-b1,tr,<20 or 50>,<errors>,20261213,owner B1 level spot check (T-485)
<date>,sentences-b1,en,<20 or 50>,<errors>,20261213,owner B1 level spot check (T-485)
<date>,sentences-b1-reader-a2,nl,50,<X count>,20261213,Reader 1 native Dutch speaker (T-485)
<date>,sentences-b1-reader-b1,nl,50,<X count>,20261213,Reader 1 native Dutch speaker (T-485)
```

The sheet `sentences-b1` is what `npm run spot-check -- tally --stage sentences --lang <tr|en> --level B1` reads, so after
an extension the tool reports `pass` or `fail` itself. Rows whose sheet starts with `sentences-` do not count towards the
word tally, so the reader rows change no word spot-check size.

## Draws (seed 20261213, the draw date)

**Owner sheets:** the repo tool, one run per language, from content `main` at 1e8af88:

```
npm run spot-check -- draw --stage sentences --lang tr --level B1 --seed 20261213
npm run spot-check -- draw --stage sentences --lang en --level B1 --seed 20261213
```

The pool is every B1 sentence text with `review_source: roundtrip` (tr 1,105, en 1,127; owner-changed rows are not in the
pool). Some of the 50 ids per language were on an earlier batch sheet (tr 10, en 8); the tool has no exclusion for
sentences, and a level check may repeat a row.

**Reader sample:** the tool has no Dutch-only reader draw, so a short script uses the repo's `mulberry32` and `shuffle`
(`scripts/spot-check.ts`). Pools: the 988 reviewed A2 rows of `data/sentences.json` and the 1,147 reviewed B1 rows of
`data/sentences/sentences.json`, in file order. One generator: shuffle A2 and take 50, shuffle B1 and take 50, then
shuffle the 100 so the levels are mixed. Save the script below outside the repository as `reader-draw.mts` and run, from
the repository root, `npx tsx <path>/reader-draw.mts "$PWD" 20261213`. At 1e8af88 it rewrites both CSV files byte for
byte (sample md5 `a93e77f1b1499d1b1b664711b4eebf08`, key md5 `892c1094376982eb38d0562e9dc4f3cd`).

```ts
// Reader sample for T-485: 50 A2 + 50 B1 Dutch sentences, seeded. Usage: npx tsx reader-draw.mts <repo root> <seed>
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const [root, seedArg] = process.argv.slice(2);
const seed = Number(seedArg);
const { mulberry32, shuffle } = await import(join(root, 'scripts', 'spot-check.ts'));
const { loadContent } = await import(join(root, 'scripts', 'validate.ts'));
const { loadSentenceStage } = await import(join(root, 'scripts', 'sentence-stage.ts'));
const level = new Map(loadContent().words.map((w: { id: string; cefr: string }) => [w.id, w.cefr]));
type Row = { word_id: string; nl: string; reviewed: boolean };
const live: Row[] = JSON.parse(readFileSync(join(root, 'data', 'sentences.json'), 'utf8'));
const a2 = live.filter((r) => r.reviewed && level.get(r.word_id) === 'A2');
const b1 = (loadSentenceStage(root).rows as Row[]).filter((r) => r.reviewed && level.get(r.word_id) === 'B1');
const rnd = mulberry32(seed);
const picked = [
  ...shuffle(a2, rnd).slice(0, 50).map((r: Row) => ({ ...r, level: 'A2' })),
  ...shuffle(b1, rnd).slice(0, 50).map((r: Row) => ({ ...r, level: 'B1' })),
];
const order = shuffle(picked, rnd); // mix the levels so the reader does not read 50 of one kind in a row
const q = (s: string) => (/[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s);
const sample = ['row,level,dutch,verdict,note', ...order.map((r, i) => [i + 1, r.level, q(r.nl), '', ''].join(','))];
const key = ['row,level,word_id', ...order.map((r, i) => [i + 1, r.level, r.word_id].join(','))];
writeFileSync(join(root, 'review', 'sentences-b1-reader-sample.csv'), sample.join('\n') + '\n');
writeFileSync(join(root, 'review', 'sentences-b1-reader-key.csv'), key.join('\n') + '\n');
console.log(`Seed ${seed}: pool A2 ${a2.length}, B1 ${b1.length}; wrote 100 rows`);
```
