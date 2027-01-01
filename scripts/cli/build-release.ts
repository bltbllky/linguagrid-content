// npm run release -- [--allow-partial] [--add-language <code>] [--dry-run]  (--dry-run prints the release in numbers and writes nothing, T-1180)
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

import { RELEASE_MINIMUMS, buildRelease, languagesLine, releaseSummary } from '../build-release.ts';
import { loadLiveSentences } from '../stage.ts';
import { loadContent } from '../validate.ts';

const addLanguages = process.argv.flatMap((arg, i, all) => (arg === '--add-language' && all[i + 1] ? [all[i + 1]] : []));
const root = join(import.meta.dirname, '..', '..');
const dry = process.argv.includes('--dry-run');
const release = buildRelease(loadContent(), {
  sentences: loadLiveSentences(root),
  minimums: RELEASE_MINIMUMS,
  allowPartial: process.argv.includes('--allow-partial'),
  addLanguages,
});
const { manifest, files, excluded, sentenceNotes } = release;
if (dry) {
  for (const line of releaseSummary(release)) console.log(line);
  for (const reason of excluded) console.log(`Left out ${reason}`);
  for (const note of sentenceNotes) console.log(note);
  console.log('Dry run: nothing written.');
  process.exit(0);
}
const dir = join(root, 'release', String(manifest.content_version));
mkdirSync(dir, { recursive: true });
for (const [name, body] of Object.entries(files)) writeFileSync(join(dir, name), body);
writeFileSync(join(root, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n');
console.log(`Release ${manifest.content_version}: ${Object.keys(files).join(', ')}`);
console.log(languagesLine(manifest));
for (const reason of excluded) console.log(`Left out ${reason}`);
for (const note of sentenceNotes) console.log(note);
