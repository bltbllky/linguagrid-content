import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, it } from 'node:test';

import { lemmaCandidates, loadIrregularForms, makeInflected, tokenize } from './inflection.ts';
import type { Pos } from './validate.ts';

const LEMMAS = new Map<string, Set<Pos>>();
const add = (pos: Pos, ...lemmas: string[]) => lemmas.forEach((l) => LEMMAS.set(l, (LEMMAS.get(l) ?? new Set()).add(pos)));
add('noun', 'huis', 'man', 'boom', 'foto', 'doos', 'brief', 'kind', 'bak', 'kam', 'ei', 'weg', 'werk');
add('verb', 'wonen', 'werken', 'stoppen', 'gaan', 'bellen', 'opbellen', 'lezen');
add('adj', 'groot');
const OPENTAAL = new Set([
  'huis', 'huizen', 'woon', 'woont', 'woonde', 'gewoond', 'mannen', 'bomen', 'boompje', 'huisje', 'werkt', 'gewerkt', 'grote',
  'stop', 'gestopt', 'gaat', 'foto’s', "foto's", 'dozen', 'brieven', 'kinderen', 'lees', 'leest', 'gelezen', 'opgebeld', 'kantoor',
  'werk', 'ik', 'vergadering', 'doelstelling', 'presentatie', 'werkend', 'mannetje', 'zxqv', 'groter', 'grootste', 'bakker', 'kamer', 'eis', 'weger', 'wegen', 'kamers', 'huizes',
]);
const inflected = makeInflected(OPENTAAL, LEMMAS);

describe('tokenize', () => {
  it('lowercases, splits on spaces, strips the final stop or question mark and keeps hyphens and apostrophes', () => {
    assert.deepEqual(tokenize('Ik woon in een huis.'), ['ik', 'woon', 'in', 'een', 'huis']);
    assert.deepEqual(tokenize('Waar is het e-mailadres van zo’n man?'), ['waar', 'is', 'het', 'e-mailadres', 'van', 'zo’n', 'man']);
    assert.deepEqual(tokenize("Zij maakt foto's, en ik niet."), ['zij', 'maakt', "foto's", 'en', 'ik', 'niet']);
  });
});

describe('the inflection rules', () => {
  const via = (token: string) => inflected(token);
  it('plurals', () => {
    assert.equal(via('huizen'), 'huis');
    assert.equal(via('mannen'), 'man');
    assert.equal(via('bomen'), 'boom');
    assert.equal(via('dozen'), 'doos');
    assert.equal(via('brieven'), 'brief');
    assert.equal(via('kinderen'), 'kind');
    assert.equal(via("foto's"), 'foto');
  });
  it('diminutives', () => {
    assert.equal(via('huisje'), 'huis');
    assert.equal(via('boompje'), 'boom');
    assert.equal(via('mannetje'), 'man');
  });
  it('verb forms and participles, also of a separable verb', () => {
    assert.equal(via('woon'), 'wonen');
    assert.equal(via('woont'), 'wonen');
    assert.equal(via('woonde'), 'wonen');
    assert.equal(via('gewoond'), 'wonen');
    assert.equal(via('werkt'), 'werken');
    assert.equal(via('gewerkt'), 'werken');
    assert.equal(via('werkend'), 'werken');
    assert.equal(via('stop'), 'stoppen');
    assert.equal(via('gestopt'), 'stoppen');
    assert.equal(via('gaat'), 'gaan');
    assert.equal(via('lees'), 'lezen');
    assert.equal(via('gelezen'), 'lezen');
    assert.equal(via('opgebeld'), 'opbellen');
  });
  it('adjective forms', () => {
    assert.equal(via('grote'), 'groot');
    assert.equal(via('groter'), 'groot');
    assert.equal(via('grootste'), 'groot');
  });
  it('suffix rules respect the part of speech: bakker, kamer, eis and weger are not forms of bak, kam, ei and weg', () => {
    for (const t of ['bakker', 'kamer', 'eis', 'weger']) assert.equal(via(t), null, t);
    assert.equal(via('wegen'), 'weg');
  });
  it('a form of no live word, or not in the wordlist, stays unresolved', () => {
    assert.equal(via('zxqv'), null);
    assert.equal(via('woonster'), null);
  });
  it('the preferred lemma wins on an ambiguous form', () => {
    assert.equal(inflected('werkt', 'werken'), 'werken');
    assert.equal(inflected('werkt', 'huis'), 'werken');
  });
});


describe('irregular forms (T-376)', () => {
  const irregular = new Map([['ging', 'gaan'], ['gingen', 'gaan'], ['steden', 'stad'], ['zag', 'zien']]);
  const lemmas = new Map<string, Set<Pos>>([['gaan', new Set<Pos>(['verb'])], ['stad', new Set<Pos>(['noun'])]]);
  const open = new Set(['ging', 'gingen', 'steden', 'zag']);
  const via = makeInflected(open, lemmas, irregular);

  it('resolves an irregular past and plural to a live lemma', () => {
    assert.equal(via('ging'), 'gaan');
    assert.equal(via('gingen'), 'gaan');
    assert.equal(via('steden'), 'stad');
  });
  it('ignores a form whose lemma is not a live word, and stays off without the list', () => {
    assert.equal(via('zag'), null);
    assert.equal(makeInflected(open, lemmas)('ging'), null);
  });
  it('still needs the wordlist', () => {
    assert.equal(makeInflected(new Set(), lemmas, irregular)('ging'), null);
  });
  it('the committed list is lowercase, has no self-mapping and its lemmas are live words', () => {
    const list = loadIrregularForms();
    const live = new Set<string>();
    for (const f of ['words.json', 'words-own.json']) {
      for (const w of JSON.parse(readFileSync(join(import.meta.dirname, '..', 'data', f), 'utf8')) as { lemma_nl: string }[]) live.add(w.lemma_nl);
    }
    assert.ok(list.size > 50);
    for (const [form, lemma] of list) {
      assert.equal(form, form.toLowerCase());
      assert.notEqual(form, lemma);
      assert.ok(live.has(lemma), `${form}: ${lemma} is not a live word`);
    }
    assert.equal(list.get('ging'), 'gaan');
    assert.equal(list.get('steden'), 'stad');
  });
});

describe('story-only noun rules (T-569)', () => {
  it('gap 2: a plain -s plural after any stem resolves in story mode only', () => {
    for (const [form, lemma] of [['cadeaus', 'cadeau'], ['tickets', 'ticket'], ['taxi’s', 'taxi'], ["foto's", 'foto']]) {
      assert.ok(lemmaCandidates(form, { story: true }).noun.includes(lemma), form);
    }
    assert.ok(!lemmaCandidates('cadeaus').noun.includes('cadeau'));
    assert.ok(!lemmaCandidates('tickets').noun.includes('ticket'));
  });
  it('gap 3: -jes plurals resolve to the diminutive', () => {
    assert.ok(lemmaCandidates('lampjes', { story: true }).noun.includes('lampje'));
    assert.ok(lemmaCandidates('kaartjes', { story: true }).noun.includes('kaartje'));
  });
  it('the sentence-stage rules are unchanged: default candidates equal the candidates without the option', () => {
    for (const t of ['cadeaus', 'lampjes', 'huizen', 'tickets', 'wandelt']) assert.deepEqual(lemmaCandidates(t), lemmaCandidates(t, {}));
  });
  it('gap 4: the strong pasts are listed', () => {
    const list = loadIrregularForms();
    assert.equal(list.get('keek'), 'kijken');
    assert.equal(list.get('zei'), 'zeggen');
    assert.equal(list.get('hing'), 'hangen');
  });
});
