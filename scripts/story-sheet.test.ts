import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, it } from 'node:test';

import { parseCsv } from './import-review.ts';
import { checkResults, classifyResultVerdict, kindOf, OWNER_HEADER, parseOwnerMarkdown, parseOwnerMarkdownReport, runStorySheet, toKindCsv, toOwnerCsv } from './story-sheet.ts';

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
    assert.equal(runStorySheet([input, '--out', out, '--allow-empty'], root).code, 0);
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

describe('silent drops are loud (review fixes)', () => {
  const tricky = [
    '## A. Flagged',
    '### Part 1',
    '| id | lang | Dutch sentence | current | recommended | Decision (owner) |',
    '|---|---|---|---|---|---|',
    '| x-05-01 | tr | Een. | c1 | r1 | Onay |',
    '### Part 2',
    '| id | lang | Nederlands | current | recommended | Besluit |',
    '|---|---|---|---|---|---|',
    '| x-05-02 | en | Twee. | c2 | r2 | |',
    '',
    '## B. Questions',
    '| Word | Your answer |',
    '|---|---|',
    '| foo | yes |',
    '',
  ].join('\n');

  it('keeps section A after a ### heading and accepts header aliases', () => {
    const { rows, unknown, sections } = parseOwnerMarkdownReport(tricky);
    assert.deepEqual(rows.map((r) => [r.no, r.dutch, r.decision]), [['A1', 'Een.', 'Onay'], ['A2', 'Twee.', '']]);
    assert.deepEqual(unknown, ['Word | Your answer']);
    assert.deepEqual(sections, { A: 2, B: 0 });
  });

  const setup = (md: string) => {
    const root = mkdtempSync(join(tmpdir(), 'sheet-'));
    mkdirSync(join(root, 'data'));
    const input = join(root, 'in.md');
    writeFileSync(input, md);
    return { root, input };
  };

  it('exits 3 and writes nothing when an A or B section yields 0 rows', () => {
    const { root, input } = setup('## A. Flagged\n| Word | Answer |\n|---|---|\n| a | b |\n');
    const out = join(root, 'o.csv');
    const r = runStorySheet([input, '--out', out], root);
    assert.equal(r.code, 3);
    assert.ok(r.lines.some((l) => l.startsWith('skipped table (unknown header) 1 under ') && l.endsWith(': Word | Answer')));
    assert.ok(r.lines.some((l) => l.includes('section A: 0 rows')));
    assert.ok(!existsSync(out));
  });

  it('prints per-section counts and what is not converted', () => {
    const { root, input } = setup(tricky);
    const r = runStorySheet([input, '--out', join(root, 'o.csv'), '--allow-empty'], root);
    assert.equal(r.code, 0);
    assert.ok(r.lines.some((l) => l.includes('A 2, B 0, C 0, D 0, E 0') && !l.includes('not converted')));
    assert.ok(r.lines.some((l) => l.includes('skipped table (unknown header)') && l.endsWith(': Word | Your answer')));
  });

  it('exits 2 with a message for a csv with another header', () => {
    const { root } = setup('x');
    const bad = join(root, 'bad.csv');
    writeFileSync(bad, 'a,b\n1,2\n');
    const r = runStorySheet([bad, '--out', join(root, 'o.csv')], root);
    assert.equal(r.code, 2);
    assert.ok(r.lines[0]!.includes('csv header must be'));
  });

  it('refuses an --out that is a symlink into data/', () => {
    const { root, input } = setup(fx('owner-no-sev.md'));
    symlinkSync(join(root, 'data'), join(root, 'link'));
    assert.equal(runStorySheet([input, '--out', join(root, 'link', 'x.csv')], root).code, 2);
    assert.ok(!existsSync(join(root, 'data', 'x.csv')));
  });
});

describe('tables B, C, D, E (T-747d)', () => {
  const md = fx('tables-bcde.md');
  const setup = (text = md) => {
    const root = mkdtempSync(join(tmpdir(), 'sheet-'));
    mkdirSync(join(root, 'data'));
    const input = join(root, 'in.md');
    writeFileSync(input, text);
    return { root, input, out: join(root, 'o.csv') };
  };

  it('1: reads each kind by its header', () => {
    const { tables } = parseOwnerMarkdownReport(md);
    assert.deepEqual(['A', 'B', 'C', 'D', 'E'].map((k) => tables[k as 'A'].length), [1, 5, 1, 2, 2]);
    assert.deepEqual(
      [['#', 'Word', 'Hint now', 'Your answer'], ['id', 'lang', 'current', 'proposal'], ['Word', 'Class', 'Your answer (add / skip)'], ['row', 'id', 'Dutch now', 'if X']].map(kindOf),
      ['B', 'C', 'D', 'E'],
    );
  });

  it('2: the header decides, not the heading', () => {
    const loose = md.replace('## B. Hint questions', '### no letter').replace('## C. Names', '## Names').replace('## E. Fixes', '# Fixes');
    assert.deepEqual(parseOwnerMarkdownReport(loose).tables.B.length, 5);
    assert.deepEqual(parseOwnerMarkdownReport(loose).tables.C.length, 1);
    assert.deepEqual(parseOwnerMarkdownReport(loose).tables.E.length, 2);
  });

  it('3: a batch 1 B header (Why, Rows (story, sentence)) is still B', () => {
    const b = parseOwnerMarkdownReport(md).tables.B;
    assert.deepEqual([b[4]!.no, b[4]!.finding, b[4]!.recommended, b[4]!.rows], ['B5', 'because', 'rec5', 'x-02-01']);
  });

  it('4 and 12: Your answer is kept verbatim and round-trips through csv', () => {
    const { B, D } = parseOwnerMarkdownReport(md).tables;
    assert.deepEqual(B.map((r) => r.answer), ['Onay', 'keep, as is', 'say "hi", ok', '', 'a | b']);
    assert.deepEqual(D.map((r) => r.answer), ['add', 'skip']);
    assert.equal(D[0]!.note, 'bar');
    const back = parseCsv(toKindCsv('B', B));
    assert.deepEqual(back[0], ['no', 'word', 'rows', 'hint_now', 'finding', 'recommended', 'answer']);
    assert.deepEqual(back.slice(1, 6).map((r) => r[6]), B.map((r) => r.answer));
    assert.deepEqual(back.slice(1, 6).map((r) => r[1]), B.map((r) => r.word));
  });

  it('5: an escaped pipe becomes | and a line break in a cell is quoted', () => {
    const { B } = parseOwnerMarkdownReport(md).tables;
    B[0]!.answer = 'one\ntwo, "x"';
    assert.equal(parseCsv(toKindCsv('B', B))[1]![6], 'one\ntwo, "x"');
    assert.ok(toKindCsv('B', B).includes('"one\ntwo, ""x"""'));
  });

  it('6: an unknown header exits 3, or warns with --allow-empty', () => {
    const { root, input, out } = setup('## C. Names\n| foo | bar |\n|---|---|\n| a | b |\n## A. x\n| id | decision |\n|---|---|\n| x-01-01 | y |\n');
    const r = runStorySheet([input, '--out', out], root);
    assert.equal(r.code, 3);
    assert.ok(r.lines.includes('skipped table (unknown header) 1 under "C. Names": foo | bar'));
    assert.ok(!existsSync(out));
    const ok = runStorySheet([input, '--out', out, '--allow-empty'], root);
    assert.equal(ok.code, 0);
    assert.ok(ok.lines.some((l) => l.startsWith('warning:') && l.includes('skipped table (unknown header) 1 under "C. Names": foo | bar')));
  });

  it('7: CRLF gives the same rows as LF and no \\r in a cell', () => {
    const crlf = parseOwnerMarkdownReport(fx('tables-bcde-crlf.md'));
    assert.deepEqual(crlf.tables, parseOwnerMarkdownReport(md).tables);
    assert.ok(!JSON.stringify(crlf.tables).includes('\\r'));
  });

  it('8: --out under data/ or equal to the input is refused, derived paths too', () => {
    const { root, input } = setup();
    assert.equal(runStorySheet([input, '--out', join(root, 'data', 'x.csv')], root).code, 2);
    assert.equal(runStorySheet([input, '--out', input], root).code, 2);
    assert.deepEqual(readdirSync(join(root, 'data')), []);
    const clash = join(root, 'o.b.csv'); // the derived B path is the input
    copyFileSync(input, clash);
    assert.equal(runStorySheet([clash, '--out', join(root, 'o.csv')], root).code, 2);
    assert.ok(!existsSync(join(root, 'o.csv')));
  });

  it('9: an A-only sheet gives the T-747a csv byte for byte and no kind file', () => {
    const { root, input, out } = setup(fx('owner-with-sev.md'));
    assert.equal(runStorySheet([input, '--out', out, '--allow-empty'], root).code, 0);
    assert.equal(readFileSync(out, 'utf8'), fx('owner-with-sev.expected.csv'));
    assert.deepEqual(readdirSync(root).sort(), ['data', 'in.md', 'o.csv']);
    const full = setup();
    runStorySheet([full.input, '--out', full.out], full.root);
    assert.equal(readFileSync(full.out, 'utf8'), fx('tables-bcde-a.expected.csv'));
  });

  it('10: a b4 style csv is written back identical, without kind files', () => {
    const { root } = setup();
    const src = join(root, 'b4.csv');
    writeFileSync(src, fx('owner-with-sev.expected.csv'));
    const out = join(root, 'again.csv');
    assert.equal(runStorySheet([src, '--out', out], root).code, 0);
    assert.equal(readFileSync(out, 'utf8'), fx('owner-with-sev.expected.csv'));
    assert.deepEqual(readdirSync(root).sort(), ['again.csv', 'b4.csv', 'data', 'in.md']);
  });

  it('11: inputs stay unchanged and no output says reviewed', () => {
    const { root, input, out } = setup();
    const sum = (p: string) => createHash('sha256').update(readFileSync(p)).digest('hex');
    const before = sum(input);
    const r = runStorySheet([input, '--out', out], root);
    assert.equal(r.code, 0);
    assert.equal(sum(input), before);
    const files = readdirSync(root).filter((f) => f.startsWith('o.'));
    assert.deepEqual(files.sort(), ['o.b.csv', 'o.c.csv', 'o.csv', 'o.d.csv', 'o.e.csv']);
    for (const f of files) assert.ok(!readFileSync(join(root, f), 'utf8').includes('reviewed'));
    assert.ok(r.lines.some((l) => l.includes('A 1, B 5, C 1, D 2, E 2')));
    assert.deepEqual(parseCsv(readFileSync(join(root, 'o.e.csv'), 'utf8'))[2], ['E2', '2', 'x-01-02', '', '', '']);
  });
});

describe('story tables, batch 1 C and D, named unknown line (T-747e)', () => {
  const clean = fx('clean-with-story-tables.md');
  const setup = (text: string) => {
    const root = mkdtempSync(join(tmpdir(), 'sheet-'));
    mkdirSync(join(root, 'data'));
    const input = join(root, 'in.md');
    writeFileSync(input, text);
    return { root, input, out: join(root, 'o.csv') };
  };
  const table = (head: string) => `\n${head}\n|---|---|\n| a | b |\n`;

  it('1: a clean sheet exits 0 without --allow-empty and counts the story tables', () => {
    const { root, input, out } = setup(clean);
    const r = runStorySheet([input, '--out', out], root);
    assert.equal(r.code, 0);
    assert.ok(!r.lines.some((l) => l.includes('skipped table')));
    assert.ok(r.lines.some((l) => l.includes('story tables ignored: 2')));
  });

  it('2: a story table is S under ## A., ## B. and a heading without a letter', () => {
    for (const h of ['## A. x', '## B. x', '## Notes']) {
      const { tables, unknown } = parseOwnerMarkdownReport(`${h}${table('|  | tr | en |')}${table('| n | Dutch | Turkish |')}`);
      assert.deepEqual(unknown, []);
      assert.equal(tables.A.length, 0);
      assert.equal(parseOwnerMarkdownReport(`${h}${table('|  | tr | en | |')}`).storyTables, 1);
    }
    assert.equal(kindOf(['', 'tr', 'en']), 'S');
    assert.equal(kindOf(['n', 'Dutch', 'Turkish', 'English']), 'S');
  });

  it('3: an unknown language code or name is not S', () => {
    assert.equal(kindOf(['', 'tr', 'xx']), undefined);
    assert.equal(kindOf(['n', 'Dutch', 'Foo']), undefined);
    assert.equal(kindOf(['', '']), undefined);
  });

  it('4: a truly unknown table is named by position and heading, exit 3 or a warning', () => {
    const { root, input, out } = setup(clean + table('| foo | bar |'));
    const line = 'skipped table (unknown header) 5 under "B. words": foo | bar';
    const r = runStorySheet([input, '--out', out], root);
    assert.equal(r.code, 3);
    assert.ok(r.lines.includes(line));
    assert.deepEqual(readdirSync(root).sort(), ['data', 'in.md']);
    const ok = runStorySheet([input, '--out', out, '--allow-empty'], root);
    assert.equal(ok.code, 0);
    assert.ok(ok.lines.includes(`warning: ${line}`));
    assert.ok(runStorySheet([setup(table('| foo | bar |')).input, '--out', out, '--allow-empty'], root).lines.some((l) => l.endsWith('under "no heading": foo | bar')));
  });

  it('5: an A-shaped table outside ## A/## B is named, under ## A. it converts', () => {
    const a = '| id | decision |\n|---|---|\n| x-01-01 | y |\n';
    const bad = setup(`## C. x\n\n${a}`);
    const r = runStorySheet([bad.input, '--out', bad.out], bad.root);
    assert.equal(r.code, 3);
    assert.ok(r.lines.includes('skipped table (unknown header) 1 under "C. x": A-shaped table outside ## A/## B: id | decision'));
    const good = setup(`## A. x\n\n${a}`);
    assert.equal(runStorySheet([good.input, '--out', good.out], good.root).code, 0);
    assert.equal(parseCsv(readFileSync(good.out, 'utf8')).length, 2);
  });

  it('6: batch 1 C and D keep Your answer verbatim', () => {
    const { root, input, out } = setup(fx('batch1-cd.md'));
    assert.equal(runStorySheet([input, '--out', out, '--allow-empty'], root).code, 0);
    const c = parseCsv(readFileSync(join(root, 'o.c.csv'), 'utf8'));
    const d = parseCsv(readFileSync(join(root, 'o.d.csv'), 'utf8'));
    assert.deepEqual(c[0], ['no', 'name', 'type', 'story', 'recommended', 'answer']);
    assert.deepEqual(d[0], ['no', 'words', 'wanted_for', 'recommended', 'answer']);
    assert.deepEqual(c.slice(1, 4).map((r) => [r[0], r[5]]), [['C1', 'ok'], ['C2', 'a, "b"'], ['C3', '']]);
    assert.deepEqual(d.slice(1, 4).map((r) => [r[0], r[1], r[4]]), [['D1', 'foo bar', 'ok'], ['D2', 'baz', 'a, "b"'], ['D3', 'qux', '']]);
  });

  it('7: a second shape of one letter goes to x.c2.csv, each with its own header', () => {
    const { root, input, out } = setup(fx('unknown-in-b.md'));
    assert.equal(runStorySheet([input, '--out', out], root).code, 0);
    assert.equal(readFileSync(join(root, 'o.c.csv'), 'utf8').split('\n')[0], 'no,id,lang,current,proposal,answer');
    assert.equal(readFileSync(join(root, 'o.c2.csv'), 'utf8').split('\n')[0], 'no,name,type,story,recommended,answer');
    const rev = setup(`${fx('batch1-cd.md')}\n## C. again\n\n| id | lang | current | proposal |\n|---|---|---|---|\n| x-01-01 | nl | a | b |\n`);
    runStorySheet([rev.input, '--out', rev.out], rev.root);
    assert.equal(readFileSync(join(rev.root, 'o.c.csv'), 'utf8').split('\n')[0], 'no,name,type,story,recommended,answer');
    assert.equal(readFileSync(join(rev.root, 'o.c2.csv'), 'utf8').split('\n')[0], 'no,id,lang,current,proposal,answer');
  });

  it('8: the T-747d fixtures give the same kind csv with LF and CRLF', () => {
    const outs = ['tables-bcde.md', 'tables-bcde-crlf.md'].map((f) => {
      const { root, input, out } = setup(fx(f));
      runStorySheet([input, '--out', out], root);
      return ['b', 'c', 'd', 'e'].map((k) => readFileSync(join(root, `o.${k}.csv`), 'utf8')).join('|');
    });
    assert.equal(outs[0], outs[1]);
    assert.ok(outs[0]!.startsWith('no,word,rows,hint_now,finding,recommended,answer\nB1,foo,x-01-01,hint1,f1,rec1,Onay\n'));
    assert.ok(outs[0]!.includes('no,id,lang,current,proposal,answer\nC1,x-01-02,nl,Naam,Andere,\n|no,word,class,note,answer\nD1,foo,noun,bar,add\nD2,baz,verb,,skip\n|'));
  });

  it('9: the A csv stays byte-identical, with story tables around it, and no sidecar', () => {
    const { root, input, out } = setup(fx('owner-with-sev.md'));
    runStorySheet([input, '--out', out, '--allow-empty'], root);
    assert.equal(readFileSync(out, 'utf8'), fx('owner-with-sev.expected.csv'));
    assert.deepEqual(readdirSync(root).sort(), ['data', 'in.md', 'o.csv']);
    const a = setup(clean);
    runStorySheet([a.input, '--out', a.out], a.root);
    const aOnly = readFileSync(a.out, 'utf8');
    assert.equal(aOnly, 'no,id,lang,field,dutch,current,suggestion,reason,severity,recommended,decision\nA1,x-01-01,tr,text,Een kat.,c1,,,,r1,Onay\n');
  });

  it('10: --out under data/ or equal to the input is refused, c2 and d2 paths too', () => {
    const { root, input } = setup(fx('unknown-in-b.md'));
    assert.equal(runStorySheet([input, '--out', join(root, 'data', 'x.csv')], root).code, 2);
    assert.equal(runStorySheet([input, '--out', input], root).code, 2);
    for (const k of ['c2', 'd2']) {
      const clash = join(root, `o.${k}.csv`);
      copyFileSync(input, clash);
      assert.equal(runStorySheet([clash, '--out', join(root, 'o.csv')], root).code, 2);
      assert.ok(!existsSync(join(root, 'o.csv')));
    }
    assert.deepEqual(readdirSync(join(root, 'data')), []);
  });

  it('11: inputs stay unchanged and no output says reviewed', () => {
    const { root, input, out } = setup(fx('unknown-in-b.md') + fx('batch1-cd.md'));
    const sum = (p: string) => createHash('sha256').update(readFileSync(p)).digest('hex');
    const before = sum(input);
    assert.equal(runStorySheet([input, '--out', out, '--allow-empty'], root).code, 0);
    assert.equal(sum(input), before);
    const files = readdirSync(root).filter((f) => f.startsWith('o.'));
    assert.deepEqual(files.sort(), ['o.c.csv', 'o.c2.csv', 'o.csv', 'o.d.csv']);
    for (const f of files) assert.ok(!readFileSync(join(root, f), 'utf8').includes('reviewed'));
  });
});
