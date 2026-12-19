/**
 * Arabic B1/B2 batch slicing (T-685, run plan sections 1 and 2.2): the frozen batch table and the
 * four input sheets of one batch. Pure functions; `scripts/cli/ar-slice.ts` does the file work.
 */

export interface SliceWord {
  id: string;
  lemma_nl: string;
  pos: string;
  cefr: string;
}

export interface BatchRow {
  batch: number;
  level: 'B1' | 'B2';
  count: number;
  first_id: string;
  last_id: string;
}

/** B1 batches 2 to 7 (the pilot is batch 1) and B2 batches 8 to 17. */
export const B1_BATCHES = 6;
export const B2_BATCHES = 10;
const FIRST_B1_BATCH = 2;
const FIRST_B2_BATCH = FIRST_B1_BATCH + B1_BATCHES;

export const TABLE_HEADER = 'batch,level,count,first_id,last_id';
export const SHEET_HEADERS = {
  writerFit: 'id,dutch,pos,category,ar,fit,note',
  fitIn: 'id,dutch,pos,category,ar,fit,note',
  blindPivotIn: 'id,dutch,pos,ar,en_back',
  blindNlIn: 'id,dutch,pos,ar_blind_nl,article_guess',
} as const;

/** Quotes a field that holds a comma, a quote or a line break. */
export const csvField = (value: string): string => (/[",\r\n]/.test(value) ? `"${value.replaceAll('"', '""')}"` : value);
const csvLine = (fields: string[]): string => fields.map(csvField).join(',');

/** Ids of the words of one level, in file order, that have no Arabic entry yet. */
export function remainingIds(words: SliceWord[], arIds: ReadonlySet<string>, level: string): string[] {
  return words.filter((w) => w.cefr === level && !arIds.has(w.id)).map((w) => w.id);
}

/** Consecutive parts by floor division; the last `n mod parts` parts get one more. Empty parts are dropped. */
export function splitBatches<T>(items: T[], parts: number): T[][] {
  const base = Math.floor(items.length / parts);
  const extra = items.length % parts;
  const out: T[][] = [];
  let at = 0;
  for (let i = 0; i < parts; i++) {
    const size = base + (i >= parts - extra ? 1 : 0);
    if (size > 0) out.push(items.slice(at, at + size));
    at += size;
  }
  return out;
}

/** The frozen table: B1 batches 2 to 7 and B2 batches 8 to 17, from the words without an Arabic entry. */
export function batchTable(words: SliceWord[], arIds: ReadonlySet<string>): BatchRow[] {
  const rows: BatchRow[] = [];
  const add = (level: 'B1' | 'B2', parts: number, first: number) =>
    splitBatches(remainingIds(words, arIds, level), parts).forEach((batch, i) =>
      rows.push({ batch: first + i, level, count: batch.length, first_id: batch[0]!, last_id: batch[batch.length - 1]! }),
    );
  add('B1', B1_BATCHES, FIRST_B1_BATCH);
  add('B2', B2_BATCHES, FIRST_B2_BATCH);
  return rows;
}

export function batchTableCsv(rows: BatchRow[]): string {
  return [TABLE_HEADER, ...rows.map((r) => csvLine([String(r.batch), r.level, String(r.count), r.first_id, r.last_id]))].join('\n') + '\n';
}

/** Parses the frozen table (ids hold no comma or quote). */
export function parseBatchTable(csv: string): BatchRow[] {
  const [header, ...lines] = csv.split('\n').filter((l) => l.trim() !== '');
  if (header !== TABLE_HEADER) throw new Error(`Unexpected batch table header: ${header}`);
  return lines.map((line) => {
    const [batch, level, count, first_id, last_id] = line.split(',');
    if (!batch || (level !== 'B1' && level !== 'B2') || !count || !first_id || !last_id) throw new Error(`Bad batch table row: ${line}`);
    return { batch: Number(batch), level, count: Number(count), first_id, last_id };
  });
}

/** The row for a batch number within its level (B1: 2 to 7, B2: 1 to 10, as the run plan's file stems). */
export function findBatch(rows: BatchRow[], level: 'B1' | 'B2', k: number): BatchRow | undefined {
  const batch = level === 'B1' ? k : k + FIRST_B2_BATCH - 1;
  return rows.find((r) => r.level === level && r.batch === batch);
}

/** The words from `first_id` to `last_id` in file order. */
export function sliceWords(words: SliceWord[], row: BatchRow): SliceWord[] {
  const ids = words.map((w) => w.id);
  const from = ids.indexOf(row.first_id);
  const to = ids.indexOf(row.last_id);
  if (from < 0) throw new Error(`Unknown first_id ${row.first_id}`);
  if (to < 0) throw new Error(`Unknown last_id ${row.last_id}`);
  if (to < from) throw new Error(`last_id ${row.last_id} is before first_id ${row.first_id} in file order`);
  return words.slice(from, to + 1);
}

export interface Sheets {
  writerFit: string;
  fitIn: string;
  blindPivotIn: string;
  blindNlIn: string;
}

/** The four input sheets of one batch; `ar` comes from the Arabic file when present, else empty. */
export function sheetsFor(
  rows: SliceWord[],
  annotations: { word_id: string; category_id: string }[],
  arWords: { word_id: string; text: string }[],
): Sheets {
  const category = new Map(annotations.map((a) => [a.word_id, a.category_id]));
  const ar = new Map(arWords.map((t) => [t.word_id, t.text]));
  const sheet = (header: string, line: (w: SliceWord) => string[]) =>
    [header, ...rows.map((w) => csvLine(line(w)))].join('\n') + '\n';
  const fit = (w: SliceWord) => [w.id, w.lemma_nl, w.pos, category.get(w.id) ?? '', ar.get(w.id) ?? '', '', ''];
  return {
    writerFit: sheet(SHEET_HEADERS.writerFit, fit),
    fitIn: sheet(SHEET_HEADERS.fitIn, fit),
    blindPivotIn: sheet(SHEET_HEADERS.blindPivotIn, (w) => [w.id, w.lemma_nl, w.pos, ar.get(w.id) ?? '', '']),
    blindNlIn: sheet(SHEET_HEADERS.blindNlIn, (w) => [w.id, w.lemma_nl, w.pos, '', '']),
  };
}
