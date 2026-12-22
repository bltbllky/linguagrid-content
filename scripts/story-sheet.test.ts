import assert from 'node:assert/strict';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, it } from 'node:test';

import { parseCsv } from './import-review.ts';
import { checkResults, classifyResultVerdict, OWNER_HEADER, parseOwnerMarkdown, runStorySheet, toOwnerCsv } from './story-sheet.ts';

const fx = (name: string) => readFileSync(new URL(`./fixtures/story-sheet/${name}`, import.meta.url), 'utf8');

describe('parseOwnerMarkdown', () => {
  it('reads tables with and without sev into the same fields', () => {
    const withSev = parseOwnerMarkdown(fx('owner-with-sev.md'));
    const noSev = parseOwnerMarkdown(fx('owner-no-sev.md'));
    assert.deepEqual(Object.keys(withSev[0]!), Object.keys(noSev[0]!));
    assert.equal(withSev[0]!.severity, 'wrong');
    assert.equal(noSev[0]!.severity, '');
    assert.equal(noSev[0]!.recommended, 'rec tr three');
  });

  it('numbers rows A1.. and B1.., skips tables without id and decision', () => {
    const rows = parseOwnerMarkdown(fx('owner-with-sev.md'));
    assert.deepEqual(rows.map((r) => r.no), ['A1', 'A2', 'B1']);
    assert.equal(parseOwnerMarkdown(fx('owner-no-sev.md')).length, 1);
  });

  it('copies decisions unchanged, only trimming the cell padding', () => {
    const rows = parseOwnerMarkdown(fx('owner-with-sev.md'));
    assert.deepEqual(rows.map((r) => r.decision), ['Onay', '', 'onay']);
  });
});

describe('toOwnerCsv', () => {
  it('writes the b4 header with LF and copies decision cells unchanged', () => {
    const out = toOwnerCsv(parseOwnerMarkdown(fx('owner-with-sev.md')));
    assert.ok(!out.includes('\r'));
    assert.equal(out.split('\n')[0], OWNER_HEADER.join(','));
    const back = parseCsv(out).filter((r) => r.length > 1);
    assert.equal(back.length, 4);
    assert.deepEqual(back.map((r) => r[10]), ['decision', 'Onay', '', 'onay']);
  });

  it('round-trips a cell with comma, quote and line break', () => {
    const rows = parseOwnerMarkdown(fx('owner-no-sev.md'));
    rows[0]!.dutch = 'Een, "kat"\nen een hond';
    const back = parseCsv(toOwnerCsv(rows));
    assert.equal(back[1]![4], 'Een, "kat"\nen een hond');
  });
});

describe('result verdicts', () => {
  it('reports a CRLF file as a warning and never as OK\\r', () => {
    const r = checkResults(fx('result-crlf.csv'));
    assert.ok(r.warnings.includes('crlf'));
    assert.deepEqual(r.problems, []);
    assert.deepEqual(r.counts, { ok: 1, owner: 2 });
  });

  it('classifies FLAG and owner alike, OK as ok, the rest as unknown', () => {
    assert.deepEqual(['FLAG', 'owner', 'OK', 'maybe'].map(classifyResultVerdict), ['owner', 'owner', 'ok', 'unknown']);
  });

  it('exits 1 for an unknown verdict and 0 for a crlf warning', () => {
    const dir = mkdtempSync(join(tmpdir(), 'sheet-'));
    const bad = join(dir, 'bad-result.csv');
    writeFileSync(bad, 'id,class,class_nl,verdict\nx-01-01,a,b,maybe\n');
    assert.equal(runStorySheet([bad, '--check-results'], dir).code, 1);
    assert.equal(runStorySheet([new URL('./fixtures/story-sheet/result-crlf.csv', import.meta.url).pathname, '--check-results'], dir).code, 0);
  });
});

describe('runStorySheet', () => {
  const setup = () => {
    const root = mkdtempSync(join(tmpdir(), 'sheet-'));
    mkdirSync(join(root, 'data'));
    const input = join(root, 'in.md');
    writeFileSync(input, fx('owner-no-sev.md'));
    return { root, input };
  };

  it('refuses an --out under data/ with exit 2 and writes nothing', () => {
    const { root, input } = setup();
    const out = join(root, 'data', 'x.csv');
    assert.equal(runStorySheet([input, '--out', out], root).code, 2);
    assert.ok(!existsSync(out));
  });

  it('refuses to overwrite its input', () => {
    const { root, input } = setup();
    assert.equal(runStorySheet([input, '--out', input], root).code, 2);
    assert.equal(readFileSync(input, 'utf8'), fx('owner-no-sev.md'));
  });

  it('writes the csv, and a csv input is a normalising copy', () => {
    const { root, input } = setup();
    const out = join(root, 'out.csv');
    assert.equal(runStorySheet([input, '--out', out], root).code, 0);
    const again = join(root, 'again.csv');
    const crlf = join(root, 'crlf.csv');
    writeFileSync(crlf, readFileSync(out, 'utf8').replace(/\n/g, '\r\n'));
    assert.equal(runStorySheet([crlf, '--out', again], root).code, 0);
    assert.equal(readFileSync(again, 'utf8'), readFileSync(out, 'utf8'));
  });

  it('exits 2 on a missing file or without arguments', () => {
    assert.equal(runStorySheet([], '.').code, 2);
    assert.equal(runStorySheet(['/nonexistent.md'], '.').code, 2);
  });
});
