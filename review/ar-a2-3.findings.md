# ar A2 batch 3 (T-573, 2026-12-14): writer step

**Words:** 165 A2 words, `noun-zand` (A2 position 331) to `verb-worden` (position 495), in file order of `data/words-own.json`
(`data/words.json` is empty). Mix: 64 nouns, 66 adjectives, 35 verbs. Categories: describing 42, communication 38, nature-weather 35,
feelings 33, work-study 5, daily-verbs 4, services 3, free-time 2, and one each clothes, people, city-transport.
**State:** all 165 rows `reviewed: false`, no `review_source`; `ar` stays excluded. No blind pass or second fit check has run.
After this batch `ar` A2 has 495 translated of 988.

**DeepL:** not read; `DEEPL_API_KEY` is not set in the writer's environment (advisory only).

## Writing rule (as batches 1 and 2)
MSA, fully vowelled, pausal last letter, final shadda kept, NFC, nouns indefinite without `ال`. First word of a noun-adjective or
idafa phrase carries its case vowel (`كَثِيبٌ رَمْلِيّ`, `رَدُّ فِعْل`, `لُغَةٌ أُمّ`, `مُثِيرٌ لِلِاهْتِمَام`). A final noun object
after a verb is in the pause form (`حَدَّدَ مَوْعِد`, `أَرْسَلَ بَرِيدًا إِلِكْتْرُونِيّ` keeps tanwin on the first word of its
noun-adjective phrase); pronoun-suffix objects keep their vowel (`قَدَّمَ نَفْسَهُ`). Weather verbs follow A1 `أَمْطَرَتْ`
(`هَبَّتِ الرِّيح`, `تَسَاقَطَ الثَّلْج`). Adjectives masculine singular.

## Lessons applied
- No exact-text or vowel-only duplicate of any existing `ar` text: `npm run validate` shows only the 4 old vowel-only warnings.
  One new twin was caught and fixed before the sheets were built: voelen `شَعَرَ` vs haar `شَعْر`, now `أَحَسَّ`.
- `bericht` is `رِسَالَةٌ قَصِيرَة` (not `رِسَالَة`, which boodschap keeps by owner decision); `brief` is `خِطَاب`.
- Near-synonym pairs kept apart by the text: waar `صَحِيح` / juist `صَائِب`; rustig `هَادِئ` / stil `صَامِت`; eenzaam `وَحِيد` /
  alleen `بِمُفْرَدِهِ`; leuk `لَطِيف` (A1) / lief `طَيِّب` / aardig `وَدُود`; eigen `خَاصّ` / bijzonder `مُمَيَّز`; haas
  `أَرْنَبٌ بَرِّيّ` / konijn `أَرْنَب`; spannend `مُشَوِّق` / interessant `مُثِيرٌ لِلِاهْتِمَام`; ijs (A1 `جَلِيد`) vs sneeuw `ثَلْج`.
- Defective/maqsur forms: `آمِن` (not defective), `اِشْتَكَى`, `اِسْتَرْخَى`, `بَكَى`, `حَكَى`, `عَنَى`, `دَعَا` are past verbs;
  no noun needed tanwin. No word starts with sukun.

## Writer marks for the second editor (`review/ar-a2-3-fit-in.csv`, `fit` and `note` filled)
150 `FIT`, 15 `WEAK`; `review/ar-a2-3.findings.csv` has the same 15 as `unsure` (0 wrong, 0 style). WEAK rows: alleen, lief, missen,
gezellig, eigen, juist, druk, hard, kapot, dun, aardig, brief, voorstellen, informatie (plural), welkom (participle phrase "welcomed").
Words with a wide Dutch sense that were settled, not marked: geluk `حَظّ` (luck, en says luck), stem `صَوْت` (voice), reageren
`تَفَاعَلَ`, ontvangen `تَلَقَّى`, informeren `أَبْلَغَ`, erg `فَظِيع`, nerveus `عَصَبِيّ`, hopen `أَمِلَ`.

## Files for the next steps (all in `review/`)
- `ar-a2-3-fit-in.csv` (`id,dutch,pos,category,ar,fit,note`), 165 rows, writer's marks filled.
- `ar-a2-3-blind-pivot-in.csv` (`id,dutch,pos,ar,en_back`) and `ar-a2-3-blind-nl-in.csv` (`id,dutch,pos,ar_blind_nl,article_guess`),
  165 rows each, empty answer columns.

## Checks (writer step)
`npm run typecheck` clean; `npm test -- --test-concurrency=3`: 535 pass, 0 fail (536 tests); `npm run validate`: content and audio
valid, `ar A2: 495 translated, 0 reviewed / 988`, 4 old vowel-only warnings. `npm run validate-blind-pass -- --input X --output X`
on both blind sheets: they parse and report only the empty answer columns, as expected before the passes.

## Not done here
Independent fit check, blind passes, compare step, owner sheet and spot check (the PM runs them). No import; `reviewed` and
`review_source` untouched; `manifest.json`, `release/**` and `src` untouched.
