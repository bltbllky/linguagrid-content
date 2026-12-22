import assert from 'node:assert/strict';
import { test } from 'node:test';
import { deflateRawSync, crc32 } from 'node:zlib';

import { evaluateSheets, formatReport, readXlsx, type SrcFile } from './ar-ui-verdicts.ts';

// Minimal zip writer for SYNTHETIC test workbooks (deflate). Nothing here is a real reader verdict.
function zip(files: Record<string, string>): Buffer {
  const parts: Buffer[] = [];
  const central: Buffer[] = [];
  let offset = 0;
  for (const [name, text] of Object.entries(files)) {
    const raw = Buffer.from(text);
    const data = deflateRawSync(raw);
    const nameBuf = Buffer.from(name);
    const head = Buffer.alloc(30);
    head.writeUInt32LE(0x04034b50, 0);
    head.writeUInt16LE(8, 8);
    head.writeUInt32LE(crc32(raw), 14);
    head.writeUInt32LE(data.length, 18);
    head.writeUInt32LE(raw.length, 22);
    head.writeUInt16LE(nameBuf.length, 26);
    const cd = Buffer.alloc(46);
    cd.writeUInt32LE(0x02014b50, 0);
    cd.writeUInt16LE(8, 10);
    cd.writeUInt32LE(crc32(raw), 16);
    cd.writeUInt32LE(data.length, 20);
    cd.writeUInt32LE(raw.length, 24);
    cd.writeUInt16LE(nameBuf.length, 28);
    cd.writeUInt32LE(offset, 42);
    parts.push(head, nameBuf, data);
    central.push(cd, nameBuf);
    offset += 30 + nameBuf.length + data.length;
  }
  const cdBuf = Buffer.concat(central);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0);
  end.writeUInt16LE(Object.keys(files).length, 10);
  end.writeUInt32LE(cdBuf.length, 12);
  end.writeUInt32LE(offset, 16);
  return Buffer.concat([...parts, cdBuf, end]);
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
/** Rows of cells; a string cell is shared-string (`s`) when `shared` is given, else inline. */
function sheetXml(rows: string[][], shared?: string[]): string {
  const col = (i: number) => String.fromCharCode(65 + i);
  const body = rows
    .map(
      (r, y) =>
        `<row r="${y + 1}">` +
        r
          .map((v, x) => {
            if (v === '') return '';
            if (shared) return `<c r="${col(x)}${y + 1}" t="s"><v>${shared.push(v) - 1}</v></c>`;
            return `<c r="${col(x)}${y + 1}" t="inlineStr"><is><t>${esc(v)}</t></is></c>`;
          })
          .join('') +
        '</row>',
    )
    .join('');
  return `<worksheet><sheetData>${body}</sheetData></worksheet>`;
}
function workbook(texts: string[][], questions: string[][], useShared: boolean): Buffer {
  const shared: string[] | undefined = useShared ? [] : undefined;
  const files: Record<string, string> = {
    'xl/workbook.xml':
      '<workbook xmlns:r="r"><sheets><sheet name="Read first" sheetId="1" r:id="rId1"/><sheet name="Texts" sheetId="2" r:id="rId2"/><sheet name="5 questions" sheetId="3" r:id="rId3"/></sheets></workbook>',
    'xl/_rels/workbook.xml.rels':
      '<Relationships><Relationship Id="rId1" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Target="/xl/worksheets/sheet2.xml"/><Relationship Target="worksheets/sheet3.xml" Id="rId3" /></Relationships>',
    'xl/worksheets/sheet1.xml': sheetXml([['Read first']], shared),
    'xl/worksheets/sheet2.xml': sheetXml(texts, shared),
    'xl/worksheets/sheet3.xml': sheetXml(questions, shared),
  };
  if (shared) files['xl/sharedStrings.xml'] = `<sst>${shared.map((s) => `<si><t>${esc(s)}</t></si>`).join('')}</sst>`;
  return zip(files);
}

const H = ['No', 'Where', 'Turkish', 'English', 'Arabic', 'Verdict', 'Better Arabic or note'];
const QH = ['No', 'Turkish', 'English', 'Your answer'];
// Placeholders AR1..AR9 stand for Arabic texts: the test only needs distinct strings.
const texts = [
  H,
  ['2', 'Button', 't', 'Level: {level}', 'AR1 {level}', 'ok', ''],
  ['3', 'Button', 't', 'Play', 'AR2', 'change', 'NEW2'],
  ['4', 'Button', 't', 'Settings', 'AR3', 'change', ''],
  ['5', 'Button', 't', 'Word', 'AR4 {w}', 'change', 'NEW4 without mark'],
  ['6', 'Button', 't', 'Wow', 'AR5', 'change', 'NEW5!'],
  ['7', 'Button', 't', 'Maybe', 'AR6', 'unsure', 'note six'],
  ['8', 'Button', 't', 'Blank', 'AR7', '', ''],
  ['9', 'Button', 't', 'Odd', 'AR8', 'fine', ''],
  ['10', 'Plural 0', 't', 'Same', 'AR9', 'ok', ''],
  ['11', 'Plural 1', 't', 'Same', 'AR9', 'change', 'NEW9'],
  ['12', 'Plural #', 't', 'Count', 'AR10 #', ' OK ', ''],
  ['A1', 'Helper', 't', 'x', 'AR11', 'change', 'NEW11'],
];
const questions = [QH, ['1', 't', 'Address?', 'masculine is fine'], ['2', 't', 'Digits?', '']];
const src: SrcFile[] = [
  { file: 'sections/a.ts', text: "x: 'AR1 {level}',\ny: 'AR2',\nz: 'AR3',\n" },
  { file: 'sections/b.ts', text: "a: 'AR2',\nb: 'AR4 {w}',\nc: 'AR9',\nd: 'AR10 #',\ne: 'AR5',\nf: 'AR6',\ng: 'AR8',\n" },
];

test('readXlsx reads inline and shared strings, absolute and relative targets', () => {
  for (const shared of [false, true]) {
    const book = readXlsx(workbook(texts, questions, shared));
    assert.deepEqual(book['Texts']![1], texts[1]!.slice(0, 6)); // a trailing empty cell is not stored
    assert.deepEqual(book['5 questions']![1], questions[1]);
    assert.equal(book['Texts']!.length, texts.length);
  }
});

test('readXlsx rejects a file that is not a zip', () => {
  assert.throws(() => readXlsx(Buffer.from('not a zip')), /not a zip/i);
});

test('evaluateSheets reports every verdict, replacement and conflict', () => {
  const { rows, answers } = evaluateSheets(readXlsx(workbook(texts, questions, true)), src);
  const by = Object.fromEntries(rows.map((r) => [r.no, r]));
  assert.equal(by['2']!.action, 'keep');
  assert.deepEqual(by['2']!.found, ['sections/a.ts:1']);
  assert.equal(by['3']!.action, 'replace');
  assert.equal(by['3']!.replacement, 'NEW2');
  assert.deepEqual(by['3']!.found, ['sections/a.ts:2', 'sections/b.ts:1']);
  assert.deepEqual(by['4']!.problems, ['change-without-text']);
  assert.equal(by['4']!.action, 'invalid');
  assert.deepEqual(by['5']!.problems, ['placeholders-changed']);
  assert.deepEqual(by['6']!.problems, ['exclamation-mark']);
  assert.equal(by['7']!.action, 'unsure');
  assert.equal(by['8']!.action, 'pending');
  assert.equal(by['9']!.action, 'invalid');
  assert.deepEqual(by['9']!.problems, ['unknown-verdict:fine']);
  // rows 10 and 11 share a text in the code but got different verdicts
  assert.deepEqual(by['10']!.problems, ['shared-text-conflict:11']);
  assert.deepEqual(by['11']!.problems, ['shared-text-conflict:10']);
  assert.equal(by['12']!.action, 'keep');
  assert.deepEqual(by['A1']!.found, []);
  assert.deepEqual(by['A1']!.problems, ['proposal-not-in-src']);
  assert.deepEqual(answers, [{ no: '1', answer: 'masculine is fine' }]);
});

test('formatReport summarises counts and writes one line per row', () => {
  const { rows, answers } = evaluateSheets(readXlsx(workbook(texts, questions, false)), src);
  const out = formatReport(rows, answers);
  assert.match(out, /keep 3, replace 5, unsure 1, pending 1, invalid 2/);
  assert.match(out, /1 of 5 questions answered/);
  assert.equal(out.split('\n').filter((l) => !l.startsWith('#')).length, rows.length + 3); // summary, answers, header
});

test('an empty Texts sheet or wrong header is rejected', () => {
  assert.throws(() => evaluateSheets(readXlsx(workbook([['No', 'x']], questions, false)), src), /Texts sheet columns/);
});
