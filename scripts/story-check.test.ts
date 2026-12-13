import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, it } from 'node:test';

import { loadIrregularForms, makeInflected } from './inflection.ts';
import { checkRows, lemmaPos, loadFunctionWords } from './sentence-check.ts';
import type { SentenceRow } from './sentence-check.ts';
import { checkSentence, checkStory, isFormOf, splitParticle, storyTokens } from './story-check.ts';
import type { StoryContext, StorySentence, StoryToken } from './story-check.ts';
import { loadContent } from './validate.ts';
import type { Pos, Word } from './validate.ts';

const w = (pos: Pos, lemma_nl: string, cefr: Word['cefr'] = 'A2'): Word => ({ id: `${pos}-${lemma_nl}`, lemma_nl, pos, cefr, source: 'own' });
const WORDS = [
  w('verb', 'uitleggen'), w('verb', 'legen'), w('verb', 'invullen'), w('verb', 'vullen'), w('verb', 'thuisblijven'),
  w('verb', 'blijven', 'A1'), w('verb', 'regenen'), w('verb', 'rennen'), w('verb', 'zitten', 'A1'), w('verb', 'zien', 'A1'),
  w('verb', 'komen', 'A1'), w('verb', 'aankomen'), w('verb', 'ruiken'), w('verb', 'staan', 'A1'), w('verb', 'opstaan'),
  w('verb', 'geven', 'A1'), w('verb', 'uitgeven'), w('verb', 'uitnodigen'), w('verb', 'kijken', 'A1'), w('noun', 'regel'),
  w('noun', 'formulier'), w('noun', 'cadeau'), w('noun', 'ticket'), w('noun', 'lamp', 'A1'), w('noun', 'lampje'), w('noun', 'keuken', 'A1'),
  w('noun', 'pan'), w('noun', 'perron'), w('noun', 'feest'), w('noun', 'buur'),
];
const OPENTAAL = new Set([
  'legt', 'uitlegt', 'vult', 'invult', 'blijft', 'thuisblijft', 'regent', 'regen', 'zit', 'komt', 'aankomt', 'ruikt', 'staat', 'opstaat',
  'geeft', 'uitgeeft', 'nodigt', 'uitnodigt', 'regels', 'cadeaus', 'tickets', 'lampjes', 'keek', 'buren', 'ze', 'het', 'de', 'in', 'op', 'aan', 'uit', 'thuis',
  'hij', 'een', 'en', 'noor', 'formulier', 'keuken', 'pan', 'perron', 'feest', 'zijn',
]);
const FUNCTION = new Set(['ze', 'de', 'het', 'in', 'op', 'aan', 'uit', 'thuis', 'hij', 'een', 'en', 'zijn']);
const ctx: StoryContext = {
  words: new Map(WORDS.map((x) => [x.id, x])),
  openTaal: OPENTAAL,
  irregular: loadIrregularForms(),
  functionWords: FUNCTION,
  names: new Set(['Noor']),
};

/** A sentence whose class (a) tokens are given by a surface -> word id map; everything else is a function word or a name. */
function sen(nl: string, ids: Record<string, string>): StorySentence {
  const tokens: StoryToken[] = storyTokens(nl).map((t) =>
    ids[t.toLowerCase()] ? { t, kind: 'word', word_id: ids[t.toLowerCase()] } : t === 'Noor' ? { t, kind: 'name' } : { t, kind: 'function' },
  );
  return { n: 1, nl, tokens };
}
const codes = (s: StorySentence) => checkSentence(s, ctx).errors.map((e) => e.code);

describe('storyTokens (gap 7)', () => {
  it('strips . ? ! , : and quotes at the ends and keeps apostrophes and hyphens', () => {
    assert.deepEqual(storyTokens('Zij zegt: „Dat is een foto’s-boek, nee?”'), ['Zij', 'zegt', 'Dat', 'is', 'een', 'foto’s-boek', 'nee']);
    assert.deepEqual(storyTokens("Hij komt 's avonds."), ['Hij', 'komt', "'s", 'avonds']);
  });
});

describe('gap 1: split separable verbs', () => {
  it('a particle later in the sentence is checked as particle + token against the stored id', () => {
    assert.deepEqual(codes(sen('Ze legt de regels uit.', { legt: 'verb-uitleggen', regels: 'noun-regel' })), []);
    assert.deepEqual(codes(sen('Ze legt de regels uit.', { legt: 'verb-legen', regels: 'noun-regel' })), ['form-not-of-stored-lemma']);
  });
  it('invullen and thuisblijven', () => {
    assert.deepEqual(codes(sen('Hij vult het formulier in.', { vult: 'verb-invullen', formulier: 'noun-formulier' })), []);
    assert.deepEqual(codes(sen('Hij vult het formulier in.', { vult: 'verb-vullen', formulier: 'noun-formulier' })), ['form-not-of-stored-lemma']);
    assert.deepEqual(codes(sen('Noor blijft thuis.', { blijft: 'verb-thuisblijven' })), []);
    assert.deepEqual(codes(sen('Noor blijft thuis.', { blijft: 'verb-blijven' })), ['form-not-of-stored-lemma']);
  });
  it('splitParticle names the particle or null', () => {
    const verb = ctx.words.get('verb-uitleggen')!;
    assert.equal(splitParticle('legt', verb, ['Ze', 'legt', 'de', 'regels', 'uit'], ctx), 'uit');
    assert.equal(splitParticle('legt', verb, ['Ze', 'legt', 'de', 'regels'], ctx), null);
    assert.equal(splitParticle('regels', ctx.words.get('noun-regel')!, ['regels', 'uit'], ctx), null);
  });
});

describe('gaps 2 and 3: isFormOf', () => {
  it('-s plurals and -jes plurals are forms of the stored lemma when OpenTaal lists them', () => {
    assert.ok(isFormOf('cadeaus', ctx.words.get('noun-cadeau')!, ctx));
    assert.ok(isFormOf('tickets', ctx.words.get('noun-ticket')!, ctx));
    assert.ok(isFormOf('lampjes', ctx.words.get('noun-lampje')!, ctx));
    assert.ok(isFormOf('Cadeau', ctx.words.get('noun-cadeau')!, ctx));
  });
  it('is false when the form is not in OpenTaal', () => {
    const without = { ...ctx, openTaal: new Set([...OPENTAAL].filter((t) => t !== 'cadeaus')) };
    assert.equal(isFormOf('cadeaus', ctx.words.get('noun-cadeau')!, without), false);
  });
  it('gap 4: an irregular past is a form of its lemma', () => {
    assert.ok(isFormOf('keek', ctx.words.get('verb-kijken')!, ctx));
  });
});

describe('gap 5: the stored id decides', () => {
  it('regent is a form of regenen, not of rennen; zit of zitten, not of zien', () => {
    assert.deepEqual(codes(sen('Het regent.', { regent: 'verb-regenen' })), []);
    assert.deepEqual(codes(sen('Het regent.', { regent: 'verb-rennen' })), ['form-not-of-stored-lemma']);
    assert.deepEqual(codes(sen('Hij zit.', { zit: 'verb-zitten' })), []);
    assert.deepEqual(codes(sen('Hij zit.', { zit: 'verb-zien' })), ['form-not-of-stored-lemma']);
  });
  it('a missing or unknown word_id is an error', () => {
    assert.deepEqual(codes(sen('Het regent.', { regent: 'verb-bestaatniet' })), ['bad-word-id']);
  });
});

describe('gap 6: prepositions that look like particles go to a person', () => {
  const forPerson = (s: StorySentence) => checkSentence(s, ctx).forPerson;
  it('aan de pan', () => {
    const s = sen('Hij komt in de keuken en ruikt aan de pan.', { komt: 'verb-komen', keuken: 'noun-keuken', ruikt: 'verb-ruiken', pan: 'noun-pan' });
    assert.deepEqual(codes(s), []);
    assert.equal(forPerson(s).length, 1);
    assert.match(forPerson(s)[0]!.message, /aan/);
  });
  it('op het perron', () => {
    const s = sen('Hij staat op het perron.', { staat: 'verb-staan', perron: 'noun-perron' });
    assert.deepEqual(codes(s), []);
    assert.equal(forPerson(s).length, 1);
  });
  it('geeft ... nodigt ... uit', () => {
    const s = sen('Hij geeft een feest en nodigt zijn buren uit.', { geeft: 'verb-geven', feest: 'noun-feest', nodigt: 'verb-uitnodigen', buren: 'noun-buur' });
    assert.deepEqual(codes(s), []);
    assert.equal(forPerson(s).length, 1);
    assert.match(forPerson(s)[0]!.message, /geeft/);
  });
});

describe('gap 7: end marks', () => {
  it('; ... and - fail with bad-end-mark, . , ? ! : do not', () => {
    for (const end of [';', '...', '-', '…']) assert.deepEqual(codes(sen(`Het regent${end}`, { regent: 'verb-regenen' })), ['bad-end-mark'], end);
    for (const end of ['.', ',', '?', '!', ':']) assert.deepEqual(codes(sen(`Het regent${end}`, { regent: 'verb-regenen' })), [], end);
  });
});

describe('checkStory', () => {
  it('counts tokens per class and reports token text that does not match the sentence', () => {
    const ok = sen('Ze legt de regels uit.', { legt: 'verb-uitleggen', regels: 'noun-regel' });
    const bad = { n: 2, nl: 'Het regent.', tokens: [{ t: 'Het', kind: 'function' }, { t: 'regen', kind: 'word', word_id: 'verb-regenen' }] } as StorySentence;
    const r = checkStory({ id: 's1', sentences: [ok, bad] }, ctx);
    assert.deepEqual(r.errors.map((e) => e.code), ['tokens-mismatch']);
    assert.equal(r.counts.tokens, 7);
    assert.equal(r.counts.a2, 3);
    assert.equal(r.counts.fn, 4);
  });
  it('a function word, name or extra that is not on its list is unknown', () => {
    const s = sen('Noor zit in een cadeau.', { zit: 'verb-zitten', cadeau: 'noun-cadeau' });
    s.tokens[0] = { t: 'Kees', kind: 'name' };
    s.tokens[3] = { t: 'een', kind: 'function' };
    s.tokens[2] = { t: 'in', kind: 'function' };
    s.tokens.push({ t: 'x', kind: 'function' });
    const r = checkStory({ id: 's1', sentences: [s] }, ctx);
    assert.ok(r.errors.some((e) => e.code === 'unknown-name'));
  });
});

describe('the sentence stage does not loosen (criterion 8)', () => {
  const wordlist = join(import.meta.dirname, '..', '.cache', 'b1', 'wordlist.txt');
  it('every live sentence row still passes with the committed irregular rows', { skip: !existsSync(wordlist) }, () => {
    const openTaal = new Set(readFileSync(wordlist, 'utf8').split('\n').map((l) => l.trim().normalize('NFC').toLowerCase()));
    const live = loadContent();
    for (const file of ['data/sentences.json', 'data/sentences/sentences.json']) {
      const rows = JSON.parse(readFileSync(join(import.meta.dirname, '..', file), 'utf8')) as SentenceRow[];
      const words = live.words;
      const { lines, failed } = checkRows(rows, { words, annotations: live.annotations, inflected: makeInflected(openTaal, lemmaPos(words), loadIrregularForms()), functionWords: loadFunctionWords() });
      assert.equal(failed, 0, lines.slice(0, 5).join('\n'));
    }
  });
});
