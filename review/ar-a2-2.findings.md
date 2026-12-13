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

# Compare step (T-573 batch 2, 2026-12-14)

**Inputs** (committed in 7c16dad before any comparison; each checked by the PM with `npm run validate-blind-pass`, 165 rows):
`review/ar-a2-2-blind-pivot-out.csv`, `review/ar-a2-2-blind-nl-out.csv`, `review/ar-a2-2-fit-out.csv` (second editor: 151 FIT,
13 WEAK, 1 WRONG). **Outputs:** result sheet `review/ar-a2-2-result.csv`, findings `review/ar-a2-2.findings.csv` (replaces the
writer's 14 marks; those are settled below), spot check `review/ar-a2-2-spot-check.csv`, owner sheet `review/ar-a2-2-owner.csv`
(exported last). All sheets show the current `ar.json` text.

**DeepL: not read.** `DEEPL_API_KEY` is not set in this environment, so `mt-check` was not run and `deepl`/`deepl_same` are blank.
Without it every finding row goes to the owner (ADR-012 rule 5).

## Counts
- **Pivot pass** (our Arabic back to English, against en): 159 match, 6 close, 0 mismatch. Close: uitkering ("financial aid"),
  inschrijven ("register one's name"), wijk ("residential area"), uitgaan ("go out for fun"), hardlopen ("run"), dijk ("dam").
- **Blind Dutch pass** (the blind writer's Arabic against ours): 134 match, 29 close, 2 mismatch.
  - The matches include vowel-only and definiteness differences: the blind writer leaves out the case vowel on the first word of
    a phrase (ambtenaar, uitkering, paspoort, file, koffer, ...) and writes tanwin on maqsur nouns (`مَبْنًى`, `مَقْهًى`); ours
    follow A1 (`مُسْتَشْفَى`, `شَكْوَى`), kept.
  - Close (29): synonyms (woonplaats, beleefd, hardlopen, plant, schort, knutselen), the bare word where ours is qualified or the
    reverse (invullen, inschrijven, verkeer, gracht, portemonnee, speelgoed, wijk, warenhuis), other wording of the same sense
    (buitenland, procent, kassa, tekenfilm, kinderopvang, route, grens, leveren, sportschool), and five where the blind writer
    proposed a different word (formulier, verlaten, overstappen: now our text; bereiken, halte, hemd: owner rows).
  - Mismatch (2): boodschap (`مُشْتَرَيَات`, groceries) and lucht (`هَوَاء`, air): the blind writer took the other sense.
- **Article check** (132 nouns): 1 disagreement, schort (stored het, guess de). Wiktionary lists schort as feminine or neuter,
  so both are correct; stored het kept, owner row.
- **Close/close rows** (3), settled `OK` by the editor: inschrijven (`سَجَّلَ اِسْمَهُ`, second editor FIT), wijk (the qualifier
  keeps it apart from buurt `حَيّ`), hardlopen (`رَكَضَ`, a plain "ran"; jog-only `هَرْوَلَ` would be narrower than Dutch).
- **Verdicts:** 147 `OK`, 18 `owner`.
- **Findings** (`review/ar-a2-2.findings.csv`, 20 rows): 3 wrong, 15 unsure, 2 style. The 18 wrong/unsure rows are the owner rows.
- **Three readers (ADR-019):** `npm run three-readers -- --lang ar --result review/ar-a2-2-result.csv --findings
  review/ar-a2-2.findings.csv --deepl <header-only file> --dry-run`: 0 with a reading, 4 eligible, **0 released**, 18 held
  (3 severity, 10 class, 4 no reading, 1 not a text question). Released ids: none.

## boodschap vs bericht (checked as asked)
The owner set the sense of boodschap on 2026-10-17 (`review/owner-2026-10-17.md`, B17: "No Mesaj", the shopping sense was
rejected); en is message, tr mesaj, uk послання. Our `رِسَالَة` matches that sense, and the pivot read "message". The second
editor (WRONG, from the a2-shopping category) and the blind Dutch writer (`مُشْتَرَيَات`) agree on groceries, but applying it would
overrule an owner decision, so it is not applied: an owner row (recommend keep; the misfit is the category). bericht (A2,
a2-services, en message, tr mesaj; `tr` already warns that `mesaj` is shared) has no Arabic text yet; its batch must not reuse
`رِسَالَة` exactly (a validate error), e.g. `رِسَالَةٌ قَصِيرَة` or `إِشْعَار`, to be decided there.

## Fixes applied to `data/translations/ar.json` (11 rows, `reviewed` left `false`)
| id | was | now | why |
|---|---|---|---|
| noun-advocaat | مُحَامِي | مُحَامٍ | certain: indefinite defective noun with tanwin (A1 `غَالٍ`); writer, second editor and blind Dutch writer agree |
| noun-club | نَادِي | نَادٍ | same rule; second editor and blind Dutch writer agree |
| noun-tram | تْرَام | تِرَام | certain: a word cannot start with sukun (second editor; writer WEAK) |
| noun-formulier | نَمُوذَج | اِسْتِمَارَة | second editor and blind Dutch writer agree; the pivot read نَمُوذَج as "form, model" |
| verb-invullen | مَلَأَ نَمُوذَجًا | مَلَأَ اِسْتِمَارَة | follows formulier (the second editor's own suggestion) and the A1 pause form of a final object |
| verb-verlaten | تَرَكَ | غَادَرَ | second editor and blind Dutch writer agree |
| verb-overstappen | بَدَّلَ الْقِطَارَ | بَدَّلَ وَسِيلَةَ النَّقْل | second editor and blind Dutch writer agree (Dutch is not trains only) |
| verb-schaken | لَعِبَ الشَّطْرَنْج | لَعِبَ الشِّطْرَنْج | dictionary vowelling; second editor and blind Dutch writer agree |
| noun-nicht | اِبْنَةُ الْعَمّ | اِبْنَةُ عَمٍّ أَوْ أَخ | writer WEAK and second editor WEAK; parallel to A1 neef `اِبْنُ عَمٍّ أَوْ أَخ` |
| verb-fietsen | رَكِبَ دَرَّاجَةً | رَكِبَ دَرَّاجَة | PM style call: final object in the pause form (A1 `قَادَ سَيَّارَة`) |
| verb-vissen | صَادَ السَّمَكَ | صَادَ السَّمَك | PM style call, same |

The first 9 stay owner rows ("accept the fix"); fietsen and vissen are style rows, `OK` (both blind passes read the meaning).
No new vowel-only twin warnings (`npm run validate`: the 4 old `ar` warnings).

## Final object after a verb (PM style call)
A1 writes a final noun object in the pause form without a case vowel: `قَادَ سَيَّارَة` (rijden); objects with a pronoun keep it
(`غَيَّرَ مَسْكَنَهُ`). Batch 2 now follows that (fietsen, vissen, invullen, overstappen). The first word of a noun-adjective or
idafa phrase keeps its case vowel (`وَسِيلَةَ النَّقْل`, `عَمِلَ أَشْغَالًا يَدَوِيَّة`). **Row that differs, not changed here
(batch 1, merged):** `verb-afvallen` `خَسِرَ وَزْنًا` (tanwin on a final object; pause form `خَسِرَ وَزْن`). It is an open owner row of
batch 1; the PM decides whether to align it there.

## Owner rows (18, `review/ar-a2-2-owner.csv`, each with a recommendation)
- **Applied fixes, confirm (9):** advocaat, club, tram, formulier, invullen, verlaten, overstappen, schaken, nicht. Recommend accept.
- **Suggested, not applied (5, one reader or readers differ on the fix):** keuze `اِخْتِيَار`, lenen `اِقْتَرَضَ`, hemd
  `قَمِيصٌ دَاخِلِيّ`, halte `مَوْقِفُ حَافِلَة`, dijk `سَدٌّ تُرَابِيّ`. Recommend change (keuze and lenen: keeping is defensible).
- **Writer WEAK with a blind alternative, keep (1):** bereiken `بَلَغَ` (alternative `وَصَلَ إِلَى`, near twin of aankomen).
- **Blind Dutch mismatch, keep (2):** boodschap `رِسَالَة` (plus the category question above), lucht `سَمَاء`.
- **Article, keep (1):** schort het.

## Writer marks settled
Kept as `OK` (second editor FIT and no blind mismatch): inschrijven, grens (`حُدُود`, pivot "borders"), wijk, douane, bagage,
procent, leveren (pivot "deliver"), kassa, geliefde, uitgaan. Applied: advocaat, tram, nicht. To the owner: bereiken.
Second-editor FIT notes kept as `OK`: bibliotheek (a later boekhandel needs a qualifier), woonplaats, kaart, taxi, uitstappen,
radio. Its style note on final objects is settled by the PM call above.

## Spot check (ADR-019) and native read
- **Draw:** `npm run spot-check -- draw --lang ar --seed 20261214 --result review/ar-a2-2-result.csv`: pool 147 (`OK` rows),
  0 released, the tally does not force 50.
- **Sheet** `review/ar-a2-2-spot-check.csv`: 20 initial and 30 extension rows with en, our Arabic, the pivot reading and the
  blind Dutch Arabic; DeepL not read. Initial 20: winkelen, hobby, planten, kunst, vertrek, uitgeven, vissen, hoofdstad,
  verkoper, hoofdstraat, sporten, paspoort, reclame, procent, klant, kilometer, aankomen, leveren, benzine, parkeren.
- **Released ids:** none.
- **Rule:** 0 errors pass; 1 error adds the 30; 2 or more in the 20 keep `ar` out.

## Not done here
No import (`import-roundtrip`/`import-review` are the PM's and the owner's, ADR-012); `reviewed` and `review_source` untouched;
`manifest.json`, `release/**` and `src` untouched.

## How long the owner needs
18 owner rows, each a yes/no from English (about 15 minutes), plus the 20-word native read (about 20 minutes, 30 more only
after one error).
