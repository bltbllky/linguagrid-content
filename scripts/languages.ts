/** The learner (prompt) languages the review tooling accepts, Turkish first; T-442 adds `ar` here and its rules below. */
export const REVIEW_LANGUAGES = ['tr', 'en', 'uk'] as const;
export type ReviewLanguage = (typeof REVIEW_LANGUAGES)[number];

export function isReviewLanguage(lang: unknown): lang is ReviewLanguage {
  return typeof lang === 'string' && (REVIEW_LANGUAGES as readonly string[]).includes(lang);
}

/** Per-language rules for a prompt text or category title: a description of the first problem, or null. A language with no rule is checked only by the common rules. */
const TEXT_RULES: Partial<Record<string, (text: string) => string | null>> = {
  // Ukrainian writes the apostrophe as U+02BC only (US-041); the typewriter and the right single quotation mark are rejected.
  uk: (text) => (/['’]/.test(text) ? 'apostrophe must be U+02BC, not U+0027 or U+2019' : null),
};

export function languageTextIssue(lang: string, text: string): string | null {
  return TEXT_RULES[lang]?.(text) ?? null;
}
