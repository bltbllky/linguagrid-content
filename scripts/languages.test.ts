import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { REVIEW_LANGUAGES, isReviewLanguage, languageTextIssue } from './languages.ts';

describe('review languages', () => {
  it('lists Turkish first and accepts uk', () => {
    assert.deepEqual([...REVIEW_LANGUAGES], ['tr', 'en', 'uk']);
    assert.equal(isReviewLanguage('uk'), true);
    for (const other of ['de', 'ar', '', undefined, 'UK']) assert.equal(isReviewLanguage(other), false);
  });

  it('rejects U+0027 and U+2019 in uk text and accepts U+02BC', () => {
    assert.match(languageTextIssue('uk', "м'ята") ?? '', /U\+02BC/);
    assert.match(languageTextIssue('uk', 'м’ята') ?? '', /U\+02BC/);
    assert.equal(languageTextIssue('uk', 'мʼята'), null);
  });

  it('applies the apostrophe rule to uk only', () => {
    assert.equal(languageTextIssue('en', "don't"), null);
    assert.equal(languageTextIssue('tr', "Ankara'da"), null);
  });
});
