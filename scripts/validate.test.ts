import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { describe, it } from 'node:test';

import { CARDINALS } from './b1-pool.ts';
import { partialEnglish, validContent } from './fixtures/valid.ts';
import { NT2LEX_RETIRED, fileSourceIssues, loadContent, manifestFileIssues, sentenceSourceIssues, translationReport, validateContent, withLegacyTurkish, wordId } from './validate.ts';

describe('validateContent', () => {
  it('accepts valid content', () => {
    assert.deepEqual(validateContent(validContent()), []);
  });

  it('reports a lemma in NFD form', () => {
    const content = validContent();
    content.words[0] = {
      id: 'noun-café',
      lemma_nl: 'café', // e + combining acute accent (NFD)
      pos: 'noun',
      cefr: 'A1',
      source: 'nt2lex',
    };
    content.annotations[0].word_id = 'noun-café';
    content.translations.tr.words[0].word_id = 'noun-café';
    assert.ok(validateContent(content).includes('noun-café: lemma_nl is not normalised (not NFC)'));
  });

  it('reports text with trailing space', () => {
    const content = validContent();
    content.translations.tr.words[0].text = 'diş hekimi ';
    assert.ok(validateContent(content).includes('translations/tr: noun-tandarts: text is not normalised (trailing space)'));
  });

  it('reports text with leading space', () => {
    const content = validContent();
    content.translations.en = partialEnglish();
    content.translations.en.words[0].text = ' dentist';
    assert.ok(validateContent(content).includes('translations/en: noun-tandarts: text is not normalised (leading space)'));
  });

  it('reports text with double space', () => {
    const content = validContent();
    content.translations.tr.words[0].text = 'diş  hekimi';
    assert.ok(validateContent(content).includes('translations/tr: noun-tandarts: text is not normalised (double space)'));
  });

  it('reports text with tab', () => {
    const content = validContent();
    content.translations.tr.words[0].text = 'diş\thekimi';
    assert.ok(validateContent(content).includes('translations/tr: noun-tandarts: text is not normalised (whitespace other than U+0020)'));
  });

  it('reports text with no-break space', () => {
    const content = validContent();
    content.translations.tr.words[0].text = 'diş hekimi';
    assert.ok(validateContent(content).includes('translations/tr: noun-tandarts: text is not normalised (whitespace other than U+0020)'));
  });

  it('reports category title with trailing space', () => {
    const content = validContent();
    content.translations.tr.categories[0].title = 'Sağlık ';
    assert.ok(validateContent(content).includes('translations/tr: health: title is not normalised (trailing space)'));
  });

  it('reports case-only text pairs as an error', () => {
    const content = validContent();
    content.translations.en = {
      lang: 'en',
      words: [
        { word_id: 'noun-tandarts', text: 'dentist', reviewed: true },
        { word_id: 'verb-lopen', text: 'Dentist', reviewed: false },
      ],
      categories: [],
    };
    const errors = validateContent(content);
    assert.ok(errors.some((e) => e.includes('translations/en: noun-tandarts, verb-lopen: texts differ only in case')));
  });

  it('allows identical text in case-only pairs (no error)', () => {
    const content = validContent();
    content.translations.en = {
      lang: 'en',
      words: [
        { word_id: 'noun-tandarts', text: 'dentist', reviewed: true },
        { word_id: 'verb-lopen', text: 'dentist', reviewed: false },
      ],
      categories: [],
    };
    assert.ok(validateContent(content).every((e) => !e.includes('texts differ only in case')));
  });

  it('still reports empty text only once (no normalisation error)', () => {
    const content = validContent();
    content.translations.en = {
      lang: 'en',
      words: [{ word_id: 'noun-tandarts', text: '  ', reviewed: true, review_source: 'owner' }],
      categories: [],
    };
    assert.deepEqual(
      validateContent(content).filter((e) => e.includes('noun-tandarts')),
      ['translations/en: noun-tandarts: empty text']
    );
  });

  it('reports a word without a Turkish translation or without an annotation', () => {
    const content = validContent();
    content.translations.tr.words[1].text = ' ';
    assert.ok(validateContent(content).includes('verb-lopen: missing Turkish translation'));

    content.translations.tr.words.pop();
    assert.ok(validateContent(content).includes('verb-lopen: missing Turkish translation'));

    content.annotations.pop();
    assert.ok(validateContent(content).includes('verb-lopen: missing annotation'));
  });

  it('reports a noun without an article and an article on a non-noun', () => {
    const content = validContent();
    content.annotations[0].article = null;
    content.annotations[1].article = 'de';
    assert.deepEqual(validateContent(content), [
      'noun-tandarts: noun without de/het article',
      'verb-lopen: article on a verb',
    ]);
  });

  /** The noun of `validContent()` renamed to `lemma`, with the given article. */
  const nounNamed = (lemma: string, article: 'de' | 'het' | null) => {
    const content = validContent();
    const id = `noun-${lemma}`;
    content.words[0] = { ...content.words[0], id, lemma_nl: lemma };
    content.annotations[0] = { ...content.annotations[0], word_id: id, article };
    content.translations.tr.words[0] = { ...content.translations.tr.words[0], word_id: id };
    return content;
  };

  it('accepts a cardinal number noun without an article (ADR-018 rule 3)', () => {
    assert.deepEqual(validateContent(nounNamed('dertien', null)), []);
    assert.deepEqual(validateContent(nounNamed('een', null)), []);
    assert.deepEqual(validateContent(nounNamed('miljard', null)), []);
  });

  it('still accepts a cardinal number noun that has an article', () => {
    assert.deepEqual(validateContent(nounNamed('dertien', 'de')), []);
    assert.deepEqual(validateContent(nounNamed('honderd', 'het')), []);
  });

  it('still reports a noun without an article that is not a cardinal number', () => {
    assert.deepEqual(validateContent(nounNamed('huis', null)), ['noun-huis: noun without de/het article']);
    assert.deepEqual(validateContent(nounNamed('dertienhoek', null)), ['noun-dertienhoek: noun without de/het article']);
  });

  it('keeps the closed set of cardinal numbers at 32 words', () => {
    assert.equal(CARDINALS.length, 32);
  });

  it('reports duplicate ids and ids that do not match the lemma', () => {
    const content = validContent();
    content.words.push({ ...content.words[0] });
    content.words[1].id = 'verb-rennen';
    const errors = validateContent(content);
    assert.ok(errors.includes('noun-tandarts: duplicate word id'));
    assert.ok(errors.includes('verb-rennen: id does not match lemma "lopen" (expected verb-lopen)'));
  });

  it('reports words longer than 12 letters', () => {
    const content = validContent();
    content.words[0] = { ...content.words[0], id: 'noun-telefoonnummers', lemma_nl: 'telefoonnummers' };
    content.annotations[0].word_id = 'noun-telefoonnummers';
    content.translations.tr.words[0].word_id = 'noun-telefoonnummers';
    assert.ok(validateContent(content).includes('noun-telefoonnummers: longer than 12 letters'));
  });

  it('reports unknown categories and annotations for unknown words', () => {
    const content = validContent();
    content.annotations[0].category_id = 'kitchen';
    content.annotations.push({ ...content.annotations[1], word_id: 'noun-ghost' });
    const errors = validateContent(content);
    assert.ok(errors.includes('noun-tandarts: unknown category "kitchen"'));
    assert.ok(errors.includes('noun-ghost: annotation for an unknown word'));
  });

  it('reports schema violations', () => {
    const content = validContent();
    (content.manifest as { content_version: unknown }).content_version = 'one';
    assert.match(validateContent(content)[0], /^manifest: \/content_version must be integer/);
  });
});

describe('validateContent — manifest languages (T-449)', () => {
  const withLanguages = (languages: unknown) => {
    const content = validContent();
    (content.manifest as { languages: unknown }).languages = languages;
    return validateContent(content);
  };

  it('accepts strings and { code, reader_checked } objects', () => {
    assert.deepEqual(withLanguages(['tr', 'en', { code: 'uk', reader_checked: false }]), []);
  });

  it('rejects an object without reader_checked, a non-boolean one and an extra key', () => {
    for (const bad of [{ code: 'uk' }, { code: 'uk', reader_checked: 'no' }, { code: 'uk', reader_checked: true, extra: 1 }]) {
      const errors = withLanguages(['tr', 'en', bad]);
      assert.ok(errors.length > 0 && errors.every((e) => e.startsWith('manifest: /languages/2')), errors.join('\n'));
    }
  });
});

describe('validateContent — translation files', () => {
  it('accepts an incomplete English file and requires a Turkish one', () => {
    const content = validContent();
    content.translations.en = partialEnglish();
    assert.deepEqual(validateContent(content), []);
    delete (content.translations as Record<string, unknown>).tr;
    assert.deepEqual(validateContent(content), ['translations: data/translations/tr.json is missing']);
  });

  it('reports unknown or duplicate ids, empty texts, a wrong lang and missing Turkish titles', () => {
    const content = validContent();
    const en = { ...partialEnglish(), lang: 'nl' };
    en.words.push({ word_id: 'noun-ghost', text: 'ghost', reviewed: false });
    en.words.push({ word_id: 'noun-tandarts', text: 'dental surgeon', reviewed: false });
    en.words.push({ word_id: 'verb-lopen', text: '  ', reviewed: false });
    en.categories = [{ category_id: 'kitchen', title: 'Kitchen' }, { category_id: 'health', title: ' ' }];
    en.categories.push({ category_id: 'health', title: 'Health' });
    content.translations.en = en;
    content.translations.tr.categories = [];
    assert.deepEqual(validateContent(content), [
      'health: missing Turkish category title',
      'translations/en: lang "nl" does not match the file name',
      'translations/en: noun-ghost: unknown word id',
      'translations/en: noun-tandarts: duplicate word id',
      'translations/en: verb-lopen: empty text',
      'translations/en: kitchen: unknown category id',
      'translations/en: health: empty title',
      'translations/en: health: duplicate category id',
    ]);
  });

  it('reports schema violations in a translation file', () => {
    const content = validContent();
    (content.translations.tr.words[0] as { reviewed: unknown }).reviewed = 'yes';
    assert.match(validateContent(content)[0], /^translations\/tr: \/words\/0\/reviewed must be boolean/);
  });

  it('accepts deprecated text_tr and title_tr only when they equal tr.json', () => {
    const content = withLegacyTurkish(validContent());
    assert.deepEqual(validateContent(content), []);
    assert.deepEqual(Object.keys(content.annotations[0]), ['word_id', 'text_tr', 'article', 'category_id', 'reviewed', 'review_source']);
    assert.deepEqual(content.categories[0], { id: 'health', title_tr: 'Sağlık', cefr: 'A1', order: 1 });
    content.annotations[0].text_tr = 'doktor';
    content.categories[0].title_tr = 'Saglik';
    assert.deepEqual(validateContent(content), [
      'noun-tandarts: deprecated text_tr differs from data/translations/tr.json',
      'health: deprecated title_tr differs from data/translations/tr.json',
    ]);
  });
});

describe('review_source', () => {
  it('is required exactly when an entry is reviewed', () => {
    assert.deepEqual(validateContent(validContent()), []);
    const noSource = validContent();
    delete noSource.annotations[0].review_source;
    assert.deepEqual(validateContent(noSource), ['noun-tandarts: reviewed without review_source']);
    const noReview = validContent();
    noReview.annotations[1].review_source = 'roundtrip';
    assert.deepEqual(validateContent(noReview), ['verb-lopen: review_source without reviewed']);
    const noTurkish = validContent();
    delete noTurkish.translations.tr.words[0].review_source;
    assert.deepEqual(validateContent(noTurkish), ['translations/tr: noun-tandarts: reviewed without review_source']);
  });

  it('rejects an unknown source', () => {
    const content = validContent();
    content.translations.en = partialEnglish();
    (content.translations.en.words[0] as { review_source: string }).review_source = 'robot';
    assert.deepEqual(validateContent(content), [
      'translations/en: /words/0/review_source must be equal to one of the allowed values',
    ]);
  });

  it('is kept on legacy annotations only when present', () => {
    const { annotations } = withLegacyTurkish(validContent());
    assert.equal(Object.keys(annotations[0]).at(-1), 'review_source');
    assert.equal(annotations[0].review_source, 'owner');
    assert.equal('review_source' in annotations[1], false);
  });
});

describe('translationReport', () => {
  it('reports coverage per language and level and warns about shared prompt texts', () => {
    const content = validContent();
    content.translations.en = partialEnglish();
    assert.deepEqual(translationReport(content), [
      'tr A1: 2 translated, 1 reviewed (0 by round trip) / 2 words',
      'en A1: 1 translated, 1 reviewed (0 by round trip) / 2 words',
    ]);
    content.translations.tr.words[0].review_source = 'roundtrip';
    assert.equal(translationReport(content)[0], 'tr A1: 2 translated, 1 reviewed (1 by round trip) / 2 words');
    content.translations.tr.words[0].review_source = 'owner';
    content.translations.en.words.push({ word_id: 'verb-lopen', text: 'Dentist ', reviewed: false });
    assert.equal(translationReport(content).at(-1), '⚠ en: "dentist" is shared by noun-tandarts, verb-lopen');
  });
});

describe('wordId', () => {
  it('derives a stable id from part of speech and lemma', () => {
    assert.equal(wordId('noun', 'Tandarts'), 'noun-tandarts');
    assert.equal(wordId('noun', 'cariës'), 'noun-cariës');
  });
});

describe('loadContent', () => {
  it('reads the repository data files', async () => {
    const { loadContent } = await import('./validate.ts');
    const content = loadContent();
    assert.ok(Array.isArray(content.words));
    assert.equal(typeof content.manifest.content_version, 'number');
    assert.equal(content.translations.tr.lang, 'tr');
  });
});

/** A temp root with the `validContent()` files, as `loadContent` and `fileSourceIssues` read them. */
function tempRoot(own?: unknown[]): string {
  const root = mkdtempSync(join(tmpdir(), 'lg-own-'));
  const content = validContent();
  mkdirSync(join(root, 'data', 'translations'), { recursive: true });
  const put = (file: string, v: unknown) => writeFileSync(join(root, file), JSON.stringify(v));
  put('data/words.json', content.words);
  put('data/annotations.json', content.annotations);
  put('data/categories.json', content.categories);
  put('manifest.json', content.manifest);
  for (const [lang, file] of Object.entries(content.translations)) put(`data/translations/${lang}.json`, file);
  if (own) put('data/words-own.json', own);
  return root;
}

const ownWord = { id: 'noun-dinsdag', lemma_nl: 'dinsdag', pos: 'noun', cefr: 'A1', source: 'own' };

describe('data/words-own.json (T-153)', () => {
  it('loadContent appends the own words after data/words.json', () => {
    const content = loadContent(tempRoot([ownWord]));
    assert.equal(content.words.length, validContent().words.length + 1);
    assert.deepEqual(content.words.at(-1), ownWord);
  });

  it('loadContent is unchanged without the file', () => {
    assert.deepEqual(loadContent(tempRoot()).words, validContent().words);
  });

  it('fileSourceIssues is empty for clean files, with and without the own file', () => {
    assert.deepEqual(fileSourceIssues(tempRoot(), false), []);
    assert.deepEqual(fileSourceIssues(tempRoot([ownWord]), false), []);
  });

  it('fileSourceIssues refuses every words.json row once NT2Lex is retired (US-023)', () => {
    const root = tempRoot();
    const ids = validContent().words.map((w) => w.id);
    assert.deepEqual(
      fileSourceIssues(root, true),
      ids.map((id) => `data/words.json: ${id} is NT2Lex-derived; NT2Lex is retired (US-023, ADR-022)`),
    );
    assert.deepEqual(fileSourceIssues(root, false), []);
    assert.equal(NT2LEX_RETIRED, true); // flipped by T-226 with release 3
  });

  it('fileSourceIssues rejects an own row in words.json', () => {
    const root = tempRoot();
    const words = [...validContent().words, ownWord];
    writeFileSync(join(root, 'data', 'words.json'), JSON.stringify(words));
    assert.deepEqual(fileSourceIssues(root, false), ['data/words.json: noun-dinsdag has source own (own words belong in data/words-own.json)']);
  });

  it('fileSourceIssues rejects an nt2lex row in words-own.json', () => {
    const root = tempRoot([{ ...ownWord, source: 'nt2lex' }]);
    assert.deepEqual(fileSourceIssues(root, false), ['data/words-own.json: noun-dinsdag has source nt2lex']);
  });
});

describe('sentenceSourceIssues (T-382)', () => {
  const row = (word_id: string, extra: object = {}) => ({ word_id, reviewed: true, review_source: 'roundtrip', ...extra });
  function root(sentences: unknown[], tr: unknown[] = [], en: unknown[] = []): string {
    const dir = mkdtempSync(join(tmpdir(), 'lg-sent-'));
    mkdirSync(join(dir, 'data', 'sentence-translations'), { recursive: true });
    writeFileSync(join(dir, 'data', 'sentences.json'), JSON.stringify(sentences));
    writeFileSync(join(dir, 'data', 'sentence-translations', 'tr.json'), JSON.stringify(tr));
    writeFileSync(join(dir, 'data', 'sentence-translations', 'en.json'), JSON.stringify(en));
    return dir;
  }

  it('is empty when every reviewed row has a source, and ignores unreviewed rows', () => {
    assert.deepEqual(sentenceSourceIssues(root([row('a'), row('b', { reviewed: false, review_source: undefined })], [row('a')], [row('a')])), []);
  });

  it('names each reviewed row with a missing or blank review_source, in all three files', () => {
    const bad = { review_source: undefined };
    assert.deepEqual(
      sentenceSourceIssues(root([row('a', bad), row('b', { review_source: ' ' })], [row('c', bad)], [row('d', bad)])),
      [
        'data/sentences.json: a is reviewed without review_source',
        'data/sentences.json: b is reviewed without review_source',
        'data/sentence-translations/en.json: d is reviewed without review_source',
        'data/sentence-translations/tr.json: c is reviewed without review_source',
      ],
    );
  });

  it('is empty when the sentence files are absent', () => {
    assert.deepEqual(sentenceSourceIssues(mkdtempSync(join(tmpdir(), 'lg-sent-'))), []);
  });

  it('holds for the repository data', () => {
    assert.deepEqual(sentenceSourceIssues(), []);
  });
});

function root(files: Record<string, string>, manifestFiles: { path: string; sha256: string }[]): string {
  const dir = mkdtempSync(join(tmpdir(), 'lg-manifest-'));
  const manifest = { content_version: 2, min_app_version: { ios: '0.1.0', android: '0.1.0' }, files: manifestFiles };
  writeFileSync(join(dir, 'manifest.json'), JSON.stringify(manifest));
  for (const [path, body] of Object.entries(files)) {
    mkdirSync(dirname(join(dir, path)), { recursive: true });
    writeFileSync(join(dir, path), body);
  }
  return dir;
}

const sha256 = (body: string) => createHash('sha256').update(body).digest('hex');

describe('manifestFileIssues (T-555)', () => {
  it('accepts a listed file whose SHA-256 matches', () => {
    const body = '[]';
    const dir = root({ 'release/2/words.json': body }, [{ path: 'release/2/words.json', sha256: sha256(body) }]);
    assert.deepEqual(manifestFileIssues(dir), []);
  });

  it('reports a listed file that is missing', () => {
    const dir = root({}, [{ path: 'release/2/words.json', sha256: sha256('[]') }]);
    assert.deepEqual(manifestFileIssues(dir), ['manifest.json: release/2/words.json is missing']);
  });

  it('reports a listed file whose SHA-256 differs', () => {
    const dir = root({ 'release/2/words.json': '[]' }, [{ path: 'release/2/words.json', sha256: sha256('[1]') }]);
    assert.deepEqual(manifestFileIssues(dir), [
      `manifest.json: release/2/words.json sha256 is ${sha256('[]')}, manifest says ${sha256('[1]')}`,
    ]);
  });

  it('reports only the missing file when the first of two is fine', () => {
    const dir = root({ 'release/2/words.json': '[]' }, [
      { path: 'release/2/words.json', sha256: sha256('[]') },
      { path: 'release/2/words-b.json', sha256: sha256('[2]') },
    ]);
    assert.deepEqual(manifestFileIssues(dir), ['manifest.json: release/2/words-b.json is missing']);
  });

  it('accepts a manifest that lists no files', () => {
    assert.deepEqual(manifestFileIssues(root({}, [])), []);
  });

  it('holds for the repository data', () => {
    assert.deepEqual(manifestFileIssues(), []);
  });
});

describe('repository data', () => {
  it('keeps the deprecated text_tr and title_tr equal to data/translations/tr.json until the app reads it (T-034)', () => {
    const content = loadContent();
    assert.equal(content.annotations.length, content.translations.tr.words.length);
    assert.deepEqual(content, withLegacyTurkish(content));
  });
});

describe('validateContent for Ukrainian (T-425)', () => {
  const ukContent = (words: string[], title = 'Здоровʼя') => {
    const content = validContent();
    content.translations.uk = {
      lang: 'uk',
      words: [
        { word_id: 'noun-tandarts', text: words[0], reviewed: true, review_source: 'roundtrip' },
        { word_id: 'verb-lopen', text: words[1], reviewed: false },
      ],
      categories: [{ category_id: 'health', title }],
    };
    return content;
  };

  it('accepts a uk file of the same shape as en, with the U+02BC apostrophe', () => {
    assert.deepEqual(validateContent(ukContent(['зубний лікар', 'мʼята'])), []);
  });

  it('rejects U+0027 and U+2019 in a uk word text and a uk category title', () => {
    const errors = validateContent(ukContent(["м'ята", 'ходити'], 'Здоров’я'));
    assert.equal(errors.length, 2);
    assert.match(errors[0], /^translations\/uk: noun-tandarts: text: apostrophe must be U\+02BC/);
    assert.match(errors[1], /^translations\/uk: health: title: apostrophe must be U\+02BC/);
    assert.equal(validateContent(ukContent(['м’ята', 'ходити'])).length, 1);
  });

  it('keeps one prompt per word and flags case-only pairs per language', () => {
    const dup = ukContent(['ходити', 'ходити']);
    dup.translations.uk!.words.push({ word_id: 'noun-tandarts', text: 'x', reviewed: false });
    assert.ok(validateContent(dup).includes('translations/uk: noun-tandarts: duplicate word id'));
    assert.ok(validateContent(ukContent(['Ходити', 'ходити'])).some((e) => e.includes('translations/uk: noun-tandarts, verb-lopen: texts differ only in case')));
  });

  it('does not apply the uk apostrophe rule to en', () => {
    const content = validContent();
    content.translations.en = { lang: 'en', words: [{ word_id: 'noun-tandarts', text: "dentist's", reviewed: true, review_source: 'owner' }], categories: [] };
    assert.deepEqual(validateContent(content), []);
  });
});

describe('validateContent for Arabic (T-442)', () => {
  const arContent = (a: string, b: string) => {
    const content = validContent();
    content.translations.ar = {
      lang: 'ar',
      words: [
        { word_id: 'noun-tandarts', text: a, reviewed: false },
        { word_id: 'verb-lopen', text: b, reviewed: false },
      ],
      categories: [],
    };
    return content;
  };

  it('accepts vowelled prompts, a phrase and a Dutch name inside a prompt', () => {
    assert.deepEqual(validateContent(arContent('طَبِيبُ الأَسْنَانِ', 'مَشَى')), []);
    assert.deepEqual(validateContent(arContent('طبيب Jansen', 'مشى')), []);
  });

  it('rejects tatweel, a bidirectional control and a non-NFC prompt, one error each', () => {
    const tatweel = validateContent(arContent('كـتاب', 'مشى'));
    assert.equal(tatweel.length, 1);
    assert.match(tatweel[0], /^translations\/ar: noun-tandarts: text: .*U\+0640/);
    const bidi = validateContent(arContent('كتاب', 'مشى\u202B'));
    assert.equal(bidi.length, 1);
    assert.match(bidi[0], /^translations\/ar: verb-lopen: text: /);
    const decomposed = validateContent(arContent('\u0627\u0653', 'مشى'));
    assert.equal(decomposed.length, 1);
    assert.match(decomposed[0], /noun-tandarts: text is not normalised \(not NFC\)/);
  });

  it('flags two identical ar prompts as an error naming both ids', () => {
    const errors = validateContent(arContent('كِتَابٌ', 'كِتَابٌ'));
    assert.equal(errors.length, 1);
    assert.match(errors[0], /^translations\/ar: noun-tandarts, verb-lopen: .*identical/);
  });

  it('gives a warning, not an error, for prompts that differ only by vowel marks', () => {
    const content = arContent('كَتَبَ', 'كتب');
    assert.deepEqual(validateContent(content), []);
    const warnings = translationReport(content).filter((l) => l.startsWith('⚠ ar'));
    assert.equal(warnings.length, 1);
    assert.match(warnings[0], /noun-tandarts, verb-lopen/);
    assert.match(warnings[0], /vowel/);
  });

  it('keeps identical prompts of other languages a report warning only', () => {
    const content = validContent();
    content.translations.en = {
      lang: 'en',
      words: [
        { word_id: 'noun-tandarts', text: 'x', reviewed: false },
        { word_id: 'verb-lopen', text: 'x', reviewed: false },
      ],
      categories: [],
    };
    assert.deepEqual(validateContent(content), []);
  });
});
