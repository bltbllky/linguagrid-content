import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, it } from 'node:test';

const root = path.resolve(import.meta.dirname, '..', '..');
const wordsFile = path.join(root, 'data', 'words.json');

describe('extract CLI once NT2Lex is retired (T-1221)', () => {
  it('exits non-zero with the message, leaves data/words.json alone and creates no .cache', () => {
    const cacheExisted = existsSync(path.join(root, '.cache'));
    const before = readFileSync(wordsFile);
    const run = spawnSync(process.execPath, ['--import', 'tsx', 'scripts/cli/extract.ts'], {
      cwd: root,
      encoding: 'utf8',
      timeout: 20_000,
    });
    assert.notEqual(run.status, 0);
    assert.match(run.stderr, /NT2Lex is retired/);
    assert.ok(readFileSync(wordsFile).equals(before));
    assert.equal(existsSync(path.join(root, '.cache')), cacheExisted);
  });
});
