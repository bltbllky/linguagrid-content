import { parseCsv } from './import-review.ts';

export interface BlindPassOptions {
  /** Answer columns; default: the columns that are empty in every row of the input sheet. */
  answers?: string[];
  /** Every field of every output line must be quoted (checked on the raw text). */
  allQuoted?: boolean;
  /** Columns the output adds after the input header; they are the answer columns (no detection by emptiness). */
  append?: string[];
}

/** With --append, the output may also drop the input's last column when it is this one (T-615). */
const DROPPABLE_TRAILING = 'context_prev';

/** The most problem lines the CLI prints before it only counts the rest. */
export const MAX_PROBLEM_LINES = 20;

const parse = (text: string): string[][] => {
  const rows = parseCsv(text.replace(/^﻿/, ''));
  while (rows.length > 0 && rows[rows.length - 1].every((c) => c === '')) rows.pop();
  return rows;
};

/** Raw-text scan: line (record) and field numbers, both 1-based, of the fields that do not start with a quote; record 1 is the header. */
function unquotedFields(text: string): { row: number; field: number }[] {
  const found: { row: number; field: number }[] = [];
  let row = 1;
  let field = 1;
  let atStart = true;
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (quoted) {
      if (ch === '"' && text[i + 1] === '"') i++;
      else if (ch === '"') quoted = false;
      continue;
    }
    if (atStart) {
      atStart = false;
      if (ch === '"') {
        quoted = true;
        continue;
      }
      if (ch !== ',' && ch !== '\n' && ch !== '\r') found.push({ row, field });
    }
    if (ch === ',') (field++, (atStart = true));
    else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && text[i + 1] === '\n') i++;
      if (text.slice(i + 1).trim() === '') break;
      (row++, (field = 1), (atStart = true));
    }
  }
  return found;
}

/** Checks a returned blind-pass sheet against the sheet that was sent out; returns the problems (empty when valid). */
export function validateBlindPass(inputCsv: string, outputCsv: string, options: BlindPassOptions = {}): string[] {
  const problems: string[] = [];
  const input = parse(inputCsv);
  const output = parse(outputCsv);
  if (input.length === 0) return ['input sheet is empty'];
  if (output.length === 0) return ['output sheet is empty'];
  const [inHead, ...inRows] = input;
  const [outHead, ...outRows] = output;
  const { append } = options;
  if (append) {
    for (const a of append) if (inHead.includes(a)) problems.push(`append column ${a} is already in the input header`);
    if (problems.length > 0) return problems;
    // T-615: the Dutch-only blind pass gets no context and returns the sheet without the trailing context_prev.
    const full = [...inHead, ...append].join(',');
    const dropped = [...inHead.slice(0, -1), ...append].join(',');
    const trailing = inHead[inHead.length - 1] === DROPPABLE_TRAILING;
    if (outHead.join(',') !== full && !(trailing && outHead.join(',') === dropped)) {
      problems.push(
        trailing
          ? `header differs: input "${inHead.join(',')}" plus appended "${append.join(',')}" or without its trailing context_prev, output "${outHead.join(',')}"`
          : `header differs: input "${inHead.join(',')}" plus appended "${append.join(',')}", output "${outHead.join(',')}"`,
      );
      return problems;
    }
  } else if (inHead.join(',') !== outHead.join(',')) {
    problems.push(`header differs: input "${inHead.join(',')}", output "${outHead.join(',')}"`);
    return problems;
  }
  const answers =
    append ?? options.answers ?? inHead.filter((_, c) => inRows.every((r) => (r[c] ?? '') === ''));
  for (const a of answers) if (!outHead.includes(a)) problems.push(`unknown answer column ${a}`);
  if (problems.length > 0) return problems;

  if (inRows.length !== outRows.length) problems.push(`row count differs: input ${inRows.length}, output ${outRows.length}`);
  const seen = new Set<string>();
  const inIds = new Set(inRows.map((r) => r[0]));
  const n = Math.min(inRows.length, outRows.length);
  const rowOk: boolean[] = [];
  // A missing row shows as the row-count problem plus the shifted positions; no separate line.
  for (let i = 0; i < outRows.length; i++) {
    const id = outRows[i][0];
    if (seen.has(id)) problems.push(`row ${i + 1}: duplicated id ${id}`);
    else if (!inIds.has(id)) problems.push(`row ${i + 1}: extra id ${id}`);
    else if (i < n && inRows[i][0] !== id) problems.push(`row ${i + 1}: expected ${inRows[i][0]}, found ${id}`);
    seen.add(id);
  }

  for (let i = 0; i < outRows.length; i++) {
    const row = outRows[i];
    const label = `row ${i + 1}`;
    if (row.length !== outHead.length) {
      problems.push(`${label}: ${row.length} fields, expected ${outHead.length} (id ${row[0]})`);
      rowOk[i] = false;
    } else rowOk[i] = true;
  }
  const posAt = inHead.indexOf('pos');
  for (let i = 0; i < n; i++) {
    if (!rowOk[i] || inRows[i][0] !== outRows[i][0]) continue;
    outHead.forEach((name, c) => {
      if (answers.includes(name)) {
        if ((outRows[i][c] ?? '') === '' && !(name === 'article_guess' && posAt >= 0 && outRows[i][posAt] !== 'noun'))
          problems.push(`row ${i + 1}: ${name} empty`);
      } else if (outRows[i][c] !== inRows[i][c]) problems.push(`row ${i + 1}: column ${name} changed`);
    });
  }
  if (options.allQuoted) {
    for (const { row, field } of unquotedFields(outputCsv.replace(/^﻿/, '')))
      problems.push(`${row === 1 ? 'header' : `row ${row - 1}`}: field ${field} not quoted`);
  }
  return problems;
}

/** The lines the CLI prints: at most MAX_PROBLEM_LINES problems, then a count of the rest. */
export function formatProblems(problems: string[]): string[] {
  const lines = problems.slice(0, MAX_PROBLEM_LINES).map((p) => `✖ ${p}`);
  if (problems.length > MAX_PROBLEM_LINES) lines.push(`... and ${problems.length - MAX_PROBLEM_LINES} more`);
  return lines;
}
