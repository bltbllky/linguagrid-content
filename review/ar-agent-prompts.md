# Arabic agent prompts: fit check, blind pivot, blind Dutch (B1 and B2 batches)

**RECONSTRUCTED TEXT, NOT THE PILOT'S.** The exact instructions given to the three T-616 agents (fit check, blind pivot, blind Dutch)
are not recorded in this repository: PR #193, its commit messages, `review/ar-b1-1.findings.md` and `review/ar-b1-pilot-numbers.md`
name the steps, models and sheets but not the prompt text (`ar-run-plan.md` section 0 in the app repository says the same). The prompts below are
rebuilt from ADR-012 (pass definitions), the sheet headers of the pilot and A2 files, and the run plan section 2.4. If the PM's pilot
session still has the original text, replace the three blocks and delete this notice. Wrong wording shows at the first batch
(compare the first outputs with the pilot's `ar-b1-1-*-out.csv`).

These prompts decide nothing and change no data. Nothing here sets `reviewed`; imports are not run (ADR-012).

## Independence rules (all three runs)
- One scratch folder per run, outside the repository (`/tmp/ar-<level>-<k>/fit|blind-pivot|blind-nl/`); copy only that run's input sheet into it, under its short name: `cp review/ar-<level>-<k>-fit-in.csv /tmp/ar-<level>-<k>/fit/fit-in.csv` (likewise `blind-pivot-in.csv` and `blind-nl-in.csv`).
- Never copy `writer-fit.csv`, `ar.json`, any `findings`, `result` or `owner` file into a folder. The three runs do not see each other.
- Neither blind run gets English or Turkish; the blind Dutch run gets no Arabic; the pivot run gets only our Arabic.
- Commit the three validated outputs before any comparison.
- Models: fit check = strongest model, a different agent from the writer; the two blind runs = sonnet (token-budget section 5); started by the PM.

## 1. Fit check (second editor)
Input `review/ar-<level>-<k>-fit-in.csv`, header `id,dutch,pos,category,ar,fit,note`. Output `fit-out.csv`.
Note: the pilot output `review/ar-b1-1-fit-out.csv` and the A2 outputs use the header `id,editor2_verdict,editor2_fix,editor2_note`
(the compare step maps them back by id). Only the same-header shape passes `npm run validate-blind-pass`; the pilot's editor2 shape does not (it was never validated). Use the same-header shape.

```
You are an independent second editor for Arabic prompts of a Dutch vocabulary app. Your only file is fit-in.csv in this folder
(id,dutch,pos,category,ar,fit,note). You have not seen the writer's notes; do not look for them. For EVERY row read the Arabic
text against the Dutch word, its part of speech and the category. Write in "fit": FIT if a learner who reads the Arabic gets the
Dutch word's everyday sense and part of speech; WEAK if the text is a poor, approximate, over-narrow or over-broad gloss, has a
second common sense, differs in part of speech, is an unneeded phrase, or is too close to another row's text, or to the likely gloss of another Dutch word at this or an earlier level; WRONG if it is a
different word. In "note" write the reason for a WEAK or WRONG row and `-` for a FIT row; never leave a cell empty. When you propose a better text, write the note as `fix: <Arabic> | <reason>`. Keep the id, dutch, pos,
category and ar columns unchanged and the same row order. Output: fit-out.csv in this folder, CSV with the same header, every field
containing a comma quoted. Modern Standard Arabic, fully vowelled, is the house style; do not "fix" vowelling conventions.
```

## 2. Blind pivot (Arabic back to English)
ADR-012 pass 1 for a language nobody on the team reads. Input `ar-<level>-<k>-blind-pivot-in.csv`, header `id,dutch,pos,ar,en_back`. Output `blind-pivot-out.csv`.

```
You translate Arabic words back into English. Your only file is blind-pivot-in.csv in this folder (id,dutch,pos,ar,en_back).
For each row write in "en_back" the English word or short phrase that the Arabic text in "ar" means (verbs as "to ..."). Use the
Dutch word and part of speech only as context for which sense is meant. You have not seen any English text for these rows; do not
look for any file outside this folder. Keep every other column unchanged and in the same order. Output: blind-pivot-out.csv in this
folder, same header, every field with a comma quoted, no empty en_back.
```

## 3. Blind Dutch (Dutch to Arabic)
ADR-012 pass 2. Input `ar-<level>-<k>-blind-nl-in.csv`, header `id,dutch,pos,ar_blind_nl,article_guess`. Output `blind-nl-out.csv`.

```
You write Arabic for a Dutch vocabulary app without seeing any existing text. Your only file is blind-nl-in.csv in this folder
(id,dutch,pos,ar_blind_nl,article_guess). For each row write in "ar_blind_nl" the Modern Standard Arabic word or short gloss, fully
vowelled, that best translates the Dutch word with the given part of speech (nouns indefinite without the definite article, verbs
3rd person masculine singular past, adjectives masculine singular; one short gloss, not a sentence). For every noun also write in
"article_guess" de or het as you believe it is in Dutch. Keep the other columns unchanged and in the same order. Output:
blind-nl-out.csv in this folder, same header, every field with a comma quoted, no empty ar_blind_nl; leave article_guess empty for verbs and adjectives.
```

## Validation (PM, in the worktree)
```
npm run validate-blind-pass -- --input review/ar-<level>-<k>-fit-in.csv --output /tmp/ar-<level>-<k>/fit/fit-out.csv
npm run validate-blind-pass -- --input review/ar-<level>-<k>-blind-pivot-in.csv --output /tmp/ar-<level>-<k>/blind-pivot/blind-pivot-out.csv
npm run validate-blind-pass -- --input review/ar-<level>-<k>-blind-nl-in.csv --output /tmp/ar-<level>-<k>/blind-nl/blind-nl-out.csv
```
Each must print `blind sheet is valid (<count> rows)`. On a failure send the same agent the printed problems once; a second failure
moves the run up one model and is logged (fit check: already the strongest; a second failure is logged and the PM rewrites the output request once).

## Record of use
Batch 2 (first batch run with this file): copy the three prompt texts as used into `review/ar-b1-2.findings.md` under "Agent
instructions used", so later batches and the owner's audit see one wording. Any change to a prompt after batch 2 is made here, dated
below, with the reason.

| date | change | reason |
|---|---|---|
| 2026-12-18 | file created, text reconstructed | pilot text not in the repository |
