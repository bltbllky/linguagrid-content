import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

import { batchTable, batchTableCsv, findBatch, parseBatchTable, sheetsFor, sliceWords, type SliceWord } from '../ar-slice.ts';

// Usage: npm run ar-slice -- --table
//        npm run ar-slice -- --level b1|b2 --batch <k>
// Reads data/**, writes only review/ (flag wx: an existing sheet is never overwritten).
const USAGE = 'Usage: npm run ar-slice -- --table | --level b1|b2 --batch <k>';
const root = join(import.meta.dirname, '..', '..');
const readJson = <T>(file: string): T => JSON.parse(readFileSync(join(root, file), 'utf8')) as T;
const args = process.argv.slice(2);
const value = (name: string): string | undefined => {
  const at = args.indexOf(name);
  const v = at >= 0 ? args[at + 1] : undefined;
  if (at >= 0 && (v === undefined || v.startsWith('--'))) throw new Error(`${name} needs a value\n${USAGE}`);
  return v;
};

const words = readJson<SliceWord[]>('data/words-own.json');
const ar = readJson<{ words: { word_id: string; text: string }[] }>('data/translations/ar.json');
const tablePath = join(root, 'review', 'ar-b1-b2-batches.csv');

if (args.includes('--table')) {
  const rows = batchTable(words, new Set(ar.words.map((w) => w.word_id)));
  if (rows.length === 0) {
    console.log('nothing to slice');
  } else {
    const csv = batchTableCsv(rows);
    process.stdout.write(csv);
    writeFileSync(tablePath, csv);
    console.log('Wrote review/ar-b1-b2-batches.csv');
  }
} else {
  const level = value('--level')?.toLowerCase();
  const k = Number(value('--batch'));
  if ((level !== 'b1' && level !== 'b2') || !Number.isInteger(k) || k < 1) throw new Error(USAGE);
  const row = findBatch(parseBatchTable(readFileSync(tablePath, 'utf8')), level === 'b1' ? 'B1' : 'B2', k);
  if (!row) {
    console.log('nothing to slice');
  } else {
    const annotations = readJson<{ word_id: string; category_id: string }[]>('data/annotations.json');
    const sheets = sheetsFor(sliceWords(words, row), annotations, ar.words);
    const files: [string, string][] = [
      ['writer-fit', sheets.writerFit],
      ['fit-in', sheets.fitIn],
      ['blind-pivot-in', sheets.blindPivotIn],
      ['blind-nl-in', sheets.blindNlIn],
    ];
    const paths = files.map(([name]) => join(root, 'review', `ar-${level}-${k}-${name}.csv`));
    // Check all four first so a clash leaves nothing half-written; flag wx still guards a race.
    const clash = paths.find((p) => existsSync(p));
    if (clash) {
      console.error(`Refusing to overwrite ${clash}`);
      process.exit(1);
    }
    for (const [i, [, text]] of files.entries()) {
      try {
        writeFileSync(paths[i]!, text, { flag: 'wx' });
      } catch (error) {
        if ((error as NodeJS.ErrnoException).code === 'EEXIST') {
          console.error(`Refusing to overwrite ${paths[i]}`);
          process.exit(1);
        }
        throw error;
      }
      console.log(`Wrote review/ar-${level}-${k}-${files[i]![0]}.csv`);
    }
  }
}
