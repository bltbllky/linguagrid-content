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

## Checks (writer step)
`npm run typecheck` clean; `npm test` 535 pass, 0 fail (one case not counted as a pass); `npm run validate`: content and audio valid, `ar A2: 165 translated, 0 reviewed / 988`, 4 `ar` vowel-only warnings (2 old, 2 new above).

# Compare step (T-573 batch 1, 2026-12-13)

**Inputs** (committed in b399ce8 before any comparison; each checked by the PM with `npm run validate-blind-pass`, 165 rows):
`review/ar-a2-1-blind-pivot-out.csv`, `review/ar-a2-1-blind-nl-out.csv`, `review/ar-a2-1-fit-out.csv` (second editor: 156 FIT, 8 WEAK, 1 WRONG).
**Outputs:** result sheet `review/ar-a2-1-result.csv` (named like `ar-a1-result.csv`), findings `review/ar-a2-1.findings.csv`
(replaces the writer's 16 marks; those are settled below), spot check `review/ar-a2-1-spot-check.csv`, owner sheet
`review/ar-a2-1-owner.csv` (exported last).

**DeepL: not read.** `DEEPL_API_KEY` is not set in this environment, so `mt-check` was not run and `deepl`/`deepl_same` are blank.
DeepL is advisory (owner 2026-12-13); without it every finding row goes to the owner (ADR-012 rule 5).

## Counts
- **Pivot pass** (our Arabic back to English, against en): 156 match, 9 close, 0 mismatch.
  Close: kist ("large chest"), bak ("container"), douchen ("to bathe"), stress ("tension"), geschiedenis ("history subject"),
  slagen ("to succeed"), pensioen ("retirement"), manager ("person in charge"), stage ("practical training").
- **Blind Dutch pass** (the blind writer's Arabic against ours): 136 match, 26 close, 3 mismatch.
  - The 136 matches include 17 vowel-only differences and werkplek (`مَكَان العَمَل`, the same with ال). 14 of the 17 are the
    blind writer leaving out the idafa case vowel or the kasra on hamzat al-wasl (`اِ`), the file's convention; rijst
    (`أَرُزّ`/`أُرْز`) and haring (`رِنْجَة`/`رَنْجَة`) are both dictionary forms, kept; kin is a real error (fixed, below).
  - Close (26): the bare word where ours carries a qualifier that keeps it apart from another word (plafond, kist, meubel,
    poetsen, schotel, geschiedenis, hoofdstuk, ontslaan, pen), synonyms (verwarmen, haard, aardappel, kool, garnaal, ontbijten,
    ondernemer, afvallen, boon, ham), the next word of the field (koek كَعْكَة, taart فَطِيرَة, boterham شَطِيرَة), and logeren,
    personeel, manager, map.
  - Mismatch (3): ijs (ice cream), bank (the money bank), cijfer (digit): the blind writer took another sense of the Dutch
    word; the pivot confirms ours each time.
- **Article check** (137 nouns): 0 disagreements between `article_guess` and the stored article.
- **Close/close rows** (3): kist and geschiedenis set `OK` by the editor (the qualifier keeps them apart from doos `صُنْدُوق`
  and datum `تَارِيخ`, as the writer planned); manager goes to the owner.
- **Verdicts:** 153 `OK`, 12 `owner`.
- **Findings** (`review/ar-a2-1.findings.csv`): 1 wrong, 11 unsure, 8 style. The 12 wrong/unsure rows are the owner rows.
- **Three readers (ADR-019):** `npm run three-readers -- --lang ar --result review/ar-a2-1-result.csv --findings
  review/ar-a2-1.findings.csv --deepl <header-only file> --dry-run`: 0 with a reading, 2 eligible, **0 released**, 12 held
  (9 class, 2 no reading, 1 not a text question). Released ids: none.
- **Second editor vs readers:** all 9 WEAK/WRONG rows of the fit check are owner rows; 3 FIT rows (ijs, bank, cijfer) are owner
  rows only by the blind Dutch mismatch.

## Fixes applied to `data/translations/ar.json` (4 rows, `reviewed` left `false`)
| id | was | now | why |
|---|---|---|---|
| noun-pen | قَلَم جَاف | قَلَم جَافّ | certain vowel error: "dry" is جَافّ (root ج ف ف); second editor WRONG |
| noun-kin | ذَقْن | ذَقَن | ذَقْن is not a dictionary form; second editor and blind Dutch writer both wrote ذَقَن |
| noun-map | مُجَلَّد | مِلَفّ | مُجَلَّد first reads "bound volume"; second editor and blind Dutch writer both wrote مِلَفّ (not used by any other word) |
| verb-afvallen | خَسِرَ وَزْنَهُ | خَسِرَ وَزْنًا | "lost his weight"; second editor (خَسِرَ وَزْنًا) and blind Dutch writer (فَقَدَ وَزْنًا) both use the indefinite object |

The 4 stay owner rows ("accept the fix"): pen is a `wrong` finding, and the other three changed after the pivot read them.

## Owner rows (12, `review/ar-a2-1-owner.csv`, each with a recommendation)
- **Applied fixes, confirm (4):** pen, kin, map, afvallen. Recommendation: accept.
- **Suggested, not applied (5):** ongezond `غَيْرُ صِحِّيّ` (idafa damma, second editor only), koek `بَسْكَوِيت` (dictionary
  vowelling, second editor only), logeren `بَاتَ ضَيْفًا`, manager `مُدِيرُ قِسْم`, personeel `طَاقَمُ الْعَمَل` (readers differ on
  the fix). Recommendation: change (personeel: keeping is also defensible, the pivot read "staff").
- **Blind Dutch mismatch, keep (3):** ijs `جَلِيد`, bank `أَرِيكَة`, cijfer `دَرَجَة`.

## Style pattern (8 rows, optional, not owner rows)
Noun-adjective phrases in this batch leave the first word without its case vowel (`طَالِب جَامِعِيّ`), while A1 writes it
(`عُطْلَةٌ رَسْمِيَّة`, `حَدِيقَةٌ عَامَّة`) and the writing rule above says the first word keeps it. Rows: kist, bijwerking,
student, vak, basisschool, stage, pen, huiswerk; suggestion in the findings (`طَالِبٌ جَامِعِيّ`). Both blind passes read the
meaning as ours, so they stay `OK`; one batch-wide choice for the PM or the owner before batch 2 (the later batches should
follow whichever form is chosen).

## Writer marks settled
Kept as `OK` (pass both blind passes and the fit check): ham, mossel, schotel, bad, opleiding, student, poetsen, ontslaan,
printen; the vowel-only twins les/studeren and helpen/onderarm (verb and noun of one root, as werken/werk in A1). To the
owner: personeel, manager, ijs, logeren, afvallen. Fit-check notes kept as `OK`: haard (`مَوْقِد`, pivot "hearth"),
zolder, soep, verwarmen, aardappel, baas, bank, ijs category, geschiedenis, plafond.

## Spot check (ADR-019) and native read
- **Draw:** `npm run spot-check -- draw --lang ar --seed 20261213 --result review/ar-a2-1-result.csv`: pool 153 (`OK` rows),
  0 released, the tally does not force 50.
- **Sheet** `review/ar-a2-1-spot-check.csv`: 20 initial and 30 extension rows with en, our Arabic, the pivot reading and the
  blind Dutch Arabic; DeepL not read. Initial 20: werkgever, solliciteren, handdoek, baard, fabriek, ontbijten, melk, fruit,
  stress, hoofdpijn, verdienen, aardappel, project, bak, schotel, hoofdstuk, hamburger, verwarmen, oplossen, kachel.
- **Rule:** 0 errors pass; 1 error adds the 30; 2 or more in the 20 keep `ar` out. For A1 the owner replaced the spot check
  with DeepL on every row; without a key that is not possible here, so the 20-word native read is the check.

## Not done here
No import (`import-roundtrip`/`import-review` are the PM's and the owner's, ADR-012); `reviewed` and `review_source` untouched;
`manifest.json`, `release/**` and `src` untouched. `npm run export-review -- --lang ar` was not committed: as for A1, the
owner sheet above is the review sheet.

## How long the owner needs
12 owner rows, each a yes/no from English (about 10 minutes), plus the 20-word native read (about 20 minutes, 30 more only
after one error). The style pattern is one yes/no.

## Style pattern settled (PM decision, 2026-12-13)
The PM followed the A1 precedent and the writing rule: the first word of a noun-adjective phrase carries the case vowel (tanwin damma). Applied to `data/translations/ar.json`, `reviewed` left `false`:

| id | old | new |
|---|---|---|
| noun-kist | صُنْدُوق كَبِير | صُنْدُوقٌ كَبِير |
| noun-bijwerking | أَثَر جَانِبِيّ | أَثَرٌ جَانِبِيّ |
| noun-student | طَالِب جَامِعِيّ | طَالِبٌ جَامِعِيّ |
| noun-vak | مَادَّة دِرَاسِيَّة | مَادَّةٌ دِرَاسِيَّة |
| noun-basisschool | مَدْرَسَة اِبْتِدَائِيَّة | مَدْرَسَةٌ اِبْتِدَائِيَّة |
| noun-stage | تَدْرِيب عَمَلِيّ | تَدْرِيبٌ عَمَلِيّ |
| noun-pen | قَلَم جَافّ | قَلَمٌ جَافّ |
| noun-huiswerk | وَاجِب مَنْزِلِيّ | وَاجِبٌ مَنْزِلِيّ |

The 8 style findings are settled (their rows in `ar-a2-1.findings.csv` now show the applied text). Later batches write the case vowel on the first word. Owner rows untouched. `pen` keeps its shadda (`جَافّ`).
