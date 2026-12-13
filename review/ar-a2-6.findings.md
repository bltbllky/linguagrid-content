# ar A2 batch 6 (T-573, 2026-12-14): writer step

**Words:** 163 A2 words, `adj-eng` to `adj-vervelend`, the A2 words of `data/words-own.json` after `adj-vreselijk`, in file order.
Mix: 57 nouns, 59 verbs, 47 adjectives. Categories: describing 54, daily-verbs 41, communication 33, time 7, food 5, nature-weather 4,
feelings 3, home 3, services 3, people 3, work-study 2, clothes 2, city-transport 1, health 1, free-time 1.
**State:** all 163 rows `reviewed: false`, no `review_source`; `ar` stays excluded. No blind pass or second fit check has run.
After this batch `ar` A2 has 988 translated of 988, 0 reviewed.

**DeepL:** not read; `DEEPL_API_KEY` is not set in the writer's environment (advisory only).

## Writing rule (as batches 1 to 5)
MSA, fully vowelled, pausal last letter, final shadda kept, NFC, nouns indefinite without `ال`. First word of a noun-adjective or idafa
phrase carries its case vowel (`رَمْزٌ بَرِيدِيّ`, `طَبِيبُ أَسْنَان`); a final noun object after a verb is in the pause form
(`طَرَقَ الْبَاب`, `رَمَى فِي الْقُمَامَة`); defective adjectives and nouns in the indefinite tanwin form (`مُتَسَاوٍ`, `صَافٍ`, `تَالٍ`,
`مَاضٍ`); maqsur noun without tanwin (`كُمَّثْرَى`). No text starts with a sukun. Adjectives masculine singular.

## Lessons applied
- `npm run validate` on the first draft found 8 exact twins and 8 new vowel-only twins. All fixed before the sheets were built
  (was, now): doorgaan `اِسْتَمَرَّ` (duren) now `وَاصَلَ`; duwen `دَفَعَ` (betalen) now `دَفَعَ إِلَى الْأَمَام`; koekje `بِسْكُوِيت` (koek) now
  `كَعْكَةٌ صَغِيرَة`; trui `سُتْرَةٌ صُوفِيَّة` (vest) now `كَنْزَة`; praktisch `عَمَلِيّ` (handig) now `نَفْعِيّ`; vriendelijk `وَدُود`
  (aardig) now `بَشُوش`; tip `نَصِيحَة` (advies) now `نَصِيحَةٌ سَرِيعَة`; bladzijde `صَفْحَة` (pagina) now `صَفْحَةُ كِتَاب`. Vowel-only: verdelen
  `قَسَّمَ` (afdeling `قِسْم`) now `وَزَّعَ`; binnenkomen `دَخَلَ` (inkomen `دَخْل`) now `دَخَلَ إِلَى`; uitspraak `نُطْق` (uitspreken) now
  `طَرِيقَةُ نُطْق`; belofte `وَعْد` (beloven) now `عَهْد`; updaten `حَدَّثَ` (gebeuren `حَدَثَ`) now `حَدَّثَ الْبَرْنَامَج`; voorzichtig `حَذِر`
  (waarschuwen) now `مُحْتَاط`; beschermen `حَمَى` (koorts `حُمَّى`) now `صَانَ`.
- **Deviation from the PM collision notes:** verdelen is `وَزَّعَ`, not `قَسَّمَ`, because `قَسَّمَ` would be a vowel-only twin of afdeling `قِسْم`
  (merged, batch 4 or earlier). `وَزَّعَ` also matches tr bölüştürmek. The row is marked FIT.
- Collision notes honoured: hoed `قُبَّعَة`; hoogte `اِرْتِفَاع`, breedte `عَرْض`; verschil `فَرْق`; midden `وَسَط`; opnemen with a qualifier
  (`أَجَابَ الْمُكَالَمَة`, phone sense, not `سَجَّلَ`); grijpen `قَبَضَ عَلَى`; eng `مُخِيف`; wensen `تَمَنَّى`; nadenken `تَأَمَّلَ`, bedenken
  `اِبْتَكَرَ`, verzinnen `اِخْتَلَقَ` (all different from denken `فَكَّرَ`); accepteren `قَبِلَ` and kloppen (knock) `طَرَقَ الْبَاب`, neither
  `صَدَّقَ`; beroemd `مَشْهُور`; oppakken `رَفَعَ مِنَ الْأَرْض` (pakken `اِلْتَقَطَ`); app `تَطْبِيق`, appen `رَاسَلَ عَبْرَ تَطْبِيق` (no `رِسَالَةٌ قَصِيرَة`);
  afzetten `أَوْصَلَ بِالسَّيَّارَة` (owner a1a2 A11, drop off someone, not switch off); gespannen, bevriezen, boekhandel and ding are not
  in this batch (no `ding` or `nerveus` row either).
- One accepted vowel-only pair: breedte `عَرْض` and symptoom `عَرَض` (the PM named `عَرْض`; two nouns far apart in meaning). The other 4
  warnings are the old ones. `npm run validate` shows 5 `ar` vowel-only warnings in all.
- Owner decisions read first (`review/owner-*.md`): stiekem (a1a2 A10/B8) is the secretly sense, so `بِسِرِّيَّة`; afzetten (A11) drop off;
  none is overruled.
- Near-synonym pairs kept apart: the four side words (achterkant `خَلْف`, voorkant `وَاجِهَة`, bovenkant `أَعْلَى`, onderkant `أَسْفَل`,
  binnenkant `دَاخِل`, buitenkant `خَارِج`) are single words, not phrases; kant `جَانِب` and streep `خَطّ`.

## Writer marks for the second editor (`review/ar-a2-6-fit-in.csv`, `fit` and `note` filled)
137 `FIT`, 26 `WEAK`; `review/ar-a2-6.findings.csv` has the same 26 as `unsure` (0 wrong, 0 style). WEAK rows: los, typisch, praktisch,
toevallig (adverbial phrase), achterkant, onderkant, bovenkant, buitenkant, binnenkant (position words that are also adverbs), stiekem
(adverbial phrase), opnemen (phone sense only), klinken (no one-word verb), appen, internetten, posten (phrases), updaten (phrase),
bekijken (to look closely), kloppen (knock sense only; the be-correct sense is not covered), meemaken (phrase), duwen (qualifier),
stoten (bump into), opblazen (inflate, not explode), broodje (small loaf; tr says sandwich), koekje (small cake), trui (regional
word), binnenkomen (bare preposition).

## Files for the next steps (all in `review/`)
- `ar-a2-6-fit-in.csv` (`id,dutch,pos,category,ar,fit,note`), 163 rows, writer's marks filled.
- `ar-a2-6-blind-pivot-in.csv` (`id,dutch,pos,ar,en_back`) and `ar-a2-6-blind-nl-in.csv` (`id,dutch,pos,ar_blind_nl,article_guess`),
  163 rows each, empty answer columns. The pivot sheet shows only the Arabic text, the Dutch sheet no existing text and no article.

## Checks (writer step)
`npm run typecheck` clean; `npm test -- --test-concurrency=3`: 535 pass, 0 fail (536 tests); `npm run validate`: content and audio valid, `ar A2: 988 translated, 0 reviewed
/ 988`. `npm run validate-blind-pass` on both blind sheets parses them and reports only the empty answer columns, as expected before the
passes.

## Not done here
Independent fit check, blind passes, compare step, owner sheet and spot check (the PM runs them). No import; `reviewed` and
`review_source` untouched; `manifest.json`, `release/**` and `src` untouched.
