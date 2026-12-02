/** The learner (prompt) languages the review tooling accepts, Turkish first; `ar` is accepted by the tooling only, never releasable (ADR-032). */
export const REVIEW_LANGUAGES = ['tr', 'en', 'uk', 'ar'] as const;
export type ReviewLanguage = (typeof REVIEW_LANGUAGES)[number];

export function isReviewLanguage(lang: unknown): lang is ReviewLanguage {
  return typeof lang === 'string' && (REVIEW_LANGUAGES as readonly string[]).includes(lang);
}

/** Per-language rules for a prompt text or category title: a description of the first problem, or null. A language with no rule is checked only by the common rules. */
const TEXT_RULES: Partial<Record<string, (text: string) => string | null>> = {
  // Ukrainian writes the apostrophe as U+02BC only (US-041); the typewriter and the right single quotation mark are rejected.
  uk: (text) => (/['’]/.test(text) ? 'apostrophe must be U+02BC, not U+0027 or U+2019' : null),
  // Arabic (ADR-032): no tatweel, no bidirectional control characters; NFC is the common rule.
  ar: (text) => {
    if (text.includes('\u0640')) return 'tatweel (U+0640) is not allowed';
    if (/[\u200E\u200F\u202A-\u202E\u2066-\u2069]/.test(text)) return 'bidirectional control character is not allowed';
    return null;
  },
};

/** Arabic vowel marks (tashkeel and the dagger alef); two prompts equal only without them are a warning (T-442). */
export const stripArabicVowels = (text: string): string => text.normalize('NFC').replace(/[\u064B-\u065F\u0670]/g, '');

export function languageTextIssue(lang: string, text: string): string | null {
  return TEXT_RULES[lang]?.(text) ?? null;
}
