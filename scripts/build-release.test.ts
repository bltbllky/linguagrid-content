import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { describe, it } from 'node:test';

import { partialEnglish, validContent } from './fixtures/valid.ts';
import { RELEASED_LEVELS, RELEASE_MINIMUMS, buildRelease, releaseSummary } from './build-release.ts';
import type { Release } from './build-release.ts';
import type { SentenceFileRow, SentenceStage } from './sentence-stage.ts';
import { loadContent, validateContent, withLegacyTurkish } from './validate.ts';
import type { Content } from './validate.ts';

/** Fixture with both words released in Turkish; English covers `englishReviewed` of them. */
function bilingual(englishReviewed: string[]): Content {
  const content = validContent();
  content.annotations[1].reviewed = true;
  content.translations.tr.words[1].reviewed = true;
  content.translations.en = {
    lang: 'en',
    words: [
      { word_id: 'noun-tandarts', text: 'dentist', reviewed: englishReviewed.includes('noun-tandarts') },
      { word_id: 'verb-lopen', text: 'to walk', reviewed: englishReviewed.includes('verb-lopen') },
    ],
    categories: [{ category_id: 'health', title: 'Health' }],
  };
  return content;
}
const both = ['noun-tandarts', 'verb-lopen'];

/** The fixtures are NT2Lex rows, so these tests build with the block off; the block itself is tested first. */
const build: typeof buildRelease = (content, options) => buildRelease(content, { nt2lexRetired: false, ...options });

function b1Content() {
  const content = validContent();
  content.words[0].cefr = 'B1';
  return content;
}

describe('buildRelease', () => {
  it('blocks NT2Lex-derived words once NT2Lex is retired, and only then (US-023)', () => {
    const opts = { minimums: {}, allowPartial: true };
    assert.throws(() => buildRelease(validContent(), { ...opts, nt2lexRetired: true }), /Release blocked — 2 NT2Lex-derived words \(US-023\)/);
    assert.doesNotThrow(() => buildRelease(validContent(), { ...opts, nt2lexRetired: false }));
    assert.throws(() => buildRelease(validContent(), opts), /Release blocked — 2 NT2Lex-derived words/); // retired by default since release 3
  });

  it('blocks a live C1 word, with or without --allow-partial', () => {
    const content = validContent();
    content.words[0].cefr = 'C1';
    for (const allowPartial of [false, true]) {
      assert.throws(() => build(content, { minimums: {}, allowPartial }), /live word files hold C1 words \(1\)/);
    }
  });

  describe('B2 (T-359)', () => {
    it('pins the released levels and the real minimums', () => {
      assert.deepEqual(RELEASED_LEVELS, ['A1', 'A2', 'B1', 'B2']);
      assert.deepEqual(RELEASE_MINIMUMS, { A1: 400, A2: 600, B1: 600, B2: 1000 });
    });

    const b2Content = () => {
      const content = validContent();
      content.words[0].cefr = 'B2';
      return content;
    };

    it('releases a reviewed B2 word', () => {
      const release = build(b2Content(), { minimums: { A1: 0, A2: 0, B1: 0, B2: 1 }, allowPartial: false });
      assert.ok(JSON.parse(release.files['words.json']).some((w: { id: string }) => w.id === 'noun-tandarts'));
    });

    it('stops under the B2 minimum unless --allow-partial', () => {
      assert.throws(() => build(b2Content(), { minimums: { B2: 2 }, allowPartial: false }), /B2: 1 reviewed words \(minimum 2\)/);
      assert.doesNotThrow(() => build(b2Content(), { minimums: { B2: 2 }, allowPartial: true }));
    });

    it('leaves out a language whose B2 text is unreviewed', () => {
      const content = b2Content();
      content.translations.en = {
        lang: 'en',
        words: [{ word_id: 'noun-tandarts', text: 'dentist', reviewed: false }],
        categories: [{ category_id: 'health', title: 'Health' }],
      };
      const release = build(content, { minimums: { B2: 1 }, allowPartial: false });
      assert.equal(release.excluded.length, 1);
      assert.ok(release.excluded[0].startsWith('en:'));
      assert.deepEqual(release.manifest.languages, ['tr']);
    });
  });

  it('releases a reviewed B1 word (US-022)', () => {
    const release = build(b1Content(), { minimums: { A1: 0, A2: 0, B1: 1 }, allowPartial: false });
    assert.ok(JSON.parse(release.files['words.json']).some((w: { id: string }) => w.id === 'noun-tandarts'));
  });

  it('stops under the B1 minimum unless --allow-partial', () => {
    assert.throws(() => build(b1Content(), { minimums: { B1: 2 }, allowPartial: false }), /B1: 1 reviewed words \(minimum 2\)/);
    assert.doesNotThrow(() => build(b1Content(), { minimums: { B1: 2 }, allowPartial: true }));
  });

  it('leaves out a language whose B1 text is not reviewed', () => {
    const content = b1Content();
    content.translations.en = { ...partialEnglish(), words: [{ word_id: 'noun-tandarts', text: 'dentist', reviewed: false }] };
    const release = build(content, { minimums: { B1: 1 }, allowPartial: false });
    assert.equal(release.excluded.filter((e) => e.startsWith('en:')).length, 1);
    assert.deepEqual(release.manifest.languages, ['tr']);
  });

  it('includes only reviewed words and bumps the content version', () => {
    const release = build(validContent(), { minimums: {}, allowPartial: false });
    assert.equal(release.manifest.content_version, 2);
    assert.deepEqual(
      JSON.parse(release.files['words.json']).map((w: { id: string }) => w.id),
      ['noun-tandarts'],
    );
    assert.equal(JSON.parse(release.files['annotations.json']).length, 1);
  });

  it('lists every file with its sha256 under the versioned release path', () => {
    const release = build(validContent(), { minimums: {}, allowPartial: false });
    assert.deepEqual(
      release.manifest.files.map((f) => f.path),
      ['release/2/words.json', 'release/2/annotations.json', 'release/2/categories.json', 'release/2/translations-tr.json'],
    );
    assert.ok(release.manifest.files.every((f) => /^[0-9a-f]{64}$/.test(f.sha256)));
  });

  it('ships the pre-T-029 shape with Turkish texts and needs a reviewed Turkish translation', () => {
    const content = validContent();
    const release = build(content, { minimums: {}, allowPartial: false });
    assert.equal(release.files['annotations.json'], JSON.stringify([{ ...withLegacyTurkish(content).annotations[0], review_source: undefined }], null, 2) + '\n');
    assert.deepEqual(JSON.parse(release.files['categories.json']), [{ id: 'health', title_tr: 'Sağlık', cefr: 'A1', order: 1 }]);
    content.translations.tr.words[0].reviewed = false;
    assert.equal(build(content, { minimums: {}, allowPartial: false }).files['words.json'], '[]\n');
  });

  it('never ships review_source', () => {
    const content = bilingual(both);
    content.annotations[1].reviewed = true;
    content.annotations[1].review_source = 'roundtrip';
    content.translations.tr.words[1].review_source = 'roundtrip';
    const release = build(content, { minimums: {}, allowPartial: false });
    assert.equal(Object.keys(release.files).length, 5);
    assert.ok(!Object.values(release.files).some((body) => body.includes('review_source')));
  });

  it('keeps min_app_version untouched', () => {
    const content = validContent();
    content.manifest.min_app_version = { ios: '1.2.0', android: '1.3.0' };
    const release = build(content, { minimums: {}, allowPartial: false });
    assert.deepEqual(release.manifest.min_app_version, { ios: '1.2.0', android: '1.3.0' });
  });

  it('fails below the minimum reviewed words per level unless partial releases are allowed', () => {
    const options = { minimums: { A1: 400 }, allowPartial: false };
    assert.throws(() => build(validContent(), options), /A1: 1 reviewed words \(minimum 400\)/);
    assert.doesNotThrow(() => build(validContent(), { ...options, allowPartial: true }));
  });

  it('writes one translation file per language with reviewed texts of released words only', () => {
    const content = bilingual(both);
    content.annotations[1].reviewed = false; // verb-lopen is not released, so no language ships it
    const release = build(content, { minimums: { A1: 1 }, allowPartial: false });
    assert.deepEqual(JSON.parse(release.files['translations-tr.json']), {
      lang: 'tr',
      words: [{ word_id: 'noun-tandarts', text: 'diş hekimi' }],
      categories: [{ category_id: 'health', title: 'Sağlık' }],
    });
    assert.deepEqual(JSON.parse(release.files['translations-en.json']), {
      lang: 'en',
      words: [{ word_id: 'noun-tandarts', text: 'dentist' }],
      categories: [{ category_id: 'health', title: 'Health' }],
    });
  });

  it('lists a fully reviewed language in the manifest with a checksum for every file', () => {
    const release = build(bilingual(both), { minimums: { A1: 2 }, allowPartial: false });
    assert.deepEqual(release.manifest.languages, ['tr', 'en']);
    assert.deepEqual(release.excluded, []);
    assert.deepEqual(Object.keys(release.files), [
      'words.json', 'annotations.json', 'categories.json', 'translations-tr.json', 'translations-en.json',
    ]);
    for (const { path, sha256 } of release.manifest.files) {
      const body = release.files[path.replace('release/2/', '')];
      assert.equal(sha256, createHash('sha256').update(body).digest('hex'), path);
    }
    assert.deepEqual(validateContent({ ...validContent(), manifest: release.manifest }), []);
  });

  it('leaves out a partly reviewed language unless partial releases are allowed', () => {
    const strict = build(bilingual(['noun-tandarts']), { minimums: { A1: 2 }, allowPartial: false });
    assert.deepEqual(strict.manifest.languages, ['tr']);
    assert.equal(strict.files['translations-en.json'], undefined);
    assert.deepEqual(strict.excluded, ['en: A1: 1 reviewed translations (minimum 2)']);
    assert.ok(strict.manifest.files.every((f) => !f.path.includes('translations-en')));

    const partial = build(bilingual(['noun-tandarts']), { minimums: { A1: 2 }, allowPartial: true });
    assert.deepEqual(partial.manifest.languages, ['tr', 'en']);
    assert.equal(JSON.parse(partial.files['translations-en.json']).words.length, 1);
  });

  it('never ships a language without any reviewed translation, even for partial releases', () => {
    const release = build(bilingual([]), { minimums: { A1: 2 }, allowPartial: true });
    assert.deepEqual(release.manifest.languages, ['tr']);
    assert.deepEqual(release.excluded, ['en: A1: 0 reviewed translations (minimum 2)']);
  });

  it('ships Turkish only when no other language file exists', () => {
    const release = build(validContent(), { minimums: { A1: 1 }, allowPartial: false });
    assert.deepEqual(release.manifest.languages, ['tr']);
    assert.deepEqual(release.excluded, []);
  });
});

describe('sentences (T-377)', () => {
  /** 100 A1 words, all released in Turkish and English. */
  function hundred(): Content {
    const content = validContent();
    const ids = Array.from({ length: 100 }, (_, i) => `noun-w${i}`);
    content.words = ids.map((id) => ({ id, lemma_nl: id.slice(5), pos: 'noun', cefr: 'A1', source: 'own' }));
    content.annotations = ids.map((word_id) => ({ word_id, article: 'de', category_id: 'health', reviewed: true }));
    const tr = (lang: string, text: string) => ({
      lang,
      words: ids.map((word_id) => ({ word_id, text, reviewed: true })),
      categories: [{ category_id: 'health', title: 'x' }],
    });
    content.translations = { tr: tr('tr', 'tr') as never, en: tr('en', 'en') as never };
    return content;
  }
  const sentences = (ids: string[], reviewed = true) => ({
    rows: ids.map((word_id) => ({ word_id, nl: `Zin ${word_id}.`, form: 'x', distractors: ['a', 'b', 'c'], reviewed, review_source: 'owner' as const })),
    translations: Object.fromEntries(
      ['tr', 'en'].map((lang) => [lang, ids.map((word_id) => ({ word_id, text: `${lang} ${word_id}`, reviewed, review_source: 'roundtrip' as const }))]),
    ),
  });
  const ids = (n: number) => Array.from({ length: n }, (_, i) => `noun-w${i}`);
  const opts = { minimums: {}, allowPartial: true, nt2lexRetired: false };
  const parse = (r: { files: Record<string, string> }, name: string) => JSON.parse(r.files[name]);

  it('a release without sentences is byte-identical to before', () => {
    const before = buildRelease(hundred(), opts);
    for (const sentencesInput of [undefined, { rows: [], translations: {} }]) {
      const after = buildRelease(hundred(), { ...opts, sentences: sentencesInput });
      assert.deepEqual(after.files, before.files);
      assert.deepEqual(after.manifest, before.manifest);
      assert.deepEqual(after.sentenceNotes, []);
    }
    assert.deepEqual(Object.keys(before.files), ['words.json', 'annotations.json', 'categories.json', 'translations-tr.json', 'translations-en.json']);
  });

  it('writes the A1 rows at 96 of 100 and lists the files in the manifest with their checksums', () => {
    const r = buildRelease(hundred(), { ...opts, sentences: sentences(ids(96)) });
    assert.equal(parse(r, 'sentences.json').length, 96);
    assert.equal(parse(r, 'sentence-translations-en.json').rows.length, 96);
    for (const name of ['sentences.json', 'sentence-translations-tr.json', 'sentence-translations-en.json']) {
      const entry = r.manifest.files.find((f) => f.path.endsWith(`/${name}`));
      assert.equal(entry?.sha256, createHash('sha256').update(r.files[name]).digest('hex'));
    }
    assert.deepEqual(r.manifest.min_app_version, validContent().manifest.min_app_version);
    assert.deepEqual(r.sentenceNotes, []);
  });

  it('writes a cloze: false row with distractors [] and no cloze key, keeping its translations (T-405)', () => {
    const input: SentenceStage = sentences(ids(96));
    input.rows[0] = { ...input.rows[0], cloze: false, distractors: [] } satisfies SentenceFileRow;
    const r = buildRelease(hundred(), { ...opts, sentences: input });
    const rows = parse(r, 'sentences.json');
    assert.deepEqual(rows[0], { word_id: 'noun-w0', nl: 'Zin noun-w0.', form: 'x', distractors: [] });
    assert.deepEqual(rows[1].distractors, ['a', 'b', 'c']);
    assert.equal(rows.some((x: object) => 'cloze' in x), false);
    assert.equal(parse(r, 'sentence-translations-en.json').rows[0].word_id, 'noun-w0');
  });

  it('forces [] and drops cloze for a cloze: false row that still holds distractors (T-405)', () => {
    const input: SentenceStage = sentences(ids(96));
    input.rows[0] = { ...input.rows[0], cloze: false };
    const r = buildRelease(hundred(), { ...opts, sentences: input });
    const rows = parse(r, 'sentences.json');
    assert.deepEqual(rows[0].distractors, []);
    assert.equal(rows.some((x: object) => 'cloze' in x), false);
  });

  it('leaves A1 out at 94 of 100 and says so', () => {
    const r = buildRelease(hundred(), { ...opts, sentences: sentences(ids(94)) });
    assert.deepEqual(r.sentenceNotes, ['Sentences: A1 left out (94%)']);
    assert.deepEqual(Object.keys(r.files).filter((n) => n.startsWith('sentence')), []);
  });

  it('leaves A1 out when its sentences have a Turkish text only and English ships (every shipped language)', () => {
    const s = sentences(ids(100));
    s.translations.en = [];
    const r = buildRelease(hundred(), { ...opts, sentences: s });
    assert.deepEqual(r.sentenceNotes, ['Sentences: A1 left out (0%)']);
    assert.deepEqual(Object.keys(r.files).filter((n) => n.startsWith('sentence')), []);
  });

  it('leaves B1 out at 90 of 100 and ships it at 95 (T-481)', () => {
    const b1 = () => {
      const content = hundred();
      content.words.forEach((w) => (w.cefr = 'B1'));
      return content;
    };
    const out = buildRelease(b1(), { ...opts, sentences: sentences(ids(90)) });
    assert.deepEqual(out.sentenceNotes, ['Sentences: B1 left out (90%)']);
    assert.deepEqual(Object.keys(out.files).filter((n) => n.startsWith('sentence')), []);
    const kept = buildRelease(b1(), { ...opts, sentences: sentences(ids(95)) });
    assert.deepEqual(kept.sentenceNotes, []);
    assert.deepEqual(parse(kept, 'sentences.json').map((r: { word_id: string }) => r.word_id), ids(95));
    assert.equal(parse(kept, 'sentence-translations-en.json').rows.length, 95);
  });

  it('refuses a malformed live row, naming it (a bad file makes every app build reject the update)', () => {
    const bad = sentences(ids(100));
    delete (bad.rows[3] as Partial<(typeof bad.rows)[0]>).form;
    assert.throws(() => buildRelease(hundred(), { ...opts, sentences: bad }), /sentences: noun-w3: form/);
    const noDistractors = sentences(ids(100));
    (noDistractors.rows[4] as { distractors: unknown }).distractors = 'a';
    assert.throws(() => buildRelease(hundred(), { ...opts, sentences: noDistractors }), /sentences: noun-w4: distractors/);
    const noText = sentences(ids(100));
    delete (noText.translations.en[5] as Partial<(typeof noText.translations.en)[0]>).text;
    assert.throws(() => buildRelease(hundred(), { ...opts, sentences: noText }), /sentence-translations-en: noun-w5: text/);
  });

  it('an unreviewed English text drops the row from the English file only; no translation drops the sentence', () => {
    const s = sentences(ids(98));
    s.translations.en[0].reviewed = false;
    s.translations.tr[1].reviewed = false;
    s.translations.en[1].reviewed = false; // noun-w1 has no reviewed text in any language
    const r = buildRelease(hundred(), { ...opts, sentences: s });
    const rows = parse(r, 'sentence-translations-en.json').rows.map((x: { word_id: string }) => x.word_id);
    assert.deepEqual(rows.filter((id: string) => id === 'noun-w0' || id === 'noun-w1'), []);
    assert.equal(parse(r, 'sentence-translations-tr.json').rows.some((x: { word_id: string }) => x.word_id === 'noun-w0'), true);
    assert.equal(parse(r, 'sentences.json').some((x: { word_id: string }) => x.word_id === 'noun-w1'), false);
    assert.equal(parse(r, 'sentences.json').length, 97);
  });

  it('an unreviewed sentence is dropped, and so is a sentence of a word outside the release', () => {
    const s = sentences([...ids(97), 'noun-elsewhere']);
    s.rows[0].reviewed = false;
    const r = buildRelease(hundred(), { ...opts, sentences: s });
    const out = parse(r, 'sentences.json').map((x: { word_id: string }) => x.word_id);
    assert.deepEqual(out.filter((id: string) => id === 'noun-w0' || id === 'noun-elsewhere'), []);
    assert.equal(out.length, 96);
    for (const lang of ['tr', 'en']) {
      assert.equal(parse(r, `sentence-translations-${lang}.json`).rows.some((x: { word_id: string }) => /w0$|elsewhere/.test(x.word_id)), false);
    }
  });

  it('fails when the sentence files exceed 1.5 MB', () => {
    const s = sentences(ids(100));
    s.rows.forEach((row) => (row.nl = 'x'.repeat(16_000)));
    assert.throws(() => buildRelease(hundred(), { ...opts, sentences: s }), /sentence files exceed 1\.5 MB/);
  });

  it('file names never start with translations- and match the sentence pattern', () => {
    const r = buildRelease(hundred(), { ...opts, sentences: sentences(ids(100)) });
    const names = Object.keys(r.files).filter((n) => n.startsWith('sentence'));
    assert.deepEqual(names, ['sentences.json', 'sentence-translations-tr.json', 'sentence-translations-en.json']);
    for (const n of names.slice(1)) assert.match(n, /^sentence-translations-[a-z]{2}\.json$/);
  });

  it('writes exactly the file shapes the app parser accepts (PM decision 2026-11-23)', () => {
    const r = buildRelease(hundred(), { ...opts, sentences: sentences(ids(100)) });
    assert.deepEqual(Object.keys(parse(r, 'sentence-translations-en.json')), ['lang', 'rows']);
    assert.equal(parse(r, 'sentence-translations-en.json').lang, 'en');
    assert.deepEqual(parse(r, 'sentence-translations-en.json').rows[0], { word_id: 'noun-w0', text: 'en noun-w0' });
    const rows = parse(r, 'sentences.json');
    assert.ok(Array.isArray(rows));
    for (const row of rows) assert.deepEqual(Object.keys(row), ['word_id', 'nl', 'form', 'distractors']);
  });

  it('judges each level on its own', () => {
    const content = hundred();
    content.words.forEach((w, i) => (w.cefr = i < 50 ? 'A1' : 'A2'));
    const r = buildRelease(content, { ...opts, sentences: sentences([...ids(50), ...ids(100).slice(50, 70)]) });
    assert.deepEqual(r.sentenceNotes, ['Sentences: A2 left out (40%)']);
    assert.equal(parse(r, 'sentences.json').length, 50);
  });

  it('blocks sentence files at exactly 1.5 MB plus one byte, and accepts exactly 1.5 MB (ADR-027 rule 5, T-1224)', () => {
    const sentenceBytes = (files: Record<string, string>) =>
      Object.entries(files)
        .filter(([name]) => name === 'sentences.json' || name.startsWith('sentence-translations-'))
        .reduce((sum, [, body]) => sum + Buffer.byteLength(body), 0);
    const padded = (extra: number): SentenceStage => {
      const input = sentences(ids(100));
      input.rows[0] = { ...input.rows[0], nl: input.rows[0].nl + 'x'.repeat(extra) };
      return input;
    };
    const extra = 1_500_000 - sentenceBytes(buildRelease(hundred(), { ...opts, sentences: sentences(ids(100)) }).files);
    assert.ok(extra > 0, `extra ${extra}`);
    assert.doesNotThrow(() => buildRelease(hundred(), { ...opts, sentences: padded(extra) }));
    assert.throws(() => buildRelease(hundred(), { ...opts, sentences: padded(extra + 1) }), /exceed 1\.5 MB/);
  });

  it('rounds the left-out percentage down: 946 of 1000 prints 94%, not 95% (T-1224)', () => {
    const all = ids(1000);
    const content = validContent();
    content.words = all.map((id) => ({ id, lemma_nl: id.slice(5), pos: 'noun', cefr: 'A1', source: 'own' }));
    content.annotations = all.map((word_id) => ({ word_id, article: 'de', category_id: 'health', reviewed: true }));
    const tr = (lang: string) => ({
      lang,
      words: all.map((word_id) => ({ word_id, text: lang, reviewed: true })),
      categories: [{ category_id: 'health', title: 'x' }],
    });
    content.translations = { tr: tr('tr') as never, en: tr('en') as never };
    const r = buildRelease(content, { ...opts, sentences: sentences(ids(946)) });
    assert.deepEqual(r.sentenceNotes, ['Sentences: A1 left out (94%)']);
  });
});

describe('language order (T-1224)', () => {
  it('lists tr first and the other languages alphabetically, whatever the insertion order (MC406)', () => {
    const content = bilingual(both);
    const reviewed = (lang: string) => ({
      lang,
      words: both.map((word_id) => ({ word_id, text: lang, reviewed: true })),
      categories: [{ category_id: 'health', title: 'x' }],
    });
    content.translations.fr = reviewed('fr') as never;
    content.translations.de = reviewed('de') as never;
    const release = build(content, { minimums: {}, allowPartial: true, addLanguages: ['fr', 'de'] });
    const codes = release.manifest.languages?.map((l) => (typeof l === 'string' ? l : l.code));
    assert.deepEqual(codes, ['tr', 'de', 'en', 'fr']);
  });
});

describe('buildRelease with a Ukrainian file (T-425)', () => {
  const withUk = (reviewed: string[]) => {
    const content = bilingual(both);
    content.translations.uk = {
      lang: 'uk',
      words: both.map((id) => ({ word_id: id, text: id === 'noun-tandarts' ? 'зубний лікар' : 'ходити', reviewed: reviewed.includes(id) })),
      categories: [{ category_id: 'health', title: 'Здоровʼя' }],
    };
    return content;
  };

  it('leaves uk out under the per-language minimums, even for a partial file', () => {
    const release = build(withUk(['noun-tandarts']), { minimums: { A1: 2 }, allowPartial: false, addLanguages: ['uk'] });
    assert.deepEqual(release.manifest.languages, ['tr', 'en']);
    assert.equal(release.files['translations-uk.json'], undefined);
    assert.deepEqual(release.excluded, ['uk: A1: 1 reviewed translations (minimum 2)']);
  });

  it('leaves uk out of a release unless the manifest lists it or the flag is given (T-449)', () => {
    for (const allowPartial of [false, true]) {
      const release = build(withUk(both), { minimums: { A1: 2 }, allowPartial });
      assert.deepEqual(release.manifest.languages, ['tr', 'en']);
      assert.equal(release.files['translations-uk.json'], undefined);
      assert.deepEqual(release.excluded, ['uk: not live yet (add with --add-language uk after the owner\'s go)']);
    }
  });

  it('includes uk with the flag, as an object with reader_checked false', () => {
    const release = build(withUk(both), { minimums: { A1: 2 }, allowPartial: false, addLanguages: ['uk'] });
    assert.deepEqual(release.manifest.languages, ['tr', 'en', { code: 'uk', reader_checked: false }]);
    assert.equal(JSON.parse(release.files['translations-uk.json']).lang, 'uk');
    assert.deepEqual(release.excluded, []);
  });

  it('keeps a listed uk with its reader_checked value, no flag needed', () => {
    const content = withUk(both);
    content.manifest.languages = ['tr', 'en', { code: 'uk', reader_checked: true }];
    const release = build(content, { minimums: { A1: 2 }, allowPartial: false });
    assert.deepEqual(release.manifest.languages, ['tr', 'en', { code: 'uk', reader_checked: true }]);
  });

  it('turns a plain "uk" in the manifest into reader_checked false', () => {
    const content = withUk(both);
    content.manifest.languages = ['tr', 'en', 'uk'];
    const release = build(content, { minimums: { A1: 2 }, allowPartial: false });
    assert.deepEqual(release.manifest.languages, ['tr', 'en', { code: 'uk', reader_checked: false }]);
  });

  it('the flag never bypasses the minimums', () => {
    const release = build(withUk(['noun-tandarts']), { minimums: { A1: 2 }, allowPartial: false, addLanguages: ['uk'] });
    assert.deepEqual(release.manifest.languages, ['tr', 'en']);
    assert.deepEqual(release.excluded, ['uk: A1: 1 reviewed translations (minimum 2)']);
  });

  it('--add-language en changes nothing, and an old manifest without languages is fine', () => {
    const content = withUk(both);
    delete content.manifest.languages;
    const release = build(content, { minimums: { A1: 2 }, allowPartial: false, addLanguages: ['en'] });
    assert.deepEqual(release.manifest.languages, ['tr', 'en']);
  });

  it('a language with no sentence file does not cost tr and en their sentences', () => {
    const content = withUk(both);
    const ids = both;
    const input: SentenceStage = {
      rows: ids.map((word_id) => ({ word_id, nl: `Zin ${word_id}.`, form: 'x', distractors: ['a', 'b', 'c'], reviewed: true, review_source: 'owner' as const })),
      translations: Object.fromEntries(
        ['tr', 'en'].map((lang) => [lang, ids.map((word_id) => ({ word_id, text: `${lang} ${word_id}`, reviewed: true, review_source: 'roundtrip' as const }))]),
      ),
    };
    const base = build(bilingual(both), { minimums: {}, allowPartial: true, sentences: input });
    const release = build(content, { minimums: {}, allowPartial: true, sentences: input, addLanguages: ['uk'] });
    assert.ok(release.files['sentences.json']);
    assert.equal(release.files['sentence-translations-uk.json'], undefined);
    assert.deepEqual(release.sentenceNotes, []);
    for (const name of ['sentences.json', 'sentence-translations-tr.json', 'sentence-translations-en.json']) {
      assert.equal(release.files[name], base.files[name]);
    }
  });
});

describe('the real content with the unreviewed Arabic file (T-443)', () => {
  // allowPartial: the live content has no B2 words yet, so a release today runs with --allow-partial; ar stays out either way.
  it('builds a release from the repository files that leaves ar out', () => {
    const content = loadContent();
    assert.ok(content.translations.ar, 'data/translations/ar.json is read');
    const release = buildRelease(content, { minimums: RELEASE_MINIMUMS, allowPartial: true });
    const codes = (release.manifest.languages ?? []).map((l) => (typeof l === 'string' ? l : l.code));
    assert.ok(!codes.includes('ar'));
    assert.equal(release.files['translations-ar.json'], undefined);
    assert.ok(release.excluded.some((e) => e.startsWith('ar:')));
  });
});

describe('releaseSummary (T-1180)', () => {
  /** 100 words, all released in Turkish and English; the first 50 are A1, the rest A2. */
  function split(): Content {
    const content = validContent();
    const ids = Array.from({ length: 100 }, (_, i) => `noun-w${i}`);
    content.words = ids.map((id, i) => ({ id, lemma_nl: id.slice(5), pos: 'noun', cefr: i < 50 ? 'A1' : 'A2', source: 'own' }));
    content.annotations = ids.map((word_id) => ({ word_id, article: 'de', category_id: 'health', reviewed: true }));
    const tr = (lang: string) => ({
      lang,
      words: ids.map((word_id) => ({ word_id, text: lang, reviewed: true })),
      categories: [{ category_id: 'health', title: 'x' }],
    });
    content.translations = { tr: tr('tr') as never, en: tr('en') as never };
    return content;
  }
  const ids = (n: number) => Array.from({ length: n }, (_, i) => `noun-w${i}`);
  const rows = (n: number) => ({
    rows: ids(n).map((word_id) => ({ word_id, nl: `Zin ${word_id}.`, form: 'x', distractors: ['a', 'b', 'c'], reviewed: true, review_source: 'owner' as const })),
    translations: Object.fromEntries(
      ['tr', 'en'].map((lang) => [lang, ids(n).map((word_id) => ({ word_id, text: `${lang} ${word_id}`, reviewed: true, review_source: 'roundtrip' as const }))]),
    ),
  });
  const partial = { minimums: {}, allowPartial: true, nt2lexRetired: false };

  it('starts with the release line and counts words and texts per language', () => {
    const release = build(bilingual(both), { minimums: {}, allowPartial: true });
    const lines = releaseSummary(release);
    assert.ok(lines[0].startsWith(`Release ${release.manifest.content_version} (min_app_version `), lines[0]);
    assert.deepEqual(release.manifest.languages, ['tr', 'en']);
    assert.ok(lines.includes('Words: A1 2, A2 0, B1 0, B2 0, total 2'), lines.join('\n'));
    assert.ok(lines.includes('Texts: tr 2, en 2'), lines.join('\n'));
  });

  it('counts a partly reviewed English file by its own rows', () => {
    const release = build(bilingual(['noun-tandarts']), { minimums: {}, allowPartial: true });
    assert.deepEqual(release.manifest.languages, ['tr', 'en']);
    assert.ok(releaseSummary(release).includes('Texts: tr 2, en 1'));
  });

  it('counts sentences per level and sentence texts per language', () => {
    const release = buildRelease(split(), { ...partial, sentences: rows(100) });
    const lines = releaseSummary(release);
    assert.ok(lines.includes('Sentences: A1 50, A2 50, B1 0, B2 0, total 100'), lines.join('\n'));
    assert.ok(lines.includes('Sentence texts: tr 100, en 100'), lines.join('\n'));
  });

  it('prints Sentences: none and Sentence texts: none for a release without sentences', () => {
    const lines = releaseSummary(buildRelease(split(), partial));
    assert.ok(lines.includes('Sentences: none'));
    assert.ok(lines.includes('Sentence texts: none'));
  });

  it('lists every manifest file once, with its byte length and a sha256 recomputed from the body', () => {
    const release = build(bilingual(both), { minimums: {}, allowPartial: true });
    const lines = releaseSummary(release);
    const fileLines = lines.slice(lines.indexOf('Files:') + 1);
    const expected = release.manifest.files.map(({ path }) => {
      const name = path.split('/').pop()!;
      const body = release.files[name];
      return `  ${name} ${Buffer.byteLength(body)} bytes ${createHash('sha256').update(body).digest('hex')}`;
    });
    assert.deepEqual(fileLines, expected);
  });

  it('leaves a language out of the Languages and Texts lines when the release excludes it', () => {
    const content = bilingual(both);
    content.translations.uk = {
      lang: 'uk',
      words: both.map((word_id) => ({ word_id, text: 'x', reviewed: true })),
      categories: [{ category_id: 'health', title: 'Здоровʼя' }],
    };
    const release = build(content, { minimums: {}, allowPartial: true });
    assert.equal(release.excluded.length, 1);
    const lines = releaseSummary(release);
    assert.equal(lines.find((l) => l.startsWith('Languages:')), 'Languages: tr, en');
    assert.equal(lines.find((l) => l.startsWith('Texts:')), 'Texts: tr 2, en 2');
  });

  it('prints a language added with the flag as code and reader_checked', () => {
    const content = bilingual(both);
    content.translations.uk = {
      lang: 'uk',
      words: both.map((word_id) => ({ word_id, text: 'x', reviewed: true })),
      categories: [{ category_id: 'health', title: 'Здоровʼя' }],
    };
    const release: Release = build(content, { minimums: {}, allowPartial: true, addLanguages: ['uk'] });
    assert.ok(releaseSummary(release).includes('Languages: tr, en, uk (reader_checked: false)'));
  });

  it('prints the min_app_version in the release line, or none when the manifest has none (T-1224)', () => {
    const content = bilingual(both);
    (content.manifest as { min_app_version?: unknown }).min_app_version = '1.7.0';
    const withVersion = build(content, { minimums: {}, allowPartial: true });
    assert.equal(releaseSummary(withVersion)[0], `Release ${withVersion.manifest.content_version} (min_app_version "1.7.0")`);
    delete (content.manifest as { min_app_version?: unknown }).min_app_version;
    const without = build(content, { minimums: {}, allowPartial: true });
    assert.ok(releaseSummary(without)[0].endsWith(' (min_app_version none)'), releaseSummary(without)[0]);
  });
});
