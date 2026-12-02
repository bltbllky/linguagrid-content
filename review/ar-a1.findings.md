# ar A1 findings (T-443, 2026-12-02)

**Words:** 408 A1 words: 262 nouns, 82 verbs, 64 adjectives. There are also 15 category titles.

**Source:** `data/translations/ar.json`. All rows are `reviewed: false`. The text is Modern Standard Arabic and fully vowelled
(owner, 2026-12-01).

**Files:**
- round trip: `review/ar-a1-result.csv`;
- DeepL on all rows: `review/ar-a1-deepl-compare.md`;
- owner sheet: `review/ar-a1-owner.csv`;
- owner import sheet: `review/ar-a1-owner-import.csv`.

## Counts
- **Findings** (`review/ar-a1.findings.csv`): 0 wrong, 22 unsure, 0 style. Every finding is an owner row.
- **Pivot pass** (the Arabic back to English, compared with the English prompt): 403 match, 5 close, 0 mismatch.
  - The close rows: ouder, neef, huishouden, pan, heten.
  - Our glosses are wider than en, or follow tr: huishouden reads "housework" (tr ev işleri), pan reads "cooking pot" (tr
    tencere).
- **Blind Dutch pass** (compared with our Arabic): 366 match, 40 close, 2 mismatch.
  - The 366 matches include 19 rows that differ only in vowel marks. They are listed below.
  - The 2 mismatches, bakken and dragen: the blind writer took the other sense of the Dutch word ("to fry", "to wear"). In both,
    the pivot confirms our text.
  - The 40 close rows are synonyms or longer forms. Examples: the days written with يَوْمُ, `اِنْتَقَلَ` for verhuizen, `نُفَايَات`
    for afval.
- **Article check** (nouns, 262): 1 disagreement.
  - voetbal: stored het, the blind writer guessed de. Wiktionary: neuter for the sport, masculine (de) for the ball.
  - The 31 bare numerals have no article (ADR-018). The blind writer guessed one anyway; those guesses are not counted.
- **Verdicts:** 386 `OK`, 22 `owner`.
- **Close/close rows decided by the editor:** 4 (ouder, neef, huishouden, heten), all kept as `OK`. In each, both passes give the
  same meaning, and our gloss is the wider or the tr sense.
- **Three readers (ADR-019):**
  - `npm run three-readers -- --lang ar ... --dry-run` found 19 eligible rows and released none (22 held).
  - Held: 19 because the texts differ, 2 by class (bakken, dragen), 1 not a text question (voetbal).
  - Released ids: none.
  - As the T-442 review predicted, `three-readers` compares the exact vowelled text, and DeepL writes no vowel marks. So for
    `ar` it releases nothing: more rows go to the owner, and nothing is released wrongly. `deepl_same` is left blank.
- **OK candidates:**
  - The 386 `OK` rows go in by the round-trip import, which the PM runs.
  - All 22 owner rows carry the recommendation "keep".

## Fixes applied to ar.json
None. No row had a clear error:
- the pivot found no mismatch;
- DeepL's 120 differing readings are other forms, synonyms or wrong senses (`ar-a1-deepl-compare.md`);
- Wiktionary lists our vowelling for August, September and June.

## Owner rows (22, `review/ar-a1-owner.csv`)
- **bakken, dragen:** blind Dutch mismatch (the other sense of the Dutch word). Recommendation: keep.
- **voetbal:** an article question (keep het). The Arabic differs from the blind writer's only in vowel marks.
- **Group T** (19 rows, one "OK"): the blind writer used the same letters, and only the vowel marks differ. Recommendation: keep.
  The 19 are:
  - **12 rows:** only the final case vowel or the sukun on the lam of ال differs. Our file writes the pausal citation form,
    with no case ending on the last letter.
    - The rows: the 9 numbers 11 to 19 (`أَحَدَ عَشَر` against `أَحَدَ عَشَرَ`), teen, feestdag, regenen.
  - **7 rows:** a vowel inside a loanword differs. Both readings are in use.
    - The rows: griep, juni, juli, september, november, december, augustus.
    - Wiktionary gives `أَغُسْطُس`, `سِبْتَمْبِر` and `يُونْيُو` as we wrote them.

## Checked and kept
- **Vowel-only pairs** (validate warnings, as T-442 asks):
  - werken `عَمِلَ` and werk `عَمَل`;
  - bakken `خَبَزَ` and brood `خُبْز`.

  Each pair is a verb and a noun of one root. The vowels are what tells them apart, as in any vowelled dictionary. Keep both.
- **Glossed pairs kept apart:**
  - meneer `سَيِّدِي`, mevrouw `سَيِّدَتِي` and dame `سَيِّدَة`. The blind writer used سَيِّدَة for mevrouw, which would collide with
    dame.
  - patiënt `مَرِيض (شَخْص)` and ziek `مَرِيض`.
  - tuin `حَدِيقَة` and park `حَدِيقَةٌ عَامَّة`.
  - verjaardag `عِيدُ مِيلَاد` and kerst `عِيدُ الْمِيلَادِ الْمَجِيد`. The blind writer used عِيدُ المِيلَادِ for verjaardag,
    which also reads "Christmas".
  - huis `بَيْت` and woning `مَسْكَن`.
- **Pre-check rows that pass every reader:**
  - hebben `لَدَيْهِ`: Arabic has no verb "to have". The pivot reads "he has", DeepL لديهم.
  - heten `اِسْمُهُ`.
  - hangen `عَلَّقَ`.
  - rijden `قَادَ سَيَّارَة`.
  - prima `لَا بَأْسَ بِهِ`: the blind writer gave مُمْتَاز ("excellent"), a stronger word.
- **Day names keep ال:** without it, `أَحَد` reads "someone". The blind writer wrote يَوْمُ + ال, so the meaning is the same.

## Spot check (ADR-019)
The owner decided on 2026-12-02 ("onay", through the PM) that, as for uk, DeepL on every row replaces the 20-word spot check for `ar` A1. The DeepL comparison is `review/ar-a1-deepl-compare.md`.

A draw had been made before the decision (seed 20261202: 20 words plus 30 for the extension, 0 of them released rows). It is not used, and the sheet was removed.

## Owner decision (2026-12-02)
The owner kept all 22 owner rows as drafted ("onay", through the PM):
- the 19 rows of group T keep our text;
- bakken and dragen keep our text;
- voetbal keeps het.

The decisions are recorded in two sheets:
- `review/ar-a1-owner.csv` has `decision` = `OK` on every row;
- `review/ar-a1-owner-import.csv` is the same decisions in the column layout `import-review` expects (`id,dutch,article,turkish,arabic,category,decision`).

The article of voetbal needs no import: the annotation is unchanged and was already reviewed.

## How long the owner needs
Done: the owner decided the 22 rows on 2026-12-02.
