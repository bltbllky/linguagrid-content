import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';

import { MAX_PROBLEM_LINES, formatProblems, validateBlindPass } from './validate-blind-pass.ts';

const review = (name: string): string => readFileSync(join(import.meta.dirname, '..', 'review', name), 'utf8');

const IN = 'id,dutch,pos,ar,en_back\nnoun-mens,mens,noun,إِنْسَان,\nnoun-naam,naam,noun,اِسْم,\nverb-gaan,gaan,verb,ذَهَبَ,\n';
const OUT = 'id,dutch,pos,ar,en_back\nnoun-mens,mens,noun,إِنْسَان,human being\nnoun-naam,naam,noun,اِسْم,name\nverb-gaan,gaan,verb,ذَهَبَ,to go\n';
const quoteAll = (csv: string): string =>
  csv
    .split('\n')
    .map((l) => (l ? l.split(',').map((f) => `"${f}"`).join(',') : l))
    .join('\n');

test('the real A1 sheets are valid', () => {
  for (const kind of ['pivot', 'nl']) {
    assert.deepEqual(validateBlindPass(review(`ar-a1-blind-${kind}-in.csv`), review(`ar-a1-blind-${kind}-out.csv`), {}), []);
  }
});

test('a renamed header cell is one problem naming both headers', () => {
  const p = validateBlindPass(IN, OUT.replace('en_back', 'english'), {});
  assert.equal(p.length, 1);
  assert.match(p[0], /^header differs/);
  assert.match(p[0], /en_back/);
  assert.match(p[0], /english/);
});

test('row count, order, duplicate and extra ids', () => {
  const lines = OUT.trimEnd().split('\n');
  const missing = validateBlindPass(IN, lines.slice(0, 3).join('\n') + '\n', {});
  assert.equal(missing.length, 1);
  assert.match(missing[0], /row count/);

  const swapped = validateBlindPass(IN, [lines[0], lines[2], lines[1], lines[3]].join('\n') + '\n', {});
  assert.deepEqual(swapped, ['row 1: expected noun-mens, found noun-naam', 'row 2: expected noun-naam, found noun-mens']);

  const dup = validateBlindPass(IN, [lines[0], lines[1], lines[2], lines[2], ''].join('\n'), {});
  assert.deepEqual(dup, ['row 3: duplicated id noun-naam']);

  const extra = validateBlindPass(IN, [lines[0], lines[1], lines[2], 'noun-boom,boom,noun,شَجَرَة,tree', ''].join('\n'), {});
  assert.deepEqual(extra, ['row 3: extra id noun-boom']);
});

test('an unquoted comma gives a field-count problem naming the id', () => {
  const bad = OUT.replace('name\n', 'name, the first\n');
  const p = validateBlindPass(IN, bad, {});
  assert.equal(p.length, 1);
  assert.match(p[0], /row 2: 6 fields, expected 5/);
  assert.match(p[0], /noun-naam/);
  assert.deepEqual(validateBlindPass(IN, OUT.replace('name\n', '"name, the first"\n'), {}), []);
});

test('changed input column and empty answer', () => {
  assert.deepEqual(validateBlindPass(IN, OUT.replace(',naam,', ',Naam,'), {}), ['row 2: column dutch changed']);
  assert.deepEqual(validateBlindPass(IN, OUT.replace('name\n', '\n'), {}), ['row 2: en_back empty']);
  assert.deepEqual(validateBlindPass(IN, OUT.replace('اِسْم', 'اسم'), {}), ['row 2: column ar changed']);
});

test('article_guess may be empty only on a non-noun row', () => {
  const inNl = 'id,dutch,pos,ar_blind_nl,article_guess\nnoun-mens,mens,noun,,\nverb-gaan,gaan,verb,,\n';
  const ok = 'id,dutch,pos,ar_blind_nl,article_guess\nnoun-mens,mens,noun,إِنْسَان,de\nverb-gaan,gaan,verb,ذَهَبَ,\n';
  assert.deepEqual(validateBlindPass(inNl, ok, {}), []);
  assert.deepEqual(validateBlindPass(inNl, ok.replace(',de\n', ',\n'), {}), ['row 1: article_guess empty']);
});

test('--answers overrides the detected answer columns', () => {
  const inFilled = 'id,dutch,note\na,één,x\nb,twee,\n';
  assert.deepEqual(validateBlindPass(inFilled, 'id,dutch,note\na,één,y\nb,twee,z\n', { answers: ['note'] }), []);
  assert.deepEqual(validateBlindPass(inFilled, 'id,dutch,note\na,één,y\nb,twee,z\n', { answers: ['nope'] }), ['unknown answer column nope']);
});

test('BOM, CRLF, missing final newline and trailing blank lines are accepted', () => {
  assert.deepEqual(validateBlindPass(IN, '﻿' + OUT.trimEnd().replaceAll('\n', '\r\n'), {}), []);
  assert.deepEqual(validateBlindPass(IN, OUT + '\n\n', {}), []);
  assert.deepEqual(validateBlindPass('﻿' + IN.replaceAll('\n', '\r\n'), OUT, {}), []);
});

test('an empty sheet is reported', () => {
  assert.deepEqual(validateBlindPass('', OUT, {}), ['input sheet is empty']);
  assert.deepEqual(validateBlindPass(IN, '\n', {}), ['output sheet is empty']);
});

test('allQuoted reads the raw text', () => {
  const bare = review('ar-a1-blind-pivot-out.csv');
  const input = review('ar-a1-blind-pivot-in.csv');
  const p = validateBlindPass(input, bare, { allQuoted: true });
  assert.ok(p.length > 0);
  assert.equal(p[0], 'header: field 1 not quoted');
  assert.ok(p.includes('row 1: field 1 not quoted'));
  assert.deepEqual(validateBlindPass(input, bare, { allQuoted: false }), []);
  assert.deepEqual(validateBlindPass(IN, quoteAll(OUT), { allQuoted: true }), []);
  assert.deepEqual(validateBlindPass(IN, '﻿' + quoteAll(OUT).replaceAll('\n', '\r\n'), { allQuoted: true }), []);
});

test('allQuoted handles embedded newlines, doubled quotes and empty fields', () => {
  const inS = 'id,dutch,answer\na,x,\n';
  const out = '"id","dutch","answer"\n"a","x","two\nlines, ""quoted"""\n';
  assert.deepEqual(validateBlindPass(inS, out, { allQuoted: true }), []);
  const bareEmpty = '"id","dutch","answer"\n"a","x",\n';
  assert.deepEqual(validateBlindPass(inS, bareEmpty, { allQuoted: true }), ['row 1: answer empty']);
  const bareMid = '"id","dutch","answer"\n"a",x,"ok"\n';
  assert.deepEqual(validateBlindPass(inS, bareMid, { allQuoted: true }), ['row 1: field 2 not quoted']);
});

test('a real sentence sheet shape (fully quoted, extra answer column) differs in header', () => {
  const inS = 'id,dutch,context_prev\na,Hij wacht.,\n';
  const out = '"id","dutch","en_blind_nl"\n"a","Hij wacht.","He waits."\n';
  assert.match(validateBlindPass(inS, out, {})[0], /^header differs/);
});

test('formatProblems prints 20 lines and a count of the rest', () => {
  const many = Array.from({ length: 27 }, (_, i) => `problem ${i}`);
  const lines = formatProblems(many);
  assert.equal(lines.length, MAX_PROBLEM_LINES + 1);
  assert.equal(lines[0], '✖ problem 0');
  assert.equal(lines.at(-1), '... and 7 more');
  assert.deepEqual(formatProblems(['a']), ['✖ a']);
  assert.deepEqual(formatProblems([]), []);
});

const SENT_PAIRS = [
  ['sentences-b1a-en-blind-nl', 'en_blind_nl'],
  ['sentences-b1a-en-blind-pivot', 'en_blind_pivot'],
] as const;
const STORY_IN = 'id,dutch,context_prev\ns1,Hij wacht.,\ns2,Zij komt.,\ns3,Ze gaan weg.,\n';
const STORY_OUT = 'id,dutch,context_prev,en_blind\ns1,Hij wacht.,,He waits.\ns2,Zij komt.,,She comes.\ns3,Ze gaan weg.,,They leave.\n';

test('append: the real sentence pairs are valid, and one header problem without it', () => {
  for (const [name, col] of SENT_PAIRS) {
    assert.deepEqual(validateBlindPass(review(`${name}.csv`), review(`${name}-out.csv`), { append: [col] }), []);
    const p = validateBlindPass(review(`${name}.csv`), review(`${name}-out.csv`), {});
    assert.equal(p.length, 1);
    assert.match(p[0], /^header differs/);
  }
});

test('append: a wrong or swapped header is one header problem naming both lists', () => {
  const [name] = SENT_PAIRS[0];
  const out = review(`${name}-out.csv`);
  const p = validateBlindPass(review(`${name}.csv`), out, { append: ['en_blind_pivot'] });
  assert.equal(p.length, 1);
  assert.match(p[0], /^header differs: input "id,dutch" plus appended "en_blind_pivot", output "id,dutch,en_blind_nl"/);
  const swapped = 'en_blind,id,dutch\nHe waits.,s1,Hij wacht.\n';
  const q = validateBlindPass('id,dutch\ns1,Hij wacht.\n', swapped, { append: ['en_blind'] });
  assert.equal(q.length, 1);
  assert.match(q[0], /^header differs/);
  const two = validateBlindPass('id,dutch\ns1,x\n', 'id,dutch,a\ns1,x,y\n', { append: ['a', 'b'] });
  assert.deepEqual(two, ['header differs: input "id,dutch" plus appended "a,b", output "id,dutch,a"']);
});

test('append: a story sheet with an always-empty context_prev is valid, not without append', () => {
  assert.deepEqual(validateBlindPass(STORY_IN, STORY_OUT, { append: ['en_blind'] }), []);
  assert.match(validateBlindPass(STORY_IN, STORY_OUT, {})[0], /^header differs/);
});

test('append: a changed input column, even an empty one, is reported', () => {
  const bad = STORY_OUT.replace('s2,Zij komt.,,', 's2,Zij komt.,Eerder,');
  assert.deepEqual(validateBlindPass(STORY_IN, bad, { append: ['en_blind'] }), ['row 2: column context_prev changed']);
});

test('append: an empty appended value, and an unquoted comma in it', () => {
  assert.deepEqual(validateBlindPass(STORY_IN, STORY_OUT.replace('She comes.', ''), { append: ['en_blind'] }), ['row 2: en_blind empty']);
  const p = validateBlindPass(STORY_IN, STORY_OUT.replace('She comes.', 'She comes, now.'), { append: ['en_blind'] });
  assert.equal(p.length, 1);
  assert.match(p[0], /row 2: 5 fields, expected 4/);
  assert.match(p[0], /s2/);
  assert.deepEqual(validateBlindPass(STORY_IN, STORY_OUT.replace('She comes.', '"She comes, now."'), { append: ['en_blind'] }), []);
});

test('append: allQuoted counts fields over the longer header', () => {
  assert.deepEqual(validateBlindPass(STORY_IN, quoteAll(STORY_OUT), { append: ['en_blind'], allQuoted: true }), []);
  const p = validateBlindPass(STORY_IN, STORY_OUT, { append: ['en_blind'], allQuoted: true });
  assert.equal(p[0], 'header: field 1 not quoted');
  assert.ok(p.includes('header: field 4 not quoted'));
  assert.ok(p.includes('row 1: field 4 not quoted'));
});

test('append: a pos column plus an appended column, BOM and CRLF', () => {
  const inP = 'id,dutch,pos\na,huis,noun\n';
  assert.deepEqual(validateBlindPass(inP, 'id,dutch,pos,en\na,huis,noun,house\n', { append: ['en'] }), []);
  assert.deepEqual(validateBlindPass(inP, '﻿id,dutch,pos,en\r\na,huis,noun,house\r\n', { append: ['en'] }), []);
});

test('append: a name already in the input header is refused', () => {
  assert.deepEqual(validateBlindPass(STORY_IN, STORY_OUT, { append: ['dutch'] }), ['append column dutch is already in the input header']);
});

// T-615: the Dutch-only blind pass gets no context, so its sheet drops the trailing context_prev column.
const DUTCH_ONLY = 'id,dutch,en_blind\ns1,Hij wacht.,He waits.\ns2,Zij komt.,She comes.\ns3,Ze gaan weg.,They leave.\n';
const DROPPED_MSG = (out: string): string =>
  `header differs: input "id,dutch,context_prev" plus appended "en_blind" or without its trailing context_prev, output "${out}"`;

test('append: an output that drops the trailing context_prev is valid, not without append', () => {
  assert.deepEqual(validateBlindPass(STORY_IN, DUTCH_ONLY, { append: ['en_blind'] }), []);
  assert.deepEqual(validateBlindPass(STORY_IN, DUTCH_ONLY, {}), ['header differs: input "id,dutch,context_prev", output "id,dutch,en_blind"']);
});

test('append: other dropped, reordered or extra headers are one header problem with the new message', () => {
  for (const out of ['id,en_blind', 'id,dutch,en_blind,context_prev', 'id,dutch,context_prev,en_blind,extra']) {
    assert.deepEqual(validateBlindPass(STORY_IN, `${out}\n`, { append: ['en_blind'] }), [DROPPED_MSG(out)]);
  }
});

test('append: a dropped last column that is not context_prev, or a context_prev not last, keeps the T-577 message', () => {
  assert.deepEqual(validateBlindPass('id,dutch,pos\na,huis,noun\n', 'id,dutch,en\na,huis,house\n', { append: ['en'] }), [
    'header differs: input "id,dutch,pos" plus appended "en", output "id,dutch,en"',
  ]);
  assert.deepEqual(validateBlindPass('id,context_prev,dutch\ns1,,Hij wacht.\n', 'id,dutch,en\ns1,Hij wacht.,He waits.\n', { append: ['en'] }), [
    'header differs: input "id,context_prev,dutch" plus appended "en", output "id,dutch,en"',
  ]);
});

test('append: shape (b) checks changed input, empty appended, ids, order and field counts as shape (a)', () => {
  const opts = { append: ['en_blind'] };
  assert.deepEqual(validateBlindPass(STORY_IN, DUTCH_ONLY.replace('Zij komt.', 'Zij komt niet.'), opts), ['row 2: column dutch changed']);
  assert.deepEqual(validateBlindPass(STORY_IN, DUTCH_ONLY.replace('She comes.', ''), opts), ['row 2: en_blind empty']);
  assert.deepEqual(validateBlindPass(STORY_IN, 'id,dutch,en_blind\ns1,Hij wacht.,He waits.\ns3,Ze gaan weg.,They leave.\ns2,Zij komt.,She comes.\n', opts), [
    'row 2: expected s2, found s3',
    'row 3: expected s3, found s2',
  ]);
  const comma = validateBlindPass(STORY_IN, DUTCH_ONLY.replace('She comes.', 'She comes, now.'), opts);
  assert.equal(comma.length, 1);
  assert.match(comma[0], /^row 2: 4 fields, expected 3 \(id s2\)/);
  assert.deepEqual(validateBlindPass(STORY_IN, DUTCH_ONLY.replace('She comes.', '"She comes, now."'), opts), []);
  assert.deepEqual(validateBlindPass(STORY_IN, quoteAll(DUTCH_ONLY), { ...opts, allQuoted: true }), []);
  assert.equal(validateBlindPass(STORY_IN, DUTCH_ONLY, { ...opts, allQuoted: true }).length, 12);
});
