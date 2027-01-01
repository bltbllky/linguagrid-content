import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { describe, it } from 'node:test';

const root = path.resolve(import.meta.dirname, '..', '..');
const releaseDir = path.join(root, 'release');
const listRelease = () => (existsSync(releaseDir) ? readdirSync(releaseDir).sort() : []);

describe('build-release CLI --dry-run (T-1180)', () => {
  it('prints the summary, leaves out and sentence lines, and writes no release directory or manifest bytes', () => {
    const manifestBefore = readFileSync(path.join(root, 'manifest.json'));
    const releaseBefore = listRelease();
    const run = spawnSync(process.execPath, ['--import', 'tsx', 'scripts/cli/build-release.ts', '--dry-run', '--allow-partial'], {
      cwd: root,
      encoding: 'utf8',
      timeout: 20_000,
    });
    assert.equal(run.status, 0, run.stderr);
    assert.match(run.stdout, /^Release \d+ \(min_app_version /m);
    assert.match(run.stdout, /^Languages: /m);
    assert.ok(run.stdout.endsWith('Dry run: nothing written.\n'), run.stdout);
    const version = /^Release (\d+) \(/m.exec(run.stdout)?.[1];
    assert.ok(version, run.stdout);
    assert.equal(existsSync(path.join(releaseDir, version)), false, `release/${version} must not be created`);
    assert.ok(readFileSync(path.join(root, 'manifest.json')).equals(manifestBefore));
    assert.deepEqual(listRelease(), releaseBefore);
  });
});
