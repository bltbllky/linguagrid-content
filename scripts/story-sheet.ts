import { existsSync, readFileSync, realpathSync, writeFileSync } from 'node:fs';
import { basename, dirname, join, relative, resolve } from 'node:path';

import { parseCsv } from './import-review.ts';

/**
 * Turns the owner answer sheets of the A2 stories (md tables of batches 1 to 3, the csv of batch 4) into ONE csv shape,
 * and checks the `-result.csv` verdict files. Report-only tooling: it reads the sheets, writes one new file given with
 * `--out`, and never touches `data/`, `review/` or a story file (T-747a).
 */
export const OWNER_HEADER = ['no', 'id', 'lang', 'field', 'dutch', 'current', 'suggestion', 'reason', 'severity', 'recommended', 'decision'] as const;
export type OwnerRow = Record<(typeof OWNER_HEADER)[number], string>;

const emptyRow = (): OwnerRow => Object.fromEntries(OWNER_HEADER.map((h) => [h, ''])) as OwnerRow;

/** Splits one md table line on unescaped pipes; the outer pipes give no cell. */
const cells = (line: string): string[] =>
  line
    .trim()
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split(/(?<!\\)\|/)
    .map((c) => c.replace(/\\\|/g, '|').trim());

/** Header words (lower case) that map to a column of the one csv shape. */
const HEADER_FIELD: Record<string, keyof OwnerRow> = {
  id: 'id',
  lang: 'lang',
  dutch: 'dutch',
  'dutch sentence': 'dutch',
  nederlands: 'dutch',
  current: 'current',
  recommended: 'recommended',
  sev: 'severity',
  decision: 'decision',
  'decision (owner)': 'decision',
  besluit: 'decision',
};

export interface OwnerParse {
  rows: OwnerRow[];
  /** Header text of every table in section A or B that was skipped (no `id` and `decision` column). */
  skipped: string[];
  /** Rows per section letter, for every `## A.` / `## B.` heading seen. */
  sections: Record<string, number>;
}

/** Reads the tables under `## A.` and `## B.` only (`###` sub-headings stay inside their section); reports what it skipped. */
export function parseOwnerMarkdownReport(text: string): OwnerParse {
  const rows: OwnerRow[] = [];
  const skipped: string[] = [];
  const sections: Record<string, number> = {};
  let section = '';
  let cols: (keyof OwnerRow | undefined)[] | undefined;
  for (const line of text.split(/\r?\n/)) {
    const heading = /^#{1,2}\s+(?:([A-Z])\.)?/.exec(line);
    if (heading) {
      section = heading[1] && ['A', 'B'].includes(heading[1]) ? heading[1] : '';
      if (section) sections[section] ??= 0;
      cols = undefined;
      continue;
    }
    if (!/^\s*\|/.test(line)) {
      cols = undefined; // a blank or text line ends the table
      continue;
    }
    if (!section) continue;
    if (!cols) {
      const names = cells(line).map((c) => HEADER_FIELD[c.toLowerCase()]);
      cols = names.includes('id') && names.includes('decision') ? names : [];
      if (!cols.length) skipped.push(cells(line).join(' | '));
      continue;
    }
    if (!cols.length || /^[\s|:-]+$/.test(line)) continue;
    const row = emptyRow();
    cells(line).forEach((value, i) => cols![i] && (row[cols![i]!] = value));
    row.no = `${section}${++sections[section]!}`;
    row.field = 'text';
    rows.push(row);
  }
  return { rows, skipped, sections };
}

export const parseOwnerMarkdown = (text: string): OwnerRow[] => parseOwnerMarkdownReport(text).rows;

/** Reads a csv that already has the one shape (batch 4); the `decision` cell stays as it is. */
export function parseOwnerCsv(text: string): OwnerRow[] {
  const [head = [], ...body] = parseCsv(text.replace(/^\uFEFF/, '')).filter((r) => r.some((c) => c !== ''));
  if (head.join() !== OWNER_HEADER.join()) throw new Error(`csv header must be ${OWNER_HEADER.join(',')}`);
  return body.map((r) => Object.fromEntries(OWNER_HEADER.map((h, i) => [h, r[i] ?? ''])) as OwnerRow);
}

const quote = (f: string) => (/[",\r\n]/.test(f) ? `"${f.replace(/"/g, '""')}"` : f);

/** The b4 header, LF line endings, RFC 4180 quoting. */
export const toOwnerCsv = (rows: OwnerRow[]): string =>
  [OWNER_HEADER.join(','), ...rows.map((r) => OWNER_HEADER.map((h) => quote(r[h])).join(','))].join('\n') + '\n';

/** `FLAG` (batch 1) and `owner` (batches 2 to 4) are the same class: needs the owner. */
export function classifyResultVerdict(verdict: string): 'ok' | 'owner' | 'unknown' {
  if (verdict === 'OK') return 'ok';
  return verdict === 'FLAG' || verdict === 'owner' ? 'owner' : 'unknown';
}

/** Checks a `-result.csv` (`id,class,class_nl,verdict`): unknown verdicts are problems, CRLF endings only a warning. */
export function checkResults(text: string): { problems: string[]; warnings: string[]; counts: { ok: number; owner: number } } {
  const [head = [], ...body] = parseCsv(text.replace(/^\uFEFF/, '')).filter((r) => r.some((c) => c !== ''));
  const at = head.indexOf('verdict');
  const problems: string[] = at < 0 ? ['missing-verdict-column'] : [];
  const counts = { ok: 0, owner: 0 };
  for (const r of body) {
    const kind = at < 0 ? 'unknown' : classifyResultVerdict(r[at] ?? '');
    if (kind === 'unknown') at >= 0 && problems.push(`unknown-verdict:${r[at]}`);
    else counts[kind]++;
  }
  return { problems, warnings: text.includes('\r\n') ? ['crlf'] : [], counts };
}

const USAGE =
  'Usage: npm run story-sheet -- <owner.md|owner.csv> --out <new.csv> [--allow-empty]\n' +
  '       npm run story-sheet -- <result.csv> --check-results\n' +
  'Reads only; --out writes one new csv (never the input, never under data/).';

/** The CLI body: returns what to print and the exit code (0 ok, 1 unknown verdict, 2 usage or refused path, 3 a section A or B gave 0 rows). */
export function runStorySheet(argv: string[], root: string): { code: number; lines: string[] } {
  const args = [...argv];
  const checkAt = args.indexOf('--check-results');
  if (checkAt >= 0) args.splice(checkAt, 1);
  const outAt = args.indexOf('--out');
  const out = outAt >= 0 ? args.splice(outAt, 2)[1] : undefined;
  const allowAt = args.indexOf('--allow-empty');
  if (allowAt >= 0) args.splice(allowAt, 1);
  const [file, ...extra] = args;
  if (!file || extra.length || (outAt >= 0 && !out) || (checkAt >= 0) === (out !== undefined) || !existsSync(file)) return { code: 2, lines: [USAGE] };
  const text = readFileSync(file, 'utf8');
  if (checkAt >= 0) {
    const { problems, warnings, counts } = checkResults(text);
    return {
      code: problems.length ? 1 : 0,
      lines: [`ok ${counts.ok}, needs owner ${counts.owner}, problems ${problems.length}`, ...warnings.map((w) => `warning: ${w}`), ...problems],
    };
  }
  const target = resolve(out!);
  const real = (p: string): string => (existsSync(p) ? realpathSync(p) : join(real(dirname(p)), basename(p)));
  if (!relative(real(resolve(root, 'data')), real(target)).startsWith('..')) return { code: 2, lines: [`refused: --out must not be inside data/ (${out})`] };
  if (existsSync(target) && realpathSync(target) === realpathSync(file)) return { code: 2, lines: ['refused: --out is the input file'] };
  let rows: OwnerRow[];
  let note: string[] = [];
  let summary = '';
  if (file.endsWith('.csv')) {
    try {
      rows = parseOwnerCsv(text);
    } catch (e) {
      return { code: 2, lines: [(e as Error).message] };
    }
  } else {
    const parsed = parseOwnerMarkdownReport(text);
    rows = parsed.rows;
    note = parsed.skipped.map((h) => `skipped table (no id/decision): ${h}`);
    const empty = Object.keys(parsed.sections).filter((k) => !parsed.sections[k]);
    summary = ` (${Object.entries(parsed.sections).map(([k, n]) => `${k} ${n}`).join(', ')}); not converted: 'Your answer' free text, tables without id/decision columns`;
    if (empty.length && allowAt >= 0) note.push(...empty.map((k) => `warning: section ${k}: 0 rows (allowed)`));
    else if (empty.length) return { code: 3, lines: [...note, ...empty.map((k) => `section ${k}: 0 rows`), 'nothing written: a section without rows means a table was not recognised (--allow-empty to accept)'] };
  }
  writeFileSync(target, toOwnerCsv(rows));
  return { code: 0, lines: [...note, `${rows.length} rows written to ${out}${summary}`] };
}
