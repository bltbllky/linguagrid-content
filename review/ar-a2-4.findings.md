# ar A2 batch 4 (T-573, 2026-12-14): writer step

**Words:** 165 A2 words, `verb-blijven` (A2 position 496) to `noun-piloot` (position 660), in file order of `data/words-own.json`
(`data/words.json` is empty). Mix: 78 nouns, 73 verbs, 14 adjectives. Categories: daily-verbs 44, home 35, health 28, work-study 22,
city-transport 19, services 8, food 6, communication 2, free-time 1.
**State:** all 165 rows `reviewed: false`, no `review_source`; `ar` stays excluded. No blind pass or second fit check has run.
After this batch `ar` A2 has 660 translated of 988.

**DeepL:** not read; `DEEPL_API_KEY` is not set in the writer's environment (advisory only).

## Writing rule (as batches 1 to 3)
MSA, fully vowelled, pausal last letter, final shadda kept, NFC, nouns indefinite without `ال`. First word of a noun-adjective or
idafa phrase carries its case vowel (`عَمَلِيَّةٌ جِرَاحِيَّة`, `تَيَّارٌ كَهْرَبَائِيّ`, `مُعَلِّمٌ اِبْتِدَائِيّ`, `حَبَّةُ دَوَاء`). A final noun
object after a verb is in the pause form (`تَنَاوَلَ دَوَاء`, `قَدَّمَ طَلَب`); a noun-adjective object keeps tanwin on its first word
(`أَجْرَى عَمَلِيَّةً جِرَاحِيَّة`); pronoun-suffix objects keep their vowel (`أَخَذَ مَعَهُ`, `خَفَّضَ حَرَارَتَهُ`). Adjectives masculine singular.

## Lessons applied
- No exact-text or vowel-only duplicate of any existing `ar` text. `npm run validate` shows only the 4 old vowel-only warnings.
  Two twins were caught and fixed before the sheets were built: levend `حَيّ` is the exact text of buurt, now `عَلَى قَيْدِ الْحَيَاة`;
  koelen `بَرَّدَ` is the vowel-only twin of kou `بَرْد`, now `خَفَّضَ حَرَارَتَهُ`.
- Taken texts kept: boodschap `رِسَالَة`, bericht `رِسَالَةٌ قَصِيرَة`, bekend `مَعْرُوف`, nerveus `مُتَوَتِّر`, erg `فَظِيع`, stem `صَوْت`.
  Of the collision notes, only **geluid** falls in this batch: `صَوْتٌ مَسْمُوع` (WEAK, qualifier). beroemd, gespannen, vreselijk, app,
  appen and bevriezen are not in this batch; boekhandel is not either.
- Owner decisions read first (`review/owner-*.md`): bot and long are A2 health words, herstellen is "to repair" (core A4),
  regelen "to arrange" (C32), rapport is the school report, vrachtwagen is the everyday lorry, batterij is the battery (not the pill),
  brand is the fire, mondkap keeps de. No decision is overruled.
- Near-synonym pairs kept apart by the text: hal `رَدْهَة` / gang `مَمَرّ`; houden `أَمْسَكَ` / pakken `قَبَضَ عَلَى`; herstellen `أَصْلَحَ` /
  verbeteren `حَسَّنَ` / verbouwen `رَمَّمَ`; zorgen `اِهْتَمَّ بِ` / verzorgen `اِعْتَنَى بِ`; regelen `دَبَّرَ` / organiseren `نَظَّمَ`;
  proberen `حَاوَلَ` / testen `جَرَّبَ`; controleren `تَحَقَّقَ مِنْ` / controle `فَحْص`; terugkomen `عَادَ` / teruggaan `رَجَعَ`;
  kanaal `قَنَاةٌ مِلَاحِيَّة` (gracht keeps `قَنَاة`); meester `مُعَلِّمٌ اِبْتِدَائِيّ` (leraar `مُعَلِّم`); klok `سَاعَةُ حَائِط`
  (horloge `سَاعَةُ يَد`); brand `حَرِيق` / branden `اِشْتَعَلَ`; stroom `تَيَّارٌ كَهْرَبَائِيّ` / energie `طَاقَة`.
- No maqsur or defective noun needed tanwin (`سَارِي الْمَفْعُول` is a construct, so no tanwin). No word starts with sukun.

## Writer marks for the second editor (`review/ar-a2-4-fit-in.csv`, `fit` and `note` filled)
147 `FIT`, 18 `WEAK`; `review/ar-a2-4.findings.csv` has the same 18 as `unsure` (0 wrong, 0 style). WEAK rows: houden, laten, delen,
pakken, lukken, regelen, terugkomen, teruggaan, geluid, spul (plural), ernstig, pot, rapport, taak, levend (phrase), testen, meester
(qualifier), koelen (phrase). Words with a wide Dutch sense that were settled, not marked: blijven, zetten, lijken `أَشْبَهَ`, halen
`جَلَبَ`, veranderen `تَغَيَّرَ`, stoppen `تَوَقَّفَ`, plaats `مَكَان`, doel `هَدَف`, hoek `زَاوِيَة`.

## Files for the next steps (all in `review/`)
- `ar-a2-4-fit-in.csv` (`id,dutch,pos,category,ar,fit,note`), 165 rows, writer's marks filled.
- `ar-a2-4-blind-pivot-in.csv` (`id,dutch,pos,ar,en_back`) and `ar-a2-4-blind-nl-in.csv` (`id,dutch,pos,ar_blind_nl,article_guess`),
  165 rows each, empty answer columns. The pivot sheet shows only the Arabic text, the Dutch sheet no existing text and no article.

## Checks (writer step)
`npm run typecheck` clean; `npm test -- --test-concurrency=3`: 535 pass, 0 fail (536 tests); `npm run validate`: content and audio
valid, `ar A2: 660 translated, 0 reviewed / 988`, 4 old vowel-only warnings. `npm run validate-blind-pass -- --input X --output X`
on both blind sheets: they parse and report only the empty answer columns, as expected before the passes.

## Not done here
Independent fit check, blind passes, compare step, owner sheet and spot check (the PM runs them). No import; `reviewed` and
`review_source` untouched; `manifest.json`, `release/**` and `src` untouched.
