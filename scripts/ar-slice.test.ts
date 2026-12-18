import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
  B1_BATCHES,
  B2_BATCHES,
  SHEET_HEADERS,
  batchTable,
  batchTableCsv,
  csvField,
  findBatch,
  parseBatchTable,
  remainingIds,
  sheetsFor,
  splitBatches,
  sliceWords,
  type SliceWord,
} from './ar-slice.ts';

const word = (id: string, cefr: string, lemma = id): SliceWord => ({ id, lemma_nl: lemma, pos: 'noun', cefr });
const ids = (prefix: string, n: number) => Array.from({ length: n }, (_, i) => `${prefix}-${String(i).padStart(4, '0')}`);

describe('remainingIds', () => {
  it('keeps file order and drops the ids that already have an ar entry', () => {
    const words = [...ids('b1', 10).map((id) => word(id, 'B1')), word('b2-x', 'B2')];
    const done = new Set(['b1-0002', 'b1-0005']);
    const got = remainingIds(words, done, 'B1');
    assert.equal(got.length, 8);
    assert.deepEqual(got, ids('b1', 10).filter((id) => !done.has(id)));
  });
});

describe('splitBatches', () => {
  it('splits 1,014 ids into six batches of 169', () => {
    assert.deepEqual(splitBatches(ids('a', 1014), 6).map((b) => b.length), [169, 169, 169, 169, 169, 169]);
  });
  it('splits 1,572 ids into 157 x 8 then 158 x 2', () => {
    const sizes = splitBatches(ids('a', 1572), 10).map((b) => b.length);
    assert.deepEqual(sizes, [157, 157, 157, 157, 157, 157, 157, 157, 158, 158]);
    assert.equal(sizes.reduce((a, b) => a + b, 0), 1572);
  });
  it('spreads the remainder over the last batches', () => {
    assert.deepEqual(splitBatches(ids('a', 8), 3).map((b) => b.length), [2, 3, 3]);
  });
  it('skips empty parts when there are fewer ids than batches', () => {
    assert.deepEqual(splitBatches(ids('a', 2), 4).map((b) => b.length), [1, 1]);
    assert.deepEqual(splitBatches([], 3), []);
  });
});

describe('batchTable', () => {
  const words = [...ids('b1', 1014).map((id) => word(id, 'B1')), ...ids('b2', 1572).map((id) => word(id, 'B2'))];
  const rows = batchTable(words, new Set());
  it('has 16 rows numbered 2 to 17, each starting after the previous last id', () => {
    assert.equal(rows.length, 16);
    assert.deepEqual(rows.map((r) => r.batch), Array.from({ length: 16 }, (_, i) => i + 2));
    assert.equal(rows.filter((r) => r.level === 'B1').length, B1_BATCHES);
    assert.equal(rows.filter((r) => r.level === 'B2').length, B2_BATCHES);
    const order = words.map((w) => w.id);
    for (let i = 1; i < rows.length; i++) {
      const prev = rows[i - 1]!;
      const row = rows[i]!;
      if (prev.level !== row.level) continue;
      assert.equal(order.indexOf(row.first_id), order.indexOf(prev.last_id) + 1);
    }
    assert.equal(rows[0]!.count, 169);
    assert.equal(rows[15]!.count, 158);
  });
  it('writes the frozen CSV with its header', () => {
    const csv = batchTableCsv(rows);
    assert.equal(csv.split('\n')[0], 'batch,level,count,first_id,last_id');
    assert.equal(csv.split('\n')[1], '2,B1,169,b1-0000,b1-0168');
    assert.ok(csv.endsWith('\n'));
  });
  it('leaves out a level with nothing remaining', () => {
    assert.deepEqual(batchTable([word('x', 'A1')], new Set()), []);
  });
});

describe('sliceWords', () => {
  it('returns the words from first_id to last_id in file order', () => {
    const words = ids('w', 6).map((id) => word(id, 'B1'));
    const got = sliceWords(words, { batch: 2, level: 'B1', count: 3, first_id: 'w-0001', last_id: 'w-0003' });
    assert.deepEqual(got.map((w) => w.id), ['w-0001', 'w-0002', 'w-0003']);
  });
  it('throws when an id is missing or out of order', () => {
    const words = ids('w', 3).map((id) => word(id, 'B1'));
    assert.throws(() => sliceWords(words, { batch: 2, level: 'B1', count: 1, first_id: 'nope', last_id: 'w-0001' }), /nope/);
    assert.throws(() => sliceWords(words, { batch: 2, level: 'B1', count: 1, first_id: 'w-0002', last_id: 'w-0001' }), /order/);
  });
});

describe('sheetsFor', () => {
  const rows = [
    word('noun-a', 'B1', 'aaa'),
    word('noun-b', 'B1', 'a, "b"'),
  ];
  const annotations = [{ word_id: 'noun-a', category_id: 'cat-1' }];
  const arWords = [{ word_id: 'noun-a', text: 'نَصّ' }];
  const sheets = sheetsFor(rows, annotations, arWords);
  it('uses the exact four headers and blank fit and note in fit-in', () => {
    assert.equal(sheets.writerFit.split('\n')[0], 'id,dutch,pos,category,ar,fit,note');
    assert.equal(sheets.fitIn.split('\n')[0], 'id,dutch,pos,category,ar,fit,note');
    assert.equal(sheets.blindPivotIn.split('\n')[0], 'id,dutch,pos,ar,en_back');
    assert.equal(sheets.blindNlIn.split('\n')[0], 'id,dutch,pos,ar_blind_nl,article_guess');
    assert.equal(SHEET_HEADERS.fitIn, 'id,dutch,pos,category,ar,fit,note');
    assert.equal(sheets.fitIn.split('\n')[1], 'noun-a,aaa,noun,cat-1,نَصّ,,');
    assert.equal(sheets.blindNlIn.split('\n')[1], 'noun-a,aaa,noun,,');
  });
  it('quotes a Dutch lemma with a comma and a quote', () => {
    assert.equal(csvField('a, "b"'), '"a, ""b"""');
    assert.match(sheets.fitIn, /noun-b,"a, ""b""",noun,,,,/);
  });
  it('keeps a row with an empty ar cell when the word has no ar entry', () => {
    assert.equal(sheets.blindPivotIn.split('\n')[2], 'noun-b,"a, ""b""",noun,,');
    assert.equal(sheets.blindPivotIn.split('\n').filter(Boolean).length, 3);
  });
  it('matches the pilot header and id column for a 3-row fixture', () => {
    const three = ['noun-presentatie', 'noun-doelstelling', 'noun-brievenbus'].map((id) => word(id, 'B1'));
    const out = sheetsFor(three, [], []);
    const lines = out.blindPivotIn.trimEnd().split('\n');
    assert.equal(lines[0], 'id,dutch,pos,ar,en_back');
    assert.deepEqual(lines.slice(1).map((l) => l.split(',')[0]), ['noun-presentatie', 'noun-doelstelling', 'noun-brievenbus']);
    assert.equal(out.blindNlIn.split('\n')[0], 'id,dutch,pos,ar_blind_nl,article_guess');
  });
});

describe('frozen table round trip', () => {
  const words = [...ids('b1', 12).map((id) => word(id, 'B1')), ...ids('b2', 20).map((id) => word(id, 'B2'))];
  const rows = parseBatchTable(batchTableCsv(batchTable(words, new Set())));
  it('parses what it wrote and finds a batch by its number within the level', () => {
    assert.deepEqual(rows, batchTable(words, new Set()));
    assert.equal(findBatch(rows, 'B1', 2)?.first_id, 'b1-0000');
    assert.equal(findBatch(rows, 'B2', 1)?.batch, 8);
    assert.equal(findBatch(rows, 'B2', 10)?.batch, 17);
    assert.equal(findBatch(rows, 'B1', 8), undefined);
  });
  it('rejects a wrong header or a bad row', () => {
    assert.throws(() => parseBatchTable('a,b\n'), /header/);
    assert.throws(() => parseBatchTable('batch,level,count,first_id,last_id\n2,A1,3,x,y\n'), /Bad batch table row/);
  });
});
