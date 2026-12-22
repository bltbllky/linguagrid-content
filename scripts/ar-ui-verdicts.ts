import { inflateRawSync } from 'node:zlib';

/**
 * Reads a FILLED copy of the Arabic UI reader sheet (`review/ar-ui-reader-sheet.xlsx`, part 1) or its addendum
 * (`review/ar-ui-reader-addendum.xlsx`, part 2) and reports, per row, what the reader decided. It only reads and
 * reports: the Arabic catalogue lives in the app repo (`src/i18n/sections/*.ts`) and is edited there, by hand, from
 * this report. Sheet "Texts": No, Where, Turkish, English, Arabic (our proposal), Verdict (ok|change|unsure),
 * Better Arabic or note. Sheet "5 questions": No, Turkish, English, Your answer.
 */
export const TEXT_COLUMNS = ['No', 'Where', 'Turkish', 'English', 'Arabic', 'Verdict', 'Better Arabic or note'];

export type Action = 'keep' | 'replace' | 'unsure' | 'pending' | 'invalid';
export interface SrcFile {
  file: string;
  text: string;
}
export interface VerdictRow {
  no: string;
  where: string;
  arabic: string;
  verdict: string;
  action: Action;
  replacement: string;
  note: string;
  /** `file:line` places where the proposal text stands in the given source files. */
  found: string[];
  problems: string[];
}

const unescape = (s: string) =>
  s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, '&');
const text = (x: string) => unescape([...x.matchAll(/<t[^>]*>([^<]*)<\/t>/g)].map((m) => m[1]).join(''));

/** Minimal xlsx (zip + XML) reader: sheet name to rows of strings. Handles inline and shared strings. */
export function readXlsx(buf: Buffer): Record<string, string[][]> {
  const end = buf.lastIndexOf(Buffer.from([0x50, 0x4b, 0x05, 0x06]));
  if (end < 0) throw new Error('Not a zip file (xlsx expected)');
  const entries = new Map<string, Buffer>();
  let at = buf.readUInt32LE(end + 16);
  for (let i = 0; i < buf.readUInt16LE(end + 10); i++) {
    const method = buf.readUInt16LE(at + 10);
    const size = buf.readUInt32LE(at + 20);
    const nameLength = buf.readUInt16LE(at + 28);
    const extra = buf.readUInt16LE(at + 30) + buf.readUInt16LE(at + 32);
    const local = buf.readUInt32LE(at + 42);
    const name = buf.toString('utf8', at + 46, at + 46 + nameLength);
    const start = local + 30 + buf.readUInt16LE(local + 26) + buf.readUInt16LE(local + 28);
    const data = buf.subarray(start, start + size);
    entries.set(name, method === 8 ? inflateRawSync(data) : data);
    at += 46 + nameLength + extra;
  }
  const xml = (name: string) => entries.get(name)?.toString('utf8') ?? '';
  const shared = [...xml('xl/sharedStrings.xml').matchAll(/<si>(.*?)<\/si>/gs)].map((m) => text(m[1]!));
  const attr = (tag: string, name: string) => new RegExp(`\\b${name}="([^"]*)"`).exec(tag)?.[1] ?? '';
  // Attribute order differs between writers (Excel: Id first; openpyxl: Target first).
  const targets = new Map([...xml('xl/_rels/workbook.xml.rels').matchAll(/<Relationship\b[^>]*>/g)].map((m) => [attr(m[0], 'Id'), attr(m[0], 'Target')]));
  const book: Record<string, string[][]> = {};
  for (const sheet of xml('xl/workbook.xml').matchAll(/<sheet\b[^>]*?name="([^"]+)"[^>]*?r:id="([^"]+)"/g)) {
    const target = (targets.get(sheet[2]!) ?? '').replace(/^\/?(xl\/)?/, 'xl/');
    const rows: string[][] = [];
    for (const row of xml(target).matchAll(/<row\b[^>]*>(.*?)<\/row>/gs)) {
      const cells: string[] = [];
      for (const c of row[1]!.matchAll(/<c r="([A-Z]+)\d+"([^>]*?)(?:\/>|>(.*?)<\/c>)/gs)) {
        const col = [...c[1]!].reduce((n, ch) => n * 26 + ch.charCodeAt(0) - 64, 0) - 1;
        const type = /t="(\w+)"/.exec(c[2]!)?.[1];
        const body = c[3] ?? '';
        const v = /<v>([^<]*)<\/v>/.exec(body)?.[1];
        cells[col] = type === 's' ? (shared[Number(v)] ?? '') : type === 'inlineStr' ? text(body) : unescape(v ?? '');
      }
      rows.push(Array.from(cells, (v) => v ?? ''));
    }
    book[unescape(sheet[1]!)] = rows;
  }
  return book;
}

const marks = (s: string) => (s.match(/\{[^}]+\}|#/g) ?? []).sort().join(' ');

/** Turns the "Texts" and "5 questions" sheets into per-row decisions; `src` are files searched for the proposal text. */
export function evaluateSheets(
  book: Record<string, string[][]>,
  src: SrcFile[] = [],
): { rows: VerdictRow[]; answers: { no: string; answer: string }[] } {
  const [header = [], ...body] = book['Texts'] ?? [];
  if (header.slice(0, 7).join() !== TEXT_COLUMNS.join()) throw new Error(`Texts sheet columns must be ${TEXT_COLUMNS.join(', ')}`);
  const rows: VerdictRow[] = [];
  for (const r of body.filter((c) => (c[0] ?? '').trim())) {
    const [no = '', where = '', , , arabic = '', verdictRaw = '', better = ''] = Array.from(r, (c) => c ?? '');
    const verdict = verdictRaw.trim().toLowerCase();
    const problems: string[] = [];
    let action: Action;
    if (!verdict) action = 'pending';
    else if (verdict === 'ok') action = 'keep';
    else if (verdict === 'unsure') action = 'unsure';
    else if (verdict === 'change' && better.trim()) action = 'replace';
    else if (verdict === 'change') (action = 'invalid'), problems.push('change-without-text');
    else (action = 'invalid'), problems.push(`unknown-verdict:${verdict}`);
    const replacement = action === 'replace' ? better.trim() : '';
    if (replacement && marks(replacement) !== marks(arabic)) problems.push('placeholders-changed');
    if (/[!\uFF01]/.test(replacement)) problems.push('exclamation-mark');
    const found: string[] = [];
    // Code writes `{level}` as `${level}` or splits a text around an argument, so match the literal pieces on one line.
    const pieces = arabic.split(/\{[^}]+\}|#/).filter((p) => p.trim());
    for (const f of src) f.text.split('\n').forEach((line, i) => pieces.length && pieces.every((p) => line.includes(p)) && found.push(`${f.file}:${i + 1}`));
    if (src.length && !found.length && action !== 'pending') problems.push('proposal-not-in-src');
    rows.push({ no: no.trim(), where, arabic, verdict, action, replacement, note: action === 'unsure' ? better.trim() : '', found, problems });
  }
  // One text in the code can serve several rows (same string, same key reused); their decisions must agree.
  const byText = new Map<string, VerdictRow[]>();
  for (const row of rows) if (row.arabic && row.action !== 'pending') byText.set(row.arabic, [...(byText.get(row.arabic) ?? []), row]);
  for (const group of byText.values()) {
    if (new Set(group.map((r) => `${r.action}:${r.replacement}`)).size > 1) {
      for (const row of group) row.problems.push(`shared-text-conflict:${group.filter((o) => o !== row).map((o) => o.no).join('+')}`);
    }
  }
  const answers = (book['5 questions'] ?? [])
    .slice(1)
    .filter((c) => (c[3] ?? '').trim())
    .map((c) => ({ no: (c[0] ?? '').trim(), answer: (c[3] ?? '').trim() }));
  return { rows, answers };
}

const csv = (fields: string[]) => fields.map((f) => (/[",\n]/.test(f) ? `"${f.replace(/"/g, '""')}"` : f)).join(',');

/** Plain text: a summary line, the answers count, then a CSV with one line per row, then the answers. */
export function formatReport(rows: VerdictRow[], answers: { no: string; answer: string }[], questions = 5): string {
  const n = (a: Action) => rows.filter((r) => r.action === a).length;
  const lines = [
    `${rows.length} rows: keep ${n('keep')}, replace ${n('replace')}, unsure ${n('unsure')}, pending ${n('pending')}, invalid ${n('invalid')}; ${rows.filter((r) => r.problems.length).length} with problems`,
    `${answers.length} of ${questions} questions answered`,
    csv(['row', 'where', 'action', 'verdict', 'proposal', 'replacement', 'note', 'found_in', 'problems']),
  ];
  for (const r of rows) lines.push(csv([r.no, r.where, r.action, r.verdict, r.arabic, r.replacement, r.note, r.found.join(' '), r.problems.join(' ')]));
  for (const a of answers) lines.push(`# question ${a.no}: ${a.answer}`);
  return lines.join('\n');
}
