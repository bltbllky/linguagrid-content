import { existsSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';

import { loadIrregularForms } from '../inflection.ts';
import { loadFunctionWords } from '../sentence-check.ts';
import { checkStory } from '../story-check.ts';
import { SKIP_LINE, storyGuard } from '../story-check-guard.ts';
import type { Story, StoryContext } from '../story-check.ts';
import type { Word } from '../validate.ts';

const root = join(import.meta.dirname, '..', '..');
const read = <T>(file: string): T => JSON.parse(readFileSync(file, 'utf8')) as T;
const at = process.argv.indexOf('--file');
const file = resolve(root, at > 0 ? (process.argv[at + 1] ?? '') : 'data/stories/stories-a2.json');
if (storyGuard(at > 0, existsSync(file)) === 'skip') {
  console.log(SKIP_LINE);
  process.exit(0);
}
const wordlist = join(root, '.cache', 'b1', 'wordlist.txt');
const names = join(dirname(file), 'approved-names.json');
for (const [path, hint] of [[file, 'Usage: npm run story-check -- --file data/stories/stories-a2.json'], [wordlist, 'run "npm run b1-pool -- --fetch" first'], [names, 'approved-names.json must stand beside the story file']] as const) {
  if (!existsSync(path)) {
    console.error(`Missing ${path}; ${hint}`);
    process.exit(2);
  }
}

const own = read<Word[]>(join(root, 'data', 'words-own.json')).filter((w) => w.cefr === 'A1' || w.cefr === 'A2');
const nameFile = read<{ proposed: { name: string }[]; approved: { name: string }[] }>(names);
const ctx: StoryContext = {
  words: new Map(own.map((w) => [w.id, w])),
  openTaal: new Set(readFileSync(wordlist, 'utf8').split('\n').map((l) => l.trim().normalize('NFC').toLowerCase())),
  irregular: loadIrregularForms(),
  functionWords: loadFunctionWords(),
  names: new Set([...nameFile.proposed, ...nameFile.approved].map((n) => n.name)),
  hints: Object.fromEntries(
    ['tr', 'en', 'uk'].map((l) => [l, new Map(read<{ words: { word_id: string; text: string }[] }>(join(root, 'data', 'translations', `${l}.json`)).words.map((r) => [r.word_id, r.text]))]),
  ),
  articles: new Map(read<{ word_id: string; article?: 'de' | 'het' | null }[]>(join(root, 'data', 'annotations.json')).map((a) => [a.word_id, a.article])),
  limits: { sentenceTokens: 12, storyTokens: [90, 130] },
};

const results = read<Story[]>(file).map((s) => checkStory(s, ctx));
const pct = (n: number, d: number) => ((100 * n) / d).toFixed(1);
console.log('| Story | Tokens | Function | A1 | A2 | Names | Glossed extras | Unknown | Known share |');
console.log('|---|---|---|---|---|---|---|---|---|');
const sum = { tokens: 0, fn: 0, a1: 0, a2: 0, name: 0, extra: 0, unknown: 0 };
for (const r of results) {
  const c = r.counts;
  for (const k of Object.keys(sum) as (keyof typeof sum)[]) sum[k] += c[k];
  console.log(`| ${r.story} | ${c.tokens} | ${c.fn} | ${c.a1} | ${c.a2} | ${c.name} | ${c.extra} (${pct(c.extra, c.tokens)}%) | ${c.unknown} | ${pct(c.fn + c.a1 + c.a2 + c.name, c.tokens)}% |`);
}
console.log(`All: ${sum.tokens} tokens (${sum.fn} function, ${sum.a1} A1, ${sum.a2} A2, ${sum.name} names, ${sum.extra} glossed extras), ${sum.unknown} unknown`);
for (const r of results) for (const f of r.forPerson) console.log(`for a person: ${f.where}: ${f.message}`);
const errors = results.flatMap((r) => r.errors);
for (const e of errors) console.error(`${e.code}: ${e.where}: ${e.message}`);
console.log(errors.length ? `${errors.length} error(s)` : 'No errors: every token is a function word, a name, a glossed extra or a form of its stored word.');
process.exit(errors.length ? 1 : 0);
