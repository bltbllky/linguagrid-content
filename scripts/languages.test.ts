import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { REVIEW_LANGUAGES, isReviewLanguage, languageTextIssue } from './languages.ts';

describe('review languages', () => {
  it('lists Turkish first and accepts uk and ar', () => {
    assert.deepEqual([...REVIEW_LANGUAGES], ['tr', 'en', 'uk', 'ar']);
    assert.equal(isReviewLanguage('uk'), true);
    assert.equal(isReviewLanguage('ar'), true);
    for (const other of ['de', '', undefined, 'UK']) assert.equal(isReviewLanguage(other), false);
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

  it('rejects tatweel and bidirectional controls in ar text and accepts vowelled text', () => {
    assert.match(languageTextIssue('ar', 'كـتاب') ?? '', /U\+0640/);
    for (const mark of ['\u200E', '\u200F', '\u202A', '\u202B', '\u202E', '\u2066', '\u2069']) {
      assert.match(languageTextIssue('ar', `كتاب${mark}`) ?? '', /bidirectional/);
    }
    assert.equal(languageTextIssue('ar', 'كِتَابٌ'), null);
    assert.equal(languageTextIssue('ar', 'بيت house'), null);
    assert.equal(languageTextIssue('en', 'a\u200Fb'), null);
  });
});
