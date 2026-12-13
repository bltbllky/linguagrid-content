# ar A2 batch 5 (T-573, 2026-12-14): writer step

**Words:** 165 A2 words, `noun-perron` (A2 position 661) to `adj-vreselijk` (position 825), in file order of `data/words-own.json`.
Mix: 137 nouns, 23 verbs, 5 adjectives. Categories: free-time 66, nature-weather 41, shopping 20, feelings 17, city-transport 9,
people 8, clothes 4.
**State:** all 165 rows `reviewed: false`, no `review_source`; `ar` stays excluded. No blind pass or second fit check has run.
After this batch `ar` A2 has 825 translated of 988.

**DeepL:** not read; `DEEPL_API_KEY` is not set in the writer's environment (advisory only).

## Writing rule (as batches 1 to 4)
MSA, fully vowelled, pausal last letter, final shadda kept, NFC, nouns indefinite without `ال`. First word of a noun-adjective or
idafa phrase carries its case vowel (`مَعْلَمٌ سِيَاحِيّ`, `رَصِيفُ مَحَطَّة`). Defective noun in the indefinite tanwin form (`مُغَنٍّ`,
`وَادٍ`); maqsur noun without tanwin (`ذِكْرَى`). `غِرَام` carries a kasra so no word starts with a sukun. Adjectives masculine singular.

## Lessons applied
- No exact-text or vowel-only duplicate of any existing `ar` text. First run of `npm run validate` found 3 exact twins and 5 new
  vowel-only twins; all fixed before the sheets were built: rij `صَفّ` (klas) now `طَابُور`; helft `نِصْف` (half) now `شَطْر`;
  tocht `نُزْهَة` (wandeling) now `جَوْلَة`; tekening `رَسْم` (tekenen) now `رَسْمٌ بِالْقَلَم`; hitte `حَرّ` (vrij `حُرّ`) now
  `حَرٌّ شَدِيد`; dromen `حَلَمَ` (droom) now `حَلَمَ بِ`; aanbieden `عَرَضَ` (symptoom `عَرَض`) now `عَرَضَ عَلَى`; goud `ذَهَب`
  (gaan `ذَهَبَ`) now `مَعْدِنُ ذَهَب`. `npm run validate` shows only the 4 old vowel-only warnings.
- Taken texts kept: boodschap, bericht, bekend, nerveus, erg, stem, pakken, delen, voorwerp, slagen, kunnen, terugkomen, teruggaan.
  Of the collision notes only **vreselijk** falls in this batch: `مُرِيع` (not `فَظِيع`). beroemd, gespannen, app, appen, bevriezen,
  boekhandel, oppakken, verdelen and ding are not in this batch.
- Owner decisions read first (`review/owner-*.md`): aarde is "earth" (a1a2 D10), sfeer "atmosphere" (a1a2 D46); no decision is overruled.
- Near-synonym pairs kept apart: perron `رَصِيفُ مَحَطَّة` / kade `رَصِيفُ مِينَاء` / stoep `رَصِيف`; rit `رِحْلَةٌ قَصِيرَة` / reis
  `رِحْلَة`; schilderen `رَسَمَ بِالْأَلْوَان` / tekenen `رَسَمَ`; vieren `اِحْتَفَلَ بِ` / feesten `سَهِرَ فِي حَفْلَة`; grond `أَرْض` /
  aarde `كَوْكَبُ الْأَرْض`; concert `حَفْلَةٌ مُوسِيقِيَّة` / instrument `آلَةٌ مُوسِيقِيَّة`.

## Writer marks for the second editor (`review/ar-a2-5-fit-in.csv`, `fit` and `note` filled)
140 `FIT`, 25 `WEAK`; `review/ar-a2-5.findings.csv` has the same 25 as `unsure` (0 wrong, 0 style). WEAK rows: rit, laan, helft,
goud (construct), betaling (phrase), pet, serie, kampioen, doelpunt (qualifier), schilderen (phrase), tekening (qualifier),
vuurwerk (plural phrase), feesten (phrase), tocht, attractie, grond, wild, aarde (phrase), sloot, poot (phrase), polder (phrase),
geloven, sfeer (phrase), schelen, emotie.

## Files for the next steps (all in `review/`)
- `ar-a2-5-fit-in.csv` (`id,dutch,pos,category,ar,fit,note`), 165 rows, writer's marks filled.
- `ar-a2-5-blind-pivot-in.csv` (`id,dutch,pos,ar,en_back`) and `ar-a2-5-blind-nl-in.csv` (`id,dutch,pos,ar_blind_nl,article_guess`),
  165 rows each, empty answer columns. The pivot sheet shows only the Arabic text, the Dutch sheet no existing text and no article.

## Checks (writer step)
`npm run typecheck` clean; `npm test -- --test-concurrency=3`: 535 pass, 0 fail (536 tests); `npm run validate`: content and audio valid,
`ar A2: 825 translated, 0 reviewed / 988`, 4 old vowel-only warnings. `npm run validate-blind-pass` on both blind sheets parses
them and reports only the empty answer columns, as expected before the passes.

## Not done here
Independent fit check, blind passes, compare step, owner sheet and spot check (the PM runs them). No import; `reviewed` and
`review_source` untouched; `manifest.json`, `release/**` and `src` untouched.
