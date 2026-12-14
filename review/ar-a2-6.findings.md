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

# Compare step (T-573 batch 6, 2026-12-14)

**Inputs** (committed in a386266 before any comparison; each checked by the PM with `npm run validate-blind-pass`, 163 rows):
`review/ar-a2-6-blind-pivot-out.csv`, `review/ar-a2-6-blind-nl-out.csv`, `review/ar-a2-6-fit-out.csv` (second editor: 149 FIT,
10 WEAK, 4 WRONG). **Outputs:** result sheet `review/ar-a2-6-result.csv`, findings `review/ar-a2-6.findings.csv` (replaces the
writer's 26 marks; those are settled below), spot check `review/ar-a2-6-spot-check.csv`, owner sheet `review/ar-a2-6-owner.csv`
(exported last). All sheets show the current `ar.json` text; the pivot column is the reading of the text the readers saw.

**DeepL: not read.** `DEEPL_API_KEY` is not set in this environment, so `mt-check` was not run and `deepl`/`deepl_same` are blank.
Without it every finding row goes to the owner (ADR-012 rule 5).

## Counts
- **Pivot pass** (our Arabic back to English, against en): 152 match, 11 close, 0 mismatch. Close: streep ("line"), uitspraak
  ("way of pronouncing"), updaten ("update the program"), bekijken ("to examine", tr incelemek), verdelen ("to distribute", tr
  bölüştürmek), bedenken ("to invent"), schuiven ("to shift"), vriendelijk ("cheerful", tr güler yüzlü), koekje ("small cake"),
  broodje ("small loaf"), kapper ("barber"). The pivot sheet shows the Dutch word and part of speech, so the five -kant words
  were read as nouns ("back", "bottom", "top", "outside", "inside", "front"); that pass cannot show the preposition reading.
- **Blind Dutch pass** (the blind writer's Arabic against ours): 119 match, 41 close, 3 mismatch.
  - Match includes `ال` forms and spelling variants (buitenkant `الخَارِج`, binnenkant `الدَّاخِل`, wens `أُمْنِيَة`, actief
    `نَشِط`, volgend `التَّالِي`, banaan `مَوْزَة`, the address and name phrases) and agressief `عُدْوَانِيّ` (now our text).
  - Close (41): synonyms (enorm, vlak, tonen, excuus, oppakken, vangen, opgeven, meemaken, afzetten, toevallig, stiekem), the
    جَانِب pattern for achterkant, onderkant, bovenkant and voorkant, the root or text of a fix (los, verbieden, beschermen),
    shortened forms (klinken, posten, weggooien, appen), broodje `سَنْدُوِيتْش` (the tr sense), and the exact text or vowel twin
    of another row, so not available: voorzichtig = waarschuwen, uitspraak = uitspreken, tip = advies, belofte = beloven,
    updaten = gebeuren, verdelen = afdeling, grijpen = houden, doorgaan = duren, schuiven/duwen = betalen, koekje ~ koek,
    trui = vest, binnenkomen = inkomen, vriendelijk = leuk, praktisch = handig; bekijken and bedenken sit on kijken/denken.
  - Mismatch (3), all the other sense of a two-sense word; ours follows en and tr; kept, owner rows: eng (`ضَيِّق` narrow, smal's
    text), opnemen (`سَجَّلَ` record), kloppen (`صَحَّ` be correct).
- **Article check** (57 nouns): 0 disagreements; every `article_guess` equals the stored article.
- **Close/close rows** (9): 8 settled `OK` by the editor, 1 to the owner.
  - `OK`: uitspraak and updaten (the qualifier avoids a vowel twin; second editor FIT), bekijken and verdelen (follow the owner's
    tr; second editor FIT), bedenken (come up with; second editor FIT), schuiven (`زَحْزَحَ`, budge along; second editor FIT),
    vriendelijk (follows tr güler yüzlü; aardig and leuk hold the other two words), koekje (koek holds `بِسْكُوِيت`; second editor FIT).
  - Owner: broodje (sense conflict, below).
- **Verdicts:** 143 `OK`, 20 `owner`.
- **Findings** (`review/ar-a2-6.findings.csv`, 20 rows): 5 wrong, 15 unsure, 0 style. All 20 are the owner rows.
- **Three readers (ADR-019):** `npm run three-readers -- --lang ar --result review/ar-a2-6-result.csv --findings
  review/ar-a2-6.findings.csv --deepl <header-only file> --dry-run`: 0 with a reading, 6 eligible, **0 released**, 20 held
  (9 class, 6 no reading, 5 severity). Released ids: none.

## Fixes applied to `data/translations/ar.json` (13 rows, `reviewed` left `false`)
| id | was | now | why |
|---|---|---|---|
| noun-achterkant | خَلْف | جَانِبٌ خَلْفِيّ | writer WEAK, second editor WRONG with this fix, blind Dutch writer the same pattern: bare `خَلْف` reads as "behind" |
| noun-onderkant | أَسْفَل | جَانِبٌ سُفْلِيّ | writer WEAK, second editor WRONG with this fix, blind Dutch writer the same pattern: `أَسْفَل` reads as "below/lower" |
| noun-bovenkant | أَعْلَى | جَانِبٌ عُلْوِيّ | writer WEAK, second editor WRONG with this fix, blind Dutch writer the same pattern: `أَعْلَى` reads as "above/higher" |
| noun-buitenkant | خَارِج | جَانِبٌ خَارِجِيّ | writer WEAK and second editor WEAK with this fix: indefinite `خَارِج` reads as "outside (of)"; head of buitenland |
| noun-binnenkant | دَاخِل | جَانِبٌ دَاخِلِيّ | writer WEAK and second editor WEAK with this fix: indefinite `دَاخِل` reads as "inside (of)" |
| noun-voorkant | وَاجِهَة | جَانِبٌ أَمَامِيّ | one pattern for the six -kant words: blind Dutch writer `الجَانِب الأَمَامِيّ`, second editor names this form; `وَاجِهَة` was FIT, the owner may keep it |
| adj-praktisch | نَفْعِيّ | ذُو طَابَعٍ عَمَلِيّ | writer WEAK and second editor WRONG with this fix: `نَفْعِيّ` is utilitarian or self-serving; plain `عَمَلِيّ` is handig's text |
| adj-los | سَائِب | مُرْتَخٍ | writer WEAK, second editor WEAK with this fix, blind Dutch writer the same root (`مَرْخِيّ`); defective tanwin form |
| verb-beschermen | صَانَ | حَمَى مِنَ الْأَذَى | second editor WEAK with this fix and blind Dutch writer agree on `حَمَى` (bare form = koorts `حُمَّى`); owner tr korumak (zarardan), C43 |
| verb-klinken | بَدَا لِلسَّمْع | بَدَا عِنْدَ سَمَاعِهِ | writer WEAK and second editor WEAK with this fix: the old phrase is not idiomatic; suffix vowel kept as in `سَجَّلَ اِسْمَهُ` |
| verb-verbieden | حَظَرَ | مَنَعَ | second editor WEAK and blind Dutch writer agree: `حَظَرَ` is an official ban |
| noun-dierentuin | حَدِيقَةُ حَيَوَان | حَدِيقَةُ الْحَيَوَان | second editor WEAK and blind Dutch writer agree on the definite set phrase (as goud `مَعْدِنُ الذَّهَب`) |
| adj-agressief | عَدَوَانِيّ | عُدْوَانِيّ | certain vowel-mark error: the noun is `عُدْوَان` (Quran 5:2), its nisba `عُدْوَانِيّ`; blind Dutch writer the same |

All 13 stay owner rows ("accept the fix"). The position words: the pivot pass saw the Dutch noun, so it read nouns; the evidence
for the preposition reading is the writer's own WEAK marks, the second editor (3 WRONG, 2 WEAK) and the blind Dutch writer, who
used `جَانِب` + adjective for four of the six (voorkant included) without seeing our text. So the pattern is applied to all six.
Owner decisions read first (`review/owner-*.md`): stiekem (a1a2 A10/B8 secretly), afzetten (A11/B9 drop off), opnemen (tr
(telefonu) açmak), buitenkant (C3 dış taraf), beschermen (C43 korumak (zarardan)), toevallig (D22 by chance), the B1 A24 words
(koelkast to peer); none is overruled. `npm run validate`: the 5 `ar` vowel-only warnings of the writer step (4 old plus
breedte/symptoom, an owner row); none of the new texts occurs in another `ar` row.

## Owner rows (20, `review/ar-a2-6-owner.csv`, each with a recommendation)
- **Applied fixes, confirm (13):** achterkant, onderkant, bovenkant, praktisch, agressief (wrong); buitenkant, binnenkant,
  voorkant, los, beschermen, klinken, verbieden, dierentuin. Recommend accept; voorkant may keep `وَاجِهَة`; for praktisch the
  cleaner option is the swap handig `سَهْلُ الِاسْتِعْمَال` / praktisch `عَمَلِيّ` (recommended; it touches handig, so owner only).
- **Second editor only, not applied (3):** breedte `اِتِّسَاع` (vowel-only twin of symptoom `عَرَض`; recommend keep `عَرْض`),
  automatisch `تِلْقَائِيّ` (the blind Dutch writer also wrote `أُوتُومَاتِيكِيّ`; recommend keep), vechten `تَعَارَكَ` (`قَاتَلَ`
  is combat; recommend change).
- **Sense conflict between languages, not applied (1):** broodje (en bread roll = ours `رَغِيفٌ صَغِير`; tr sandviç and the blind
  Dutch writer `سَنْدُوِيتْش`). Recommend keep unless the owner moves en to sandwich.
- **Blind Dutch mismatch, keep (3):** eng `مُخِيف`, opnemen `أَجَابَ الْمُكَالَمَة`, kloppen `طَرَقَ الْبَاب`.

## Writer marks settled
Kept as `OK` (second editor FIT; the blind alternative is the same word, a synonym or the text of another row): typisch,
toevallig, stiekem, appen, internetten, posten, updaten, bekijken, meemaken, duwen, stoten, opblazen, koekje, trui,
binnenkomen. Applied: los, praktisch, achterkant, onderkant, bovenkant, buitenkant, binnenkant, klinken. To the owner as
mismatch or sense rows: opnemen, kloppen, broodje. Second-editor near pairs noted, `OK`: vangen `أَمْسَكَ بِ` / houden
`أَمْسَكَ`, belofte `عَهْد` (formal; `وَعْد` = beloven twin), koekje / koek.

## Spot check (ADR-019) and native read
- **Draw:** `npm run spot-check -- draw --lang ar --seed 20261214 --result review/ar-a2-6-result.csv`: pool 143 (`OK` rows),
  0 released, the tally does not force 50.
- **Sheet** `review/ar-a2-6-spot-check.csv`: 20 initial and 30 extension rows with en, our Arabic, the pivot reading and the
  blind Dutch Arabic; DeepL not read. Initial 20: afzetten, opmerking, bekijken, accepteren, creatief, achternaam, weggooien,
  schuiven, wens, verschil, varken, postcode, verleden, schaap, mening, opblazen, verdelen, beroemd, voorzichtig, belachelijk.
- **Released ids:** none.
- **Rule:** 0 errors pass; 1 error adds the 30; 2 or more in the 20 keep `ar` out.

## Not done here
No import (`import-roundtrip`/`import-review` are the PM's and the owner's, ADR-012); `reviewed` and `review_source` untouched;
`manifest.json`, `release/**` and `src` untouched. One-page overview of all six batches: `review/ar-a2-summary.md`.

## How long the owner needs
20 owner rows, each a yes/no from English (about 15 minutes; praktisch and broodje are choices), plus the 20-word native read
(about 20 minutes, 30 more only after one error).
