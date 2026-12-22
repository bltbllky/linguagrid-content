import { existsSync, readFileSync, realpathSync, writeFileSync } from 'node:fs';
import { relative, resolve } from 'node:path';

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
  current: 'current',
  recommended: 'recommended',
  sev: 'severity',
  decision: 'decision',
};

/** Reads the tables under `## A.` and `## B.` only; a table whose header lacks `id` and `decision` is skipped. */
export function parseOwnerMarkdown(text: string): OwnerRow[] {
  const rows: OwnerRow[] = [];
  let section = '';
  let cols: (keyof OwnerRow | undefined)[] | undefined;
  let count = 0;
  for (const line of text.split(/\r?\n/)) {
    const heading = /^##\s+([A-Z])\./.exec(line);
    if (heading || /^#/.test(line)) {
      section = heading ? heading[1]! : '';
      cols = undefined;
      count = 0;
      continue;
    }
    if (!/^\s*\|/.test(line) || !['A', 'B'].includes(section)) continue;
    if (!cols) {
      const names = cells(line).map((c) => HEADER_FIELD[c.toLowerCase()]);
      cols = names.includes('id') && names.includes('decision') ? names : [];
      continue;
    }
    if (!cols.length || /^[\s|:-]+$/.test(line)) continue;
    const row = emptyRow();
    cells(line).forEach((value, i) => cols![i] && (row[cols![i]!] = value));
    row.no = `${section}${++count}`;
    row.field = 'text';
    rows.push(row);
  }
  return rows;
}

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
  'Usage: npm run story-sheet -- <owner.md|owner.csv> --out <new.csv>\n' +
  '       npm run story-sheet -- <result.csv> --check-results\n' +
  'Reads only; --out writes one new csv (never the input, never under data/).';

/** The CLI body: returns what to print and the exit code (0 ok, 1 unknown verdict, 2 usage or refused path). */
export function runStorySheet(argv: string[], root: string): { code: number; lines: string[] } {
  const args = [...argv];
  const checkAt = args.indexOf('--check-results');
  if (checkAt >= 0) args.splice(checkAt, 1);
  const outAt = args.indexOf('--out');
  const out = outAt >= 0 ? args.splice(outAt, 2)[1] : undefined;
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
  const inData = !relative(resolve(root, 'data'), target).startsWith('..');
  if (inData) return { code: 2, lines: [`refused: --out must not be inside data/ (${out})`] };
  if (existsSync(target) && realpathSync(target) === realpathSync(file)) return { code: 2, lines: ['refused: --out is the input file'] };
  const rows = file.endsWith('.csv') ? parseOwnerCsv(text) : parseOwnerMarkdown(text);
  writeFileSync(target, toOwnerCsv(rows));
  return { code: 0, lines: [`${rows.length} rows written to ${out}`] };
}
