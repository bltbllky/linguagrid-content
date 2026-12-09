import { readFileSync, writeFileSync } from 'node:fs';

import { REVIEW_LANGUAGES, isReviewLanguage } from '../languages.ts';
import { loadSentenceStage } from '../sentence-stage.ts';
import { releaseRows, releaseSentenceRows } from '../three-readers.ts';

const USAGE = [
  `Usage: npm run three-readers -- --lang ${REVIEW_LANGUAGES.join('|')} --result <result.csv> --findings <findings.csv> --deepl <rows.csv> [--other-findings <findings.csv>] [--hold id,id] [--dry-run]`,
  '   or: npm run three-readers -- --stage sentences --lang tr|en --result <result.csv> --findings <findings.csv> --deepl <rows.csv> --pivot-out <file> --blind-out <file> [--other-findings <findings.csv>] [--hold id,id] [--dry-run]',
].join('\n');
const args = process.argv.slice(2);
const dryAt = args.indexOf('--dry-run');
if (dryAt >= 0) args.splice(dryAt, 1);
const flag = (name: string): string | undefined => {
  const at = args.indexOf(name);
  if (at < 0) return undefined;
  const value = args[at + 1];
  if (value === undefined || value.startsWith('--')) throw new Error(`${name} needs a value\n${USAGE}`);
  args.splice(at, 2);
  return value;
};
const stage = flag('--stage');
const pivotFile = flag('--pivot-out');
const blindFile = flag('--blind-out');
const lang = flag('--lang');
const resultFile = flag('--result');
const findingsFile = flag('--findings');
const deeplFile = flag('--deepl');
const otherFile = flag('--other-findings');
const hold = flag('--hold');
if (args.length > 0 || !isReviewLanguage(lang) || !resultFile || !findingsFile || !deeplFile) throw new Error(USAGE);
if ((stage === undefined && (pivotFile !== undefined || blindFile !== undefined)) || (stage !== undefined && (stage !== 'sentences' || (lang !== 'tr' && lang !== 'en') || !pivotFile || !blindFile))) throw new Error(USAGE);

const read = (f: string) => readFileSync(f, 'utf8');
const common = {
  result: read(resultFile),
  findings: read(findingsFile),
  deepl: read(deeplFile),
  otherFindings: otherFile ? read(otherFile) : undefined,
  hold: hold?.split(',').map((i) => i.trim()).filter(Boolean),
};
const out =
  stage === 'sentences' && (lang === 'tr' || lang === 'en') && pivotFile && blindFile
    ? releaseSentenceRows({
        ...common,
        lang,
        stored: new Map((loadSentenceStage().translations[lang] ?? []).map((t) => [t.word_id, t.text])),
        pivotOut: read(pivotFile),
        blindOut: read(blindFile),
      })
    : releaseRows({ ...common, lang });

if (dryAt < 0) {
  writeFileSync(resultFile, out.result);
  writeFileSync(findingsFile, out.findings);
}
const { counts, held, released } = out;
console.log(`${lang}: ${counts.read} with a reading, ${counts.eligible} eligible, ${counts.released} released, ${held.length} held`);
for (const why of new Set(held.map((h) => h.why))) {
  console.log(`held (${why}): ${held.filter((h) => h.why === why).map((h) => h.id).join(', ')}`);
}
console.log(`Released without the owner (ADR-019): ${released.join(', ')}`);
if (dryAt >= 0) console.log('Dry run: no file was written.');
