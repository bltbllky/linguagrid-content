import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

import { evaluateSheets, formatReport, readXlsx, type SrcFile } from '../ar-ui-verdicts.ts';

const USAGE =
  'Usage: npm run ar-ui-verdicts -- <filled-sheet.xlsx> [more.xlsx ...] [--src <dir-or-file>[,..]] [--out report.csv]\n' +
  'Dry run only: reads the filled copies and the Arabic source files, prints the report, changes nothing (--out writes the report).';

const args = process.argv.slice(2);
const flag = (name: string): string | undefined => {
  const at = args.indexOf(`--${name}`);
  return at >= 0 ? args.splice(at, 2)[1] : undefined;
};
const srcArg = flag('src');
const out = flag('out');
if (!args.length || args.some((a) => a.startsWith('--') || !existsSync(a))) {
  console.error(USAGE);
  process.exit(2);
}

const src: SrcFile[] = [];
for (const p of (srcArg ?? '').split(',').filter(Boolean)) {
  const files = statSync(p).isDirectory() ? readdirSync(p).filter((f) => f.endsWith('.ts')).map((f) => join(p, f)) : [p];
  for (const file of files) src.push({ file, text: readFileSync(file, 'utf8') });
}

const reports = args.map((file) => {
  const { rows, answers } = evaluateSheets(readXlsx(readFileSync(file)), src);
  return `== ${file}\n${formatReport(rows, answers)}`;
});
const report = reports.join('\n\n');
if (out) writeFileSync(out, report + '\n');
console.log(report);
