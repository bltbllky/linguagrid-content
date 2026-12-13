# ar A2 batch 1 (T-573, 2026-12-13): writer step

**Words:** 165 of the 988 A2 words, `noun-behandeling` (A2 position 1) to `noun-bank` (position 165), in file order of `data/words-own.json` (`data/words.json` is empty). The A2 count read from the content is 988 (`cefr === 'A2'`); the six batches are 165, 165, 165, 165, 164, 164. Mix of this batch: 137 nouns, 27 verbs, 1 adjective (`adj-ongezond`).
**Also written:** the 16 A2 category titles (`a2-home` to `a2-time`), all in batch 1.
**State:** all 165 rows `reviewed: false`, no `review_source`. Nothing has been through a blind pass or a fit check yet.

## DeepL language check (ADR-019 rule 6)
Not read in this batch: `DEEPL_API_KEY` is not set in the writer's environment. The PM runs `GET /v3/languages?resource=translate_text` (the T-443 record: AR stable, `usable_as_target` true) and records the result here before the compare step. DeepL stays advisory (owner 2026-12-13).

## Writing rule for A2 (same as A1, T-443; this is the rule every later batch follows)
- MSA, fully vowelled; no case ending or tanween on the last letter of a noun or adjective (pausal citation form); `ة` and long-vowel letters carry no mark; a final shadda is kept; NFC, no tatweel, no bidirectional controls.
- Nouns: indefinite singular, no `ال`, one short gloss. A two-word gloss is an idafa or noun-adjective phrase (`غُرْفَةُ نَوْم`); inside a phrase the first word keeps its case vowel (as `أَعْمَالُ الْبَيْت` in A1).
- Verbs: 3rd person masculine singular past (`رَتَّبَ`). Where the Dutch verb has no one-word Arabic equivalent, a short verb plus object or complement (`نَظَّفَ أَسْنَانَهُ`).
- Adjectives: masculine singular.
- Where Dutch has two words with one Arabic gloss, one gets a more precise phrase so exact text stays unique (validate error): `plafond` سَقْفُ غُرْفَة (dak سَقْف), `kist` صُنْدُوق كَبِير (doos صُنْدُوق), `hoofdstuk` فَصْلُ كِتَاب (seizoen فَصْل), `geschiedenis` مَادَّةُ التَّارِيخ (datum تَارِيخ).

## Writer marks for the fit check (`review/ar-a2-1.findings.csv`, 16 lines: 0 wrong, 13 unsure, 3 style)
Phrases and loanwords listed above, plus two vowel-only twins that `npm run validate` prints as warnings (same-root pairs, kept on purpose, to be confirmed pair by pair):
- `noun-les` دَرْس / `verb-studeren` دَرَسَ
- `verb-helpen` سَاعَدَ / `noun-onderarm` سَاعِد
The two A1 pairs (werken/werk, bakken/brood) are unchanged.

## Files for the next steps (all in `review/`)
- `ar-a2-1-fit-in.csv` (`id,dutch,pos,category,ar,fit,note`): for the second content-editor fit check; `fit` is `FIT` or `WEAK`, `note` for WEAK.
- `ar-a2-1-blind-pivot-in.csv` (`id,dutch,pos,ar,en_back`) and `ar-a2-1-blind-nl-in.csv` (`id,dutch,pos,ar_blind_nl,article_guess`): the blind sheets, 165 rows each, empty answer columns. After each pass the PM runs `npm run validate-blind-pass -- --input <in> --output <out>`.

## Checks
`npm run typecheck` clean; `npm test` 535 pass, 0 fail (one case not counted as a pass); `npm run validate`: content and audio valid, `ar A2: 165 translated, 0 reviewed / 988`, 4 `ar` vowel-only warnings (2 old, 2 new above).
