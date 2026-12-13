# ar A2 batch 2 (T-573, 2026-12-13): writer step

**Words:** 165 A2 words, `noun-hulp` (A2 position 166) to `noun-wind` (position 330), in file order of `data/words-own.json`
(`data/words.json` is empty). Mix: 132 nouns, 31 verbs, 2 adjectives (`adj-gratis`, `adj-beleefd`). Categories: services, city-transport,
shopping, clothes, free-time, nature-weather and a few people/communication/food rows.
**State:** all 165 rows `reviewed: false`, no `review_source`; `ar` stays excluded. Nothing has been through a blind pass or a
second fit check yet. After this batch `ar` A2 has 330 translated of 988.

**DeepL:** not read; `DEEPL_API_KEY` is not set in the writer's environment (advisory only, owner 2026-12-13).

## Writing rule (same as batch 1, `review/ar-a2-1.findings.md`)
MSA, fully vowelled, no case ending on the last letter (pausal form), `ة` and long-vowel letters unmarked, a final shadda kept, NFC.
Nouns indefinite without `ال`. In noun-adjective and idafa phrases the first word carries its case vowel (PM decision 2026-12-13):
`مُوَظَّفٌ حُكُومِيّ`, `شَارِعٌ رَئِيسِيّ`, `جَوَازُ سَفَر`. Verbs 3rd person masculine singular past; where Dutch has no one-word
equivalent, a short verb plus object (`رَكِبَ دَرَّاجَةً`, `أَوْقَفَ سَيَّارَتَهُ`). Adjectives masculine singular.

## Lessons from batch 1 applied
- Exact-text duplicates: the one collision `npm run validate` found (wijk and buurt, both `حَيّ`) was fixed before the sheets were
  built: wijk is `مِنْطَقَةٌ سَكَنِيَّة`. No new vowel-only twin warnings (the 4 `ar` warnings are the old ones).
- Wide senses: bereiken (`بَلَغَ`, not `وَصَلَ`, which is aankomen), uitgaan, leveren, kassa and procent are marked WEAK below
  instead of silently accepted.
- Shadda written on every doubled letter (`خَبَّاز`, `قُفَّاز`, `اِدَّخَرَ`, `مُخَيَّم`, `مُهَذَّب`, `فَانِلَّة`, `زَبُون` has none).
- No "like a guest" style paraphrases: every verb row is a plain verb or verb + object.
- Loanwords (tram, metro, taxi, radio, tennis, kilometer, cent) carry the common reading's vowel marks; tram is marked WEAK.

## Writer marks for the second editor (`review/ar-a2-2-fit-in.csv`, `fit` and `note` filled)
151 `FIT`, 14 `WEAK`; `review/ar-a2-2.findings.csv` has the same 14 as `unsure` (0 wrong, 0 style). The second editor's marks are
to be compared with these. WEAK rows: advocaat (pausal of a defective noun), inschrijven, bereiken, grens (plural in Arabic), wijk,
tram (loan vowels), douane (plural-only), bagage (plural), procent (preposition phrase), leveren, kassa, nicht (paternal side),
geliefde (masculine form), uitgaan.
Same-sense pairs kept apart by the text: buurt `حَيّ` / wijk `مِنْطَقَةٌ سَكَنِيَّة`; sok `جَوْرَب` / kous `جَوْرَبٌ طَوِيل`; muts and vest
(both `...صُوفِيَّة`, different first word); boodschap `رِسَالَة` (check against bericht in the compare step); post `بَرِيد` /
postkantoor / postbode.

## Files for the next steps (all in `review/`)
- `ar-a2-2-fit-in.csv` (`id,dutch,pos,category,ar,fit,note`): the writer's marks are in; the second editor fills a separate output.
- `ar-a2-2-blind-pivot-in.csv` (`id,dutch,pos,ar,en_back`) and `ar-a2-2-blind-nl-in.csv` (`id,dutch,pos,ar_blind_nl,article_guess`):
  165 rows each, empty answer columns.

## Checks (writer step)
`npm run typecheck` clean; `npm test -- --test-concurrency=3`: 535 pass, 0 fail (536 tests, one not counted as a pass);
`npm run validate`: content and audio valid, `ar A2: 330 translated, 0 reviewed / 988`, 4 old vowel-only warnings.
`npm run validate-blind-pass -- --input X --output X` on both blind sheets: the sheets parse and report only the empty answer
columns (pivot: 165 empty `en_back`; Dutch: empty `ar_blind_nl` and `article_guess`), as expected before the passes.

## Not done here
Independent fit check, blind passes, compare step, owner sheet and spot check (the PM runs them). No import; `reviewed` and
`review_source` untouched; `manifest.json`, `release/**` and `src` untouched.
