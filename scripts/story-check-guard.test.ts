import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { describe, it } from 'node:test';

import { SKIP_LINE, storyGuard } from './story-check-guard.ts';

const root = join(import.meta.dirname, '..');
const cli = join(root, 'scripts', 'cli', 'story-check.ts');
const run = (...args: string[]) => spawnSync(process.execPath, ['--import', 'tsx', cli, ...args], { cwd: root, encoding: 'utf8' });

describe('story-check guard (T-747c)', () => {
  it('skips only when the default file is absent', () => {
    assert.equal(storyGuard(false, false), 'skip');
    assert.equal(storyGuard(false, true), 'run');
    assert.equal(storyGuard(true, true), 'run');
  });
  it('an explicit missing --file is an error, never a skip', () => {
    assert.equal(storyGuard(true, false), 'missing-file');
  });
  it('CLI: an explicit missing file exits 2 and prints no skip line', () => {
    const r = run('--file', 'data/stories/does-not-exist.json');
    assert.equal(r.status, 2);
    assert.ok(!r.stdout.includes(SKIP_LINE));
  });
  it('CLI: no stories file and no --file prints the skip line and exits 0', { skip: existsSync(join(root, 'data', 'stories', 'stories-a2.json')) }, () => {
    const r = run();
    assert.equal(r.status, 0);
    assert.equal(r.stdout.trim(), SKIP_LINE);
  });
});
