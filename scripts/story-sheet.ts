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

export type Kind = 'A' | 'B' | 'C' | 'D' | 'E';
export type KindRow = Record<string, string>;
type Spec = { need: string[]; columns: string[]; field: Record<string, string> };

/** Per extra table kind: the header words that must all be present, the csv columns, and which sheet header fills which column. */
export const KIND_SPEC: Record<Exclude<Kind, 'A'>, Spec> = {
  B: {
    need: ['#', 'word', 'hint now', 'your answer'],
    columns: ['no', 'word', 'rows', 'hint_now', 'finding', 'recommended', 'answer'],
    field: { word: 'word', rows: 'rows', 'hint now': 'hint_now', finding: 'finding', why: 'finding', recommended: 'recommended', 'your answer': 'answer' },
  },
  C: { need: ['id', 'lang', 'current', 'proposal'], columns: ['no', 'id', 'lang', 'current', 'proposal', 'answer'], field: { id: 'id', lang: 'lang', current: 'current', proposal: 'proposal' } },
  D: {
    need: ['word', 'class', 'your answer'],
    columns: ['no', 'word', 'class', 'note', 'answer'],
    field: { word: 'word', class: 'class', 'used instead': 'note', 'your answer': 'answer' },
  },
  E: { need: ['row', 'id', 'dutch now', 'if x'], columns: ['no', 'row', 'id', 'dutch_now', 'if_x', 'answer'], field: { row: 'row', id: 'id', 'dutch now': 'dutch_now', 'if x': 'if_x' } },
};
/** Batch 1 shapes of C (names) and D (words); a sheet holds one shape per letter, batches 2 to 4 the shapes above (T-747e). */
const SHAPE1: Record<'C' | 'D', Spec> = {
  C: {
    need: ['name', 'type', 'story', 'recommended', 'your answer'],
    columns: ['no', 'name', 'type', 'story', 'recommended', 'answer'],
    field: { name: 'name', type: 'type', story: 'story', recommended: 'recommended', 'your answer': 'answer' },
  },
  D: {
    need: ['word', 'wanted for', 'recommended', 'your answer'], // `Word(s)` normalises to `word`
    columns: ['no', 'words', 'wanted_for', 'recommended', 'answer'],
    field: { word: 'words', 'wanted for': 'wanted_for', recommended: 'recommended', 'your answer': 'answer' },
  },
};
const SHAPES: { kind: Exclude<Kind, 'A'>; spec: Spec }[] = [
  { kind: 'B', spec: KIND_SPEC.B },
  { kind: 'C', spec: KIND_SPEC.C },
  { kind: 'C', spec: SHAPE1.C },
  { kind: 'D', spec: KIND_SPEC.D },
  { kind: 'D', spec: SHAPE1.D },
  { kind: 'E', spec: KIND_SPEC.E },
];
const KINDS = ['A', 'B', 'C', 'D', 'E'] as const;

/** Lower case, spaces collapsed, a trailing `(...)` dropped: `Your answer (add / skip)` is `your answer`. */
const norm = (c: string): string => c.toLowerCase().replace(/\s+/g, ' ').replace(/\s*\(.*\)$/, '').trim();

/** The table shape (index into SHAPES) from its header cells, or undefined. */
const shapeOf = (header: string[]): number | undefined => {
  const n = header.map(norm);
  const at = SHAPES.findIndex((s) => s.spec.need.every((w) => n.includes(w)));
  return at < 0 ? undefined : at;
};

/** A story-body table: first cell empty and language codes, or `n` and language names; trailing empty cells ignored (T-747e). */
const isStoryTable = (header: string[]): boolean => {
  const h = header.map((c) => c.toLowerCase().replace(/\s+/g, ' ').trim());
  while (h.length && h[h.length - 1] === '') h.pop();
  const rest = h.slice(1);
  if (!rest.length) return false;
  if (h[0] === '') return rest.every((c) => ['nl', 'tr', 'en', 'uk', 'ar'].includes(c));
  return h[0] === 'n' && rest.every((c) => ['dutch', 'turkish', 'english', 'ukrainian', 'arabic'].includes(c));
};

/** The table kind from its header cells (the heading letter does not decide), or undefined. S is a story-body table. */
export function kindOf(header: string[]): Kind | 'S' | undefined {
  if (isStoryTable(header)) return 'S';
  const names = header.map((c) => HEADER_FIELD[c.toLowerCase()]);
  if (names.includes('id') && names.includes('decision')) return 'A';
  const at = shapeOf(header);
  return at === undefined ? undefined : SHAPES[at]!.kind;
}

export interface OwnerParse {
  rows: OwnerRow[];
  /** Rows per table kind (A is `rows`). */
  tables: Record<Exclude<Kind, 'A'>, KindRow[]> & { A: OwnerRow[] };
  /** Header text of every table whose header matches no kind. */
  unknown: string[];
  /** The console line of each unknown table: position, nearest heading, cells (T-747e). */
  unknownLines: string[];
  /** Story-body tables (kind S): counted, never read. */
  storyTables: number;
  /** One group per (kind, shape) in the order found; `tables[kind]` holds the rows of the first group of that kind. */
  groups: { kind: Exclude<Kind, 'A'>; spec: Spec; rows: KindRow[] }[];
  /** Rows per section letter, for every `## A.` / `## B.` heading seen (any recognised table counts). */
  sections: Record<string, number>;
}

/** Reads every table by its header (any section; `###` sub-headings stay inside their section); reports what it could not place. */
export function parseOwnerMarkdownReport(text: string): OwnerParse {
  const tables: OwnerParse['tables'] = { A: [], B: [], C: [], D: [], E: [] };
  const unknown: string[] = [];
  const unknownLines: string[] = [];
  const groups: OwnerParse['groups'] = [];
  let storyTables = 0;
  let position = 0;
  let heading = 'no heading';
  const sections: Record<string, number> = {};
  const aCount: Record<string, number> = {};
  let section = '';
  let table: { kind: Kind; names: (string | undefined)[]; rows?: KindRow[]; spec?: Spec } | 'skip' | undefined;
  for (const line of text.split(/\r?\n/)) {
    const text_ = /^#{1,6}\s+(.*?)\s*$/.exec(line);
    if (text_) heading = text_[1] || 'no heading';
    const top = /^#{1,2}\s+(?:([A-Z])\.)?/.exec(line);
    if (top) {
      section = top[1] && ['A', 'B'].includes(top[1]) ? top[1] : '';
      if (section) sections[section] ??= 0;
      table = undefined;
      continue;
    }
    if (!/^\s*\|/.test(line)) {
      table = undefined; // a blank or text line ends the table
      continue;
    }
    if (!table) {
      const head = cells(line);
      const kind = kindOf(head);
      position++;
      if (kind === 'S') {
        table = 'skip';
        storyTables++;
      } else if (!kind || (kind === 'A' && !section)) {  // an A-shaped table is read under `## A.` / `## B.` only, as before (T-747a)
        table = 'skip';
        unknown.push(head.join(' | '));
        unknownLines.push(`skipped table (unknown header) ${position} under "${heading}": ${kind ? 'A-shaped table outside ## A/## B: ' : ''}${head.join(' | ')}`);
      } else if (kind === 'A') table = { kind, names: head.map((c) => HEADER_FIELD[c.toLowerCase()]) };
      else {
        const spec = SHAPES[shapeOf(head)!]!.spec;
        let group = groups.find((g) => g.spec === spec);
        if (!group) groups.push((group = { kind, spec, rows: [] }));
        table = { kind, spec, rows: group.rows, names: head.map((c) => spec.field[norm(c)]) };
      }
      continue;
    }
    if (table === 'skip' || /^[\s|:-]+$/.test(line)) continue;
    const { kind, names } = table;
    if (section) sections[section]!++;
    if (kind === 'A') {
      const row = emptyRow();
      cells(line).forEach((value, i) => names[i] && (row[names[i] as keyof OwnerRow] = value));
      const letter = section || 'A';
      row.no = `${letter}${(aCount[letter] = (aCount[letter] ?? 0) + 1)}`;
      row.field = 'text';
      tables.A.push(row);
    } else {
      const row: KindRow = Object.fromEntries(table.spec!.columns.map((c) => [c, '']));
      cells(line).forEach((value, i) => names[i] && (row[names[i]!] = value));
      row.no = `${kind}${table.rows!.length + 1}`;
      table.rows!.push(row);
    }
  }
  for (const g of [...groups].reverse()) tables[g.kind] = g.rows;
  return { rows: tables.A, tables, unknown, unknownLines, storyTables, groups, sections };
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

/** One csv per extra kind: its fixed header, LF line endings, RFC 4180 quoting. */
export const toKindCsv = (kind: Exclude<Kind, 'A'>, rows: KindRow[], spec: Spec = KIND_SPEC[kind]): string => {
  const cols = spec.columns;
  return [cols.join(','), ...rows.map((r) => cols.map((c) => quote(r[c] ?? '')).join(','))].join('\n') + '\n';
};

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

/** The CLI body: returns what to print and the exit code (0 ok, 1 unknown verdict, 2 usage or refused path, 3 a section A or B gave 0 rows, or a table has an unknown header). */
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
  const kindPath = (k: string, n = '') => target.replace(/\.csv$/, '') + `.${k.toLowerCase()}${n}.csv`;
  // every path we may write (the A csv, the four derived ones and the second shapes of C and D) passes the same guard before anything is written
  for (const t of [target, ...KINDS.slice(1).map((k) => kindPath(k)), kindPath('C', '2'), kindPath('D', '2')]) {
    if (!relative(real(resolve(root, 'data')), real(t)).startsWith('..')) return { code: 2, lines: [`refused: --out must not be inside data/ (${t})`] };
    if (existsSync(t) && realpathSync(t) === realpathSync(file)) return { code: 2, lines: ['refused: --out is the input file'] };
  }
  let rows: OwnerRow[];
  let note: string[] = [];
  let summary = '';
  let extra_: [string, string, number, string][] = []; // path, csv text, row count, kind
  if (file.endsWith('.csv')) {
    try {
      rows = parseOwnerCsv(text);
    } catch (e) {
      return { code: 2, lines: [(e as Error).message] };
    }
  } else {
    const parsed = parseOwnerMarkdownReport(text);
    rows = parsed.rows;
    const seen: Record<string, number> = {};
    for (const g of parsed.groups) {
      const n = (seen[g.kind] = (seen[g.kind] ?? 0) + 1);
      if (g.rows.length) extra_.push([kindPath(g.kind, n > 1 ? '2' : ''), toKindCsv(g.kind, g.rows, g.spec), g.rows.length, g.kind]);
    }
    const allowed = allowAt >= 0;
    note = parsed.unknownLines.map((l) => `${allowed ? 'warning: ' : ''}${l}`);
    const empty = Object.keys(parsed.sections).filter((k) => !parsed.sections[k]);
    summary = ` (${KINDS.map((k) => `${k} ${k === 'A' ? parsed.rows.length : parsed.groups.filter((g) => g.kind === k).reduce((n, g) => n + g.rows.length, 0)}`).join(', ')}); story tables ignored: ${parsed.storyTables}`;
    if (allowed) note.push(...empty.map((k) => `warning: section ${k}: 0 rows (allowed)`));
    else if (empty.length || parsed.unknown.length) return { code: 3, lines: [...note, ...empty.map((k) => `section ${k}: 0 rows`), 'nothing written: a section without rows or a table with an unknown header means a table was not recognised (--allow-empty to accept)'] };
  }
  writeFileSync(target, toOwnerCsv(rows));
  for (const [path, csv] of extra_) writeFileSync(path, csv);
  return { code: 0, lines: [...note, `${rows.length} rows written to ${out}${summary}`, ...extra_.map(([path, , n, k]) => `${n} ${k} rows written to ${path}`)] };
}
