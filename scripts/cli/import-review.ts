import { readFileSync, writeFileSync } from 'node:fs';
import { basename, dirname, join } from 'node:path';

import { applyReview, applySentenceReview, changedFiles } from '../import-review.ts';
import { loadSentenceStage, saveSentenceStage } from '../sentence-stage.ts';
import { loadLiveSentences, mergeStage, stageFiles, takeStage } from '../stage.ts';
import { loadContent } from '../validate.ts';

// CONTENT_ROOT lets the CLI tests run against a temporary copy of the data.
const root = process.env.CONTENT_ROOT ?? join(import.meta.dirname, '..', '..');
const args = process.argv.slice(2);
const langAt = args.indexOf('--lang');
const flag = langAt >= 0 ? args.splice(langAt, 2)[1] : undefined;
const reviewerAt = args.indexOf('--reviewer');
const source = reviewerAt >= 0 ? (args.splice(reviewerAt, 1), 'reviewer' as const) : 'owner';
if (args[args.indexOf('--stage') + 1] === 'sentences') {
  args.splice(args.indexOf('--stage'), 2);
  // --live applies the sheet to the promoted files (data/sentences.json, data/sentence-translations/<lang>.json) instead of the stage.
  const liveAt = args.indexOf('--live');
  const live = liveAt >= 0 ? (args.splice(liveAt, 1), true) : false;
  if (!flag || !args[0]) throw new Error('Usage: npm run import-review -- --stage sentences [--live] --lang tr review/sentences-a1-owner.csv');
  const current = live ? loadLiveSentences(root) : loadSentenceStage(root);
  if (!current) throw new Error('No live sentence file: data/sentences.json');
  const { stage, summary } = applySentenceReview(current, readFileSync(args[0], 'utf8'), flag);
  if (live) {
    const write = (path: string, value: unknown) => writeFileSync(join(root, path), JSON.stringify(value, null, 2) + '\n');
    write('data/sentences.json', stage.rows);
    write(`data/sentence-translations/${flag}.json`, stage.translations[flag]);
  } else saveSentenceStage(stage, flag, root);
  console.log(flag, summary);
  process.exit(0);
}
const stage = takeStage(args);
const file = args[0];
if (!file) throw new Error('Usage: npm run import-review -- [--reviewer] [--stage b1|a1a2|b2|core] review/a1.csv | review/en/a1.csv');
// review/<lang>/<level>.csv names its language; review/<level>.csv is Turkish.
const folder = basename(dirname(file));
const lang = flag ?? (/^[a-z]{2,3}$/.test(folder) ? folder : 'tr');
if (stage && !stage.translations[lang]) throw new Error(`No staged ${lang} file: create data/${stage.name}/translations/${lang}.json first`);
const selectionPath = stage ? `data/${stage.name}/selection.json` : 'data/a2-selection.json';

const { content, excluded, summary } = applyReview(
  stage ? mergeStage(loadContent(), stage) : loadContent(),
  readFileSync(file, 'utf8'),
  lang,
  source,
);
// A removal needs both files; read them before any write so a missing file leaves the data untouched.
const removal = excluded.length
  ? {
      excluded: JSON.parse(readFileSync(join(root, 'data/excluded.json'), 'utf8')) as unknown[],
      selection: JSON.parse(readFileSync(join(root, selectionPath), 'utf8')) as string[] | Record<string, string[]>,
    }
  : undefined;
const write = (path: string, value: unknown) =>
  writeFileSync(join(root, path), JSON.stringify(value, null, 2) + '\n');
for (const [path, value] of Object.entries(stage ? stageFiles(content, stage) : changedFiles(content, lang))) write(path, value);
if (removal) {
  write('data/excluded.json', [...removal.excluded, ...excluded]);
  const removed = new Set(excluded.map((e) => e.id));
  const keep = (ids: string[]) => ids.filter((id) => !removed.has(id));
  // B1 and B2 keep one list; a1a2 keeps { "A1": [...], "A2": [...] }.
  const { selection } = removal;
  write(selectionPath, Array.isArray(selection) ? keep(selection) : Object.fromEntries(Object.entries(selection).map(([k, ids]) => [k, keep(ids)])));
}
console.log(lang, summary);