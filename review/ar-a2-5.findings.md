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

# Compare step (T-573 batch 5, 2026-12-14)

**Inputs** (committed in 4ba1c2a before any comparison; each checked by the PM with `npm run validate-blind-pass`, 165 rows):
`review/ar-a2-5-blind-pivot-out.csv`, `review/ar-a2-5-blind-nl-out.csv`, `review/ar-a2-5-fit-out.csv` (second editor: 152 FIT,
12 WEAK, 1 WRONG). **Outputs:** result sheet `review/ar-a2-5-result.csv`, findings `review/ar-a2-5.findings.csv` (replaces the
writer's 25 marks; those are settled below), spot check `review/ar-a2-5-spot-check.csv`, owner sheet `review/ar-a2-5-owner.csv`
(exported last). All sheets show the current `ar.json` text; the pivot column is the reading of the text the readers saw.

**DeepL: not read.** `DEEPL_API_KEY` is not set in this environment, so `mt-check` was not run and `deepl`/`deepl_same` are blank.
Without it every finding row goes to the owner (ADR-012 rule 5).

## Counts
- **Pivot pass** (our Arabic back to English, against en): 159 match, 6 close, 0 mismatch. Close: rit ("short trip"), rij
  ("queue", the line sense of "row (line)"), tekening ("pen drawing"), feesten ("party late"), geloven ("believe in"), schelen
  ("make a difference").
- **Blind Dutch pass** (the blind writer's Arabic against ours): 133 match, 31 close, 1 mismatch.
  - The blind writer often leaves out the case vowel on the first word of a phrase and writes `ال` forms (perron, straatnaam,
    temperatuur, voetballer); it has vowel variants (pond `رَطْل`, festival `مَهْرَجَان`, gram `غْرَام`, schrikken `فُزِعَ`) and
    the feminine `نَجْمَة` (ster). These count as match; ours kept.
  - Close (31): synonyms (laan, rem, aanbieden, das, stadion, duiken, slang, poot, onzeker, feesten), one word for our phrase or a
    shortened phrase (finale, training, instrument, sfeer), a wider word (pet `قُبَّعَة`, hert `غَزَال`), aarde `الْأَرْض`, scoren
    `سَجَّلَ هَدَفًا` (now our text), and the exact text or vowel twin of another row, so not available: rit/tocht = reis, kade =
    stoep, helft = half, goud = gaan, rij = klas, betaling = betalen, doelpunt = doel, schilderen = tekenen, tekening = tekenen,
    pad = gang, hitte = vrij, vreselijk = erg.
  - Mismatch (1): schelen (`اِخْتَلَفَ`, differ): the other sense of schelen; en is "to care (matter)". Fixed (below).
- **Article check** (137 nouns): 3 disagreements, all kept and sent to the owner (rule 5): perron (stored het, guess de;
  Wiktionary nl "het perron"), kilogram (stored de, guess het; both in use), gram (stored de, guess het; owner a1a2 D41 checked
  "de gram").
- **Close/close rows** (4): 3 settled `OK` by the editor, 1 to the owner.
  - `OK`: rit (the qualifier keeps it apart from reis `رِحْلَة`; second editor FIT), rij (queue is the shopping sense; klas keeps
    `صَفّ`; second editor FIT), feesten (no one-word MSA "to party"; vieren keeps `اِحْتَفَلَ بِ`; second editor FIT).
  - Owner: tekening (applied fix).
- **Verdicts:** 149 `OK`, 16 `owner`.
- **Findings** (`review/ar-a2-5.findings.csv`, 16 rows): 1 wrong, 15 unsure, 0 style. All 16 are the owner rows.
- **Three readers (ADR-019):** `npm run three-readers -- --lang ar --result review/ar-a2-5-result.csv --findings
  review/ar-a2-5.findings.csv --deepl <header-only file> --dry-run`: 0 with a reading, 5 eligible, **0 released**, 16 held
  (7 class, 5 no reading, 3 not a text question, 1 severity). Released ids: none.

## Fixes applied to `data/translations/ar.json` (7 rows, `reviewed` left `false`)
| id | was | now | why |
|---|---|---|---|
| verb-schelen | فَرَقَ | اِكْتَرَثَ | writer WEAK and second editor WRONG with this fix: `فَرَقَ` is separate/distinguish in MSA (pivot "make a difference"); `لَا أَكْتَرِث` = het kan me niet schelen; fits en "to care (matter)", tr umurunda olmak |
| verb-geloven | آمَنَ بِ | صَدَّقَ | writer WEAK and second editor WEAK with this fix: `آمَنَ بِ` is faith (pivot "believe in"); A2 geloven is mostly "ik geloof je" |
| noun-helft | شَطْر | أَحَدُ النِّصْفَيْن | writer WEAK and second editor WEAK with this fix: `شَطْر` is literary; `نِصْف` is half's text; pause form of the dual |
| noun-goud | مَعْدِنُ ذَهَب | مَعْدِنُ الذَّهَب | writer WEAK and second editor WEAK with this fix: the definite set phrase (as `كُرَةُ الْقَدَم`); bare `ذَهَب` is gaan's twin |
| noun-pet | طَاقِيَّة | قُبَّعَةٌ رِيَاضِيَّة | writer WEAK and second editor WEAK with this fix: `طَاقِيَّة` is a skullcap; pet is a peaked cap (tr kasket); first word with its case vowel |
| verb-scoren | سَجَّلَ | سَجَّلَ هَدَف | second editor WEAK and blind Dutch writer (`سَجَّلَ هَدَفًا`) agree; pivot read "score, record"; final object in the pause form |
| noun-tekening | رَسْمٌ بِالْقَلَم | رَسْمَة | writer WEAK and second editor WEAK with this fix: pivot read "pen drawing"; `رَسْمَة` is no twin of tekenen `رَسَمَ` |

All 7 stay owner rows ("accept the fix"). Owner decisions read first (`review/owner-*.md`): pond (a1a2 B5: en stays "pound",
the "(half a kilo)" hint was declined; tr yarım kilo), lengte (D21 en "height (of a person)"), aarde (D10 en "earth"; tr toprak),
sfeer (D46), gram (D41 de), goud (D9), scoren (D4), tekening (C7 tr çizim), muzikant (C48); none is overruled. No new vowel-only
twin warnings (`npm run validate`: the 4 old `ar` warnings); none of the new texts occurs in another `ar` row.

## Owner rows (16, `review/ar-a2-5-owner.csv`, each with a recommendation)
- **Applied fixes, confirm (7):** schelen (wrong), geloven, helft, goud, pet, scoren, tekening. Recommend accept. geloven offers
  keep `آمَنَ بِ` (the blind Dutch writer's choice) or `اِعْتَقَدَ` (geloven dat) as alternatives.
- **Second editor only, not applied (4):** pond `نِصْفُ كِيلُو` (`رِطْل` differs by region; recommend change), lengte
  `طُولُ الْقَامَة` (owner D21; recommend change), partner `شَرِيكُ الْحَيَاة` (life partner in People; recommend change), muzikant
  `عَازِفٌ مُوسِيقِيّ` (near twin of muziek `مُوسِيقَى` by the last letter's dots; recommend keep).
- **Sense conflict between languages, not applied (2):** aarde (tr toprak soil vs ar planet; recommend `تُرْبَة`), attractie
  (tr eğlence aracı ride vs ar tourist sight; recommend `لُعْبَةُ مَلَاهٍ`). Writer and second editor both WEAK; the owner picks
  the sense.
- **Article, keep (3):** perron het, kilogram de, gram de.

## Writer marks settled
Kept as `OK` (second editor FIT; the blind alternative is the same word, a synonym or the text of another row): rit, laan,
betaling, serie, kampioen, doelpunt, schilderen, vuurwerk, feesten, tocht, grond, wild, sloot, poot, polder, sfeer, emotie.
Applied: helft, goud, pet, tekening, geloven, schelen. To the owner: aarde, attractie. Second-editor FIT notes kept as `OK`:
rit, rij, betaling, stadion, doelpunt, feesten, zanger, bar, voetballer, tocht, grond, twijfelen (tr leans to hesitate),
herinnering, sfeer, dal.

## Collisions for batch 6 (the last 163 A2 words)
- **hoed** (A2, hat): bare `قُبَّعَة` is free and right; it must not reuse pet `قُبَّعَةٌ رِيَاضِيَّة`.
- **hoogte** (A2, height) and **breedte**: use `اِرْتِفَاع` and `عَرْض`; `طُول` is lengte (or `طُولُ الْقَامَة` if the owner accepts).
- **verschil** (A2, difference): `فَرْق` is free now that schelen is `اِكْتَرَثَ` (with the old `فَرَقَ` it would have been a twin).
- **midden** (A2, middle): `وَسَط`; `نِصْف` is half and `أَحَدُ النِّصْفَيْن` is helft.
- **opnemen** (A2, to record / pick up): bare `سَجَّلَ` is free but sits between inschrijven `سَجَّلَ اِسْمَهُ` and scoren
  `سَجَّلَ هَدَف`; give it a qualifier or the phone sense (not `رَدَّ عَلَى`, which is reageren).
- **grijpen** (A2, to grab) vs pakken `اِلْتَقَطَ`: `قَبَضَ عَلَى` (pakken's old text) is free.
- **eng** (A2, scary): `مُخِيف`; vreselijk is `مُرِيع`, erg `فَظِيع`, schrikken `فَزِعَ`.
- **wensen** (A2, to wish) vs dromen `حَلَمَ بِ` and hopen `أَمَلَ`: `تَمَنَّى` is free.
- **nadenken / bedenken / verzinnen** vs denken `فَكَّرَ`: each needs its own text (e.g. `تَأَمَّلَ`, `اِبْتَكَرَ`, `اِخْتَلَقَ`).
- **kloppen** and **accepteren** vs geloven `صَدَّقَ`: keep `صَدَّقَ` for geloven only (accepteren `قَبِلَ`).
- Carried over: **beroemd** `مَشْهُور` (free), **oppakken** vs pakken, **verdelen** `قَسَّمَ` vs delen, **app/appen** vs bericht,
  **afzetten** (owner a1a2 A11: drop off someone).

## Spot check (ADR-019) and native read
- **Draw:** `npm run spot-check -- draw --lang ar --seed 20261214 --result review/ar-a2-5-result.csv`: pool 149 (`OK` rows),
  0 released, the tally does not force 50.
- **Sheet** `review/ar-a2-5-spot-check.csv`: 20 initial and 30 extension rows with en, our Arabic, the pivot reading and the
  blind Dutch Arabic; DeepL not read. Initial 20: duiken, drum, groep, voetballen, team, circus, medaille, herinnering, aap,
  schrikken, kust, beurt, tak, centimeter, humor, hout, speler, temperatuur, doelpunt, hitte.
- **Released ids:** none.
- **Rule:** 0 errors pass; 1 error adds the 30; 2 or more in the 20 keep `ar` out.

## Not done here
No import (`import-roundtrip`/`import-review` are the PM's and the owner's, ADR-012); `reviewed` and `review_source` untouched;
`manifest.json`, `release/**` and `src` untouched.

## How long the owner needs
16 owner rows, each a yes/no from English (about 12 minutes; aarde and attractie are sense choices), plus the 20-word native read
(about 20 minutes, 30 more only after one error).
