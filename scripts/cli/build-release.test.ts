import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { cpSync, existsSync, mkdtempSync, readFileSync, readdirSync, rmSync, symlinkSync, unlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { describe, it } from 'node:test';

const root = path.resolve(import.meta.dirname, '..', '..');
const releaseDir = path.join(root, 'release');
const listRelease = () => (existsSync(releaseDir) ? readdirSync(releaseDir).sort() : []);

// The CLI fixes its root from its own path, so the write-path tests run a temp copy of the content (T-1220).
function tempRepo(): string {
  const dir = mkdtempSync(path.join(tmpdir(), 'build-release-'));
  for (const entry of ['scripts', 'data', 'schema', 'manifest.json', 'package.json', 'tsconfig.json']) {
    cpSync(path.join(root, entry), path.join(dir, entry), { recursive: true });
  }
  symlinkSync(path.join(root, 'node_modules'), path.join(dir, 'node_modules'), 'dir');
  return dir;
}

function removeTempRepo(dir: string) {
  unlinkSync(path.join(dir, 'node_modules'));
  rmSync(dir, { recursive: true, force: true });
}

function runRelease(cwd: string, args: string[]) {
  return spawnSync(process.execPath, ['--import', 'tsx', 'scripts/cli/build-release.ts', ...args], {
    cwd,
    encoding: 'utf8',
    timeout: 60_000,
  });
}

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

describe('build-release CLI retired NT2Lex guard and write path (T-1220, US-023, ADR-022)', () => {
  it('refuses a release through the CLI when an NT2Lex-derived word is live', () => {
    const dir = tempRepo();
    try {
      const template = JSON.parse(readFileSync(path.join(root, 'data', 'words-own.json'), 'utf8'))[0];
      writeFileSync(path.join(dir, 'data', 'words.json'), JSON.stringify([{ ...template, id: 'noun-zzz', lemma_nl: 'zzz', source: 'nt2lex' }]));
      const manifestBefore = readFileSync(path.join(root, 'manifest.json'));
      const releaseBefore = listRelease();
      const run = runRelease(dir, ['--dry-run', '--allow-partial']);
      assert.notEqual(run.status, 0, run.stdout);
      assert.match(run.stderr, /Release blocked — 1 NT2Lex-derived words \(US-023\)/);
      assert.ok(readFileSync(path.join(root, 'manifest.json')).equals(manifestBefore));
      assert.deepEqual(listRelease(), releaseBefore);
    } finally {
      removeTempRepo(dir);
    }
  });

  it('writes release/<n>/ with one file per manifest entry, a matching sha256, and the manifest with content_version + 1', () => {
    const dir = tempRepo();
    try {
      const manifestPath = path.join(dir, 'manifest.json');
      const previous = JSON.parse(readFileSync(manifestPath, 'utf8')).content_version;
      const manifestBefore = readFileSync(path.join(root, 'manifest.json'));
      const releaseBefore = listRelease();
      const run = runRelease(dir, ['--allow-partial']);
      assert.equal(run.status, 0, run.stderr);
      const next = previous + 1;
      assert.ok(run.stdout.startsWith(`Release ${next}:`), run.stdout);
      assert.match(run.stdout, /^Languages: /m);
      const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));
      assert.equal(manifest.content_version, next);
      const releaseFolder = path.join(dir, 'release', String(next));
      assert.ok(existsSync(releaseFolder), `release/${next} must exist`);
      assert.deepEqual(readdirSync(releaseFolder).sort(), manifest.files.map((f: { path: string }) => path.basename(f.path)).sort());
      for (const entry of manifest.files as { path: string; sha256: string }[]) {
        const sha256 = createHash('sha256').update(readFileSync(path.join(dir, entry.path))).digest('hex');
        assert.equal(sha256, entry.sha256, entry.path);
      }
      assert.ok(readFileSync(path.join(root, 'manifest.json')).equals(manifestBefore));
      assert.deepEqual(listRelease(), releaseBefore);
    } finally {
      removeTempRepo(dir);
    }
  });
});
