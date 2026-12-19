# ar B1 batch 2 (run plan batch 2, 2026-12-19): writer step

**Words:** 169 B1 words, positions 151 to 319 in file order of `data/words-own.json` (`data/words.json` is empty):
`noun-wachtlijst` .. `noun-voorziening`. Slice from the T-685 table `review/ar-b1-b2-batches.csv` (row `2,B1,169,noun-wachtlijst,noun-voorziening`),
re-computed read-only from content `main` 5343938 with `scripts/ar-slice.ts` (`batchTable`, `sliceWords`): same first id, last id and
count; 0 of the 169 were already in `ar.json`, all 169 are `cefr` B1. The sheets were written by `npm run ar-slice -- --level b1 --batch 2`.
**Mix:** 128 nouns, 18 verbs, 23 adjectives. **Categories:** 99 `b1-health-care`, 51 `b1-government-law`, 19 `b1-housing-contracts`.
No category title written (all 21 B1 titles exist since batch 1).
**State:** 169 rows appended after `noun-brievenbus`, all `reviewed: false`, no `review_source`; no earlier row changed. No fit
check, blind pass, compare step or DeepL yet.

## Writing rule
Rules 1 to 12 of `review/ar-a2-summary.md` and the A2 writing rule of `review/ar-a2-1.findings.md`, unchanged, plus the six
PROVISIONAL pilot rules 13 to 18 (`review/ar-b1-b2-rules.md`, owner not yet answered). Every row that applies rule 13 to 18
names the rule in its writer note ("applies PROVISIONAL rule n").

## New rules
None. Choices that lean on an existing precedent rather than a new rule:
- **Parenthesis to separate a twin:** acuut `حَادّ (مَرَض)` (scherp holds `حَادّ`), after A1 patiënt `مَرِيض (شَخْص)`.
- **Plural for a collective body word:** darm `أَمْعَاء`, gebit `أَسْنَان` (rule 3 asks singular; the pilot has plural nouns too:
  `مُدَّخَرَات`, `عَقَارَات`).
- **A synonym instead of a qualifier (rule 10):** vaccineren `لَقَّحَ` (not `طَعَّمَ`, a twin of smaak `طَعْم`).
- **Masculine citation of a female act (rule 8):** bevallen `أَنْجَبَ` (`وَلَدَ` would twin jongen `وَلَد`).

## Rows on PROVISIONAL rules (15)
- Rule 13 (definite start): none. Rule 17 (titles): none.
- Rule 14 (verb takes the qualifier): ademen `تَنَفَّسَ الْهَوَاء` (ademhaling `تَنَفُّس`).
- Rule 15 (older neighbour holds the plain gloss), 10 rows: flatgebouw `عِمَارَةٌ سَكَنِيَّة` (flat), gehoor `حَاسَّةُ السَّمْع` (horen),
  breuk `كَسْرُ عَظْم` (breken), acuut `حَادّ (مَرَض)` (scherp), zwangerschap `فَتْرَةُ الْحَمْل` (dragen), letsel `إِصَابَةٌ جَسَدِيَّة`
  (blessure), therapie `عِلَاجٌ نَفْسِيّ` (behandeling), moordenaar `مُرْتَكِبُ جَرِيمَةِ قَتْل` (vechten `قَاتَلَ`), stadhuis
  `مَبْنَى الْبَلَدِيَّة` (gemeente), plicht `اِلْتِزَام` (taak `وَاجِب`).
- Rule 16 (final adverb keeps tanwin): inbreken `دَخَلَ عُنْوَةً`.
- Rule 18 (sense follows tr), 4 rows: koopwoning (in part), prikken, plicht, misbruik.
- Settled rule 10 only (B1 against B1): elleboog `مِرْفَقُ الذِّرَاع` and voorziening `مَرْفَقٌ عَامّ` (bijlage `مُرْفَق`).

## Writer marks (`review/ar-b1-2-writer-fit.csv`: 145 FIT, 24 WEAK)
Same columns as the fit sheet (`id,dutch,pos,category,ar,fit,note`), a reason on each WEAK row and on 9 FIT rows that apply a
rule. The fit check gets `review/ar-b1-2-fit-in.csv` with `fit` and `note` blank and must not see the writer sheet.
WEAK patterns:
- **Word or qualifier chosen only to stay apart from an older row (11):** flatgebouw, ademen, hals, acuut, zwangerschap,
  therapie, elleboog, moordenaar, plicht, voorziening, bevallen.
- **Approximate, over-broad or over-narrow gloss (6):** woonruimte, verpleeghuis, hulpverlener, levenslang (legal `مُؤَبَّد`),
  stadsdeel, ongeldig.
- **Sense chosen between en and tr (3):** koopwoning, prikken, misbruik.
- **Phrase for a word with no one-word equivalent (2):** mantelzorger, inbreken.
- **Register or form (2):** plassen (formal `تَبَوَّلَ`), darm (plural).
WEAK rate 14.2 per 100, the pilot's upper end (14.0); expected for a slice where many A1/A2 health and law words already hold
the plain gloss.

## Rows the writer is least sure of (UNVERIFIED: no Arabic reader checked any row)
bevallen `أَنْجَبَ`, acuut `حَادّ (مَرَض)`, koopwoning `مَسْكَنٌ لِلتَّمَلُّك`, stadsdeel `مِنْطَقَةٌ بَلَدِيَّة`, mantelzorger
`مُقَدِّمُ رِعَايَةٍ أُسَرِيَّة`, hulpverlener `عَامِلُ رِعَايَة`, ongeldig `غَيْرُ صَالِح`, strafbaar `مُعَاقَبٌ عَلَيْهِ`, uitschrijven
`أَلْغَى تَسْجِيلَهُ`, aanhouding `إِلْقَاءُ الْقَبْض`, matras `مِرْتَبَة` (regional variants `فَرْشَة`, `حَشِيَّة`), and the loanword
spellings bacterie `بَكْتِيرْيَا` and zuurstof `أُكْسِجِين`.

## Notes for later batches
- Taken here, so the later word needs another text: dringend (B1) not `طَارِئ` (spoedeisend), e.g. `عَاجِل`; aanstekelijk (B2)
  not `مُعْدٍ`; toxisch (B2) not `سَامّ`; huisbaas (B2) not `مَالِكُ مَنْزِل`, e.g. `مُؤَجِّر`; stadswijk (B2) not
  `مِنْطَقَةٌ بَلَدِيَّة`; verslaafde (B2) not `مُدْمِن`; mantelzorg (B2) against `مُقَدِّمُ رِعَايَةٍ أُسَرِيَّة`; polikliniek (B2)
  against kliniek `عِيَادَة`; wachttijd (B1) against `قَائِمَةُ اِنْتِظَار`; stekker (B1) against stopcontact `مَقْبِسٌ كَهْرَبَائِيّ`.
- adem `نَفَس`: a later `نَفْس` (psyche, B2) would be a vowel-only twin; psyche should take another text.

## Files for the next steps (all in `review/`)
- `ar-b1-2-fit-in.csv` (`id,dutch,pos,category,ar,fit,note`, answer columns blank): the second editor's fit check.
- `ar-b1-2-blind-pivot-in.csv` (`id,dutch,pos,ar,en_back`) and `ar-b1-2-blind-nl-in.csv` (`id,dutch,pos,ar_blind_nl,article_guess`):
  the blind sheets, 169 rows each, answer columns blank.

## Checks (writer step)
`npm run typecheck` clean; `npm test`: 564 tests, 563 pass, 0 fail, 1 skipped; `npm run validate`: content and audio valid,
`ar B1: 319 translated, 0 reviewed (0 by round trip) / 1164 words`, `ar B2: 0 translated`, 5 `ar` vowel-only warnings (the same 5
as on `main`, none new). DeepL: not read (`DEEPL_API_KEY` not set; advisory only).

## Agent instructions used (batch 2, recorded once; batches 3 onwards reuse this wording)
Each agent worked in its own scratch folder outside the repository (`/tmp/ar-b1-2/{fit,blind-pivot,blind-nl}/`) with only its input sheet.
The three prompts are the texts of `docs/04-plan/drafts/ar-run-plan.md` section 2.4 in the LinguaGrid repository, plus one line that names the
folder and file and forbids reading anything outside it. Fit check: strongest model (content-editor), different agent from the writer. Blind pivot and
blind Dutch: sonnet, started by the PM.
- **Fit check:** "You are an independent second editor for Arabic prompts of a Dutch vocabulary app. Your only file is fit-in.csv ... FIT / WEAK / WRONG ... Keep the id, dutch, pos, category and ar columns unchanged and the same row order. Output: fit-out.csv ... Modern Standard Arabic, fully vowelled, is the house style; do not 'fix' vowelling conventions."
- **Blind pivot:** "You translate Arabic words back into English. Your only file is blind-pivot-in.csv (id,dutch,pos,ar,en_back). For each row write in en_back the English word or short phrase that the Arabic text means (verbs as 'to ...'). Use the Dutch word and part of speech only as context for which sense is meant. You have not seen any English text for these rows."
- **Blind Dutch:** "You write Arabic for a Dutch vocabulary app without seeing any existing text. Your only file is blind-nl-in.csv (id,dutch,pos,ar_blind_nl,article_guess). Write the Modern Standard Arabic word or short gloss, fully vowelled (nouns indefinite without ال, verbs 3rd person masculine singular past, adjectives masculine singular, one short gloss), and for every noun the de or het article you believe it has."

## Validation of the three outputs (PM)
`validate-blind-pass`: blind pivot valid (169 rows); blind Dutch valid (169 rows); fit check: the fit sheet keeps its `note` column from the input, so the
validator was run on a copy whose `note` column was emptied (`--answers fit`): valid (169 rows); 161 FIT, 8 WEAK (bevallen, ademen, therapie, hygiëne,
gebit, moordenaar, plicht, stadsdeel), 0 WRONG; the 8 WEAK rows are the only rows with a note. Outputs copied unchanged into `review/` before any comparison.
