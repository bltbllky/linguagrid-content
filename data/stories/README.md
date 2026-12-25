# Level stories (T-542 pilot): unreviewed drafts

**These stories are unreviewed drafts. They are not released, not in any content release or app build, and not for reuse.**
No owner review and no native Dutch read has happened yet (T-542, step 0 of the level stories; owner decisions 2026-12-08).

## What is here
| File | What |
|---|---|
| `stories-a2.json` | 49 Dutch stories for A2 (a2-21 dropped by P-626, owner decides; a2-01 to a2-10 pilot, a2-11 to a2-20 batch 2, a2-21 to a2-30 batch 3, a2-31 to a2-40 batch 4, a2-41 to a2-50 batch 5), written by Claude in the content-editor role (2026-12-13, batches 3 and 4 2026-12-14, batch 5 2026-12-23). Every row `reviewed: false`. |
| `approved-names.json` | The names the stories use. All are `proposed`; a name moves to `approved` only by the owner's sheet. |
| `pilot-findings.md` | Coverage per story, the gaps resolved by hand, the words the lists lack, the check runner (appendix). |
| `translations/tr.json`, `translations/en.json` | Turkish and English sentence translations, written by Claude in the content-editor role (2026-12-13) with the earlier sentences of the story in view. Rows `{ story_id, n, text, reviewed: false }`; blind passes pending (`review/stories-a2-README-blind.md`). No Ukrainian sentence text (decision 5). |

## Shape (pilot only; the release shape is decided by a later ADR)
`stories-a2.json` is an array of
`{ id, level: "A2", theme: <category id>, title_nl, reviewed: false, sentences: [{ n, nl, tokens: [{ t, kind, word_id?, gloss? }] }] }`.

- `kind: "word"`: a live A1 or A2 word of `data/words-own.json` or an inflected form of one; `word_id` is set by the writer
  (never guessed at run time). The hint a learner would see is the existing word translation of that id (tr, en, uk).
  For a split separable verb ("ruimen … op") the verb token carries the separable verb's id (`verb-opruimen`) and the
  particle stays a function token.
- `kind: "function"`: a token of `data/sentences/function-words.json`.
- `kind: "name"`: a name of `approved-names.json`.
- `kind: "extra"`: a glossed extra word with a hint in tr, en and uk; at most 2% of a story's tokens (2 in a story of
  100 to 130 tokens, 1 below 100).
- `t` is the surface token: the sentence split on spaces, sentence punctuation (`. ? ! , :`) removed, case kept.

## Rules the stories follow
- Vocabulary rule (decision 4 of 2026-12-08): every token is class word, function, name or extra; unknown tokens: 0.
- ADR-026 rule 5 content limits: neutral everyday topics of a newcomer's life; no politics, religion, violence, medicine
  advice, brands or sensitive personal facts; noun articles match `annotations.json`.
- Pilot writing rules (T-542): 90 to 130 tokens per story, at most 12 tokens per sentence, one theme per story from
  `data/categories.json`, short main clauses first, a glossed extra rather than a twisted sentence.

## Not read by any script
`scripts/validate.ts` and the release (`scripts/stage.ts`, `scripts/build-release.ts`) read fixed file lists and do not
read `data/stories/`. A story stage for the checker is a separate developer task, written after the pilot's findings.

## Licence
Our own data, written by Claude, unreviewed, staged, in no release. The licence is not decided (a new ADR decides it);
no licence is granted for these files. The content repository is public, so anyone can read them: they are drafts.
