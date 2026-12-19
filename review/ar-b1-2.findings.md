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

# Compare step (batch 2, 2026-12-19)

**Inputs** (committed in 45ef10a before any comparison; validated by the PM step, see above): `review/ar-b1-2-blind-pivot-out.csv`
(sonnet), `review/ar-b1-2-blind-nl-out.csv` (sonnet, with `article_guess`), `review/ar-b1-2-fit-out.csv` (second editor, strongest
model, writer marks blanked: 161 FIT, 8 WEAK, 0 WRONG), writer marks `review/ar-b1-2-writer-fit.csv` (145 FIT, 24 WEAK).
Compare editor: a new agent that wrote neither the batch nor the fit check.
**Outputs:** result sheet `review/ar-b1-2-result.csv` (pilot column set), `review/ar-b1-2.findings.csv` (one row per word,
`verdict` OK / WEAK / WRONG / UNSURE; `severity` `unsure` for UNSURE, `style` for WEAK, blank for OK), owner sheet
`review/ar-b1-2-owner.csv`, spot check `review/ar-b1-2-spot-check.csv`.
**Fix rule (run plan 2.5, batches 2 to 17):** `ar.json` text changed only where two independent readers agree on the defect and
on the same better text, and that text breaks no settled rule. 1 row changed (below); every other fix is a suggestion.
**DeepL: not run** (`DEEPL_API_KEY` not set); `deepl` / `deepl_same` are blank, so every finding row goes to the owner.

## Counts
- **Pivot pass** (our Arabic back to English, against en and tr): 157 match, 12 close, 0 mismatch. Close: 8 rows where a
  qualifier narrows en (ademen "to breathe air", breuk "bone fracture", zwangerschap "pregnancy period", letsel "physical
  injury", therapie "psychological therapy", trauma "psychological trauma", overtreden "to break the law", voorziening "public
  facility"), and 4 sense rows (koopwoning "home for purchase", voorlichting "awareness raising", misbruik
  "misuse", stadsdeel "municipal district"). A qualifier that is also in the tr prompt counts as match (maaien çim, schakelaar
  elektrik, overval silahlı, prikken iğne).
- **Blind Dutch pass** (the blind writer's Arabic against ours): 124 match, 45 close, 0 mismatch. Match includes case endings,
  hamzat al-wasl marks, ال, number (darm مِعًى) and vowel variants (vaas, matras, ambassade, bacterie). Close: 15 rows where ours
  carries a qualifier and the blind writer wrote the bare word (gehoor, breuk, zwangerschap, letsel, therapie, acuut, elleboog,
  voorziening, ademen, maaien, overtreden, verpleeghuis, revalidatie, inbraak, vonnis); 30 synonyms or near words (bevallen
  وَلَدَتْ, moordenaar قَاتِل, plicht وَاجِب, stadsdeel حَيٌّ فِي الْمَدِينَة, hygiëne نَظَافَةٌ صِحِّيَّة, herstel شِفَاء, aanhouding
  اعْتِقَال, ongeldig بَاطِل, inbreken اقْتَحَمَ, aanklagen اتَّهَمَ, ...). Several blind texts are taken by other rows and could not
  be used: woonruimte مَسْكَن (woning), therapie عِلَاج (behandeling), acuut حَادّ (scherp), plicht وَاجِب (taak), jurist
  قَانُونِيّ (legaal), vaccineren طَعَّمَ (twin of smaak طَعْم), elleboog / voorziening مِرْفَق / مَرْفَق (twins of bijlage مُرْفَق).
- **Article check** (128 nouns): 0 disagreements. matras: guess `de`, stored `het`; both are correct (T-080 both-article list,
  `review/b1.findings.md`; webwoordenboek.nl "de en het matras"), so it counts as a match, as in the B1 article check.
- **Close/close rows** (10): koopwoning, breuk, zwangerschap, letsel, therapie, overtreden, misbruik, voorziening set `OK` (both
  readers read the meaning; the qualifier follows rule 10 or provisional rule 15 or 18); ademen and stadsdeel go to the owner.
- **Verdicts (findings sheet):** 161 OK, 2 WEAK, 0 WRONG, 6 UNSURE. Result sheet: 163 `OK`, 6 `owner`.
- **Three readers (ADR-019):** `npm run three-readers -- --lang ar --result review/ar-b1-2-result.csv --findings
  review/ar-b1-2.findings.csv --deepl <header-only file> --dry-run`: 0 with a reading, 0 eligible, **0 released**, 6 held
  (6 class). Released ids: none.

## Fixes applied to `data/translations/ar.json` (1 row, `reviewed` left `false`)
| id | was | now | the two readers |
|---|---|---|---|
| noun-hygiëne | نَظَافَة | نَظَافَةٌ صِحِّيَّة | second editor (WEAK: plain "cleanliness", suggests نَظَافَةٌ صِحِّيَّة) and the blind Dutch writer (wrote نَظَافَةٌ صِحِّيَّة); no other row uses the text; NFC, fully vowelled, case vowel on the first word (rule 4) |

It stays an owner row ("accept the fix"): the pivot read the old text. Considered and **not applied** although two readers
agree: ademen تَنَفَّسَ and moordenaar قَاتِل (vowel-only twins of ademhaling تَنَفُّس and vechten قَاتَلَ, rule 10), plicht وَاجِب
(exact text of taak), bevallen وَلَدَتْ (feminine, rule 8), stadsdeel حَيٌّ مِن/فِي الْمَدِينَة (head word حَيّ is buurt; the
two readers did not see the other rows), ongeldig بَاطِل (the writer names it but keeps its text; second editor FIT, pivot
"invalid" = en).

## How the readers were weighed
- Writer vs second editor: both FIT 143, both WEAK 6, writer only 18, second editor only 2.
- Both editors WEAK (6): 5 to the owner (bevallen, ademen, moordenaar, plicht, stadsdeel); therapie kept as WEAK: both blind
  readers read the sense, and the plain عِلَاج the second editor and the blind writer name is behandeling's text.
- Second editor only (2): hygiëne fixed (the blind writer chose the same text); gebit WEAK (the blind writer wrote أَسْنَان too,
  tand is the singular سِنّ).
- Writer only (18): all OK; the second editor and both blind readers read them as meant. 10 of them are rule rows (provisional
  rules 15, 16, 18 and settled rule 10).

## Owner rows (`review/ar-b1-2-owner.csv`, 6 lines; tier in the question)
- **Tier 1, must read (2):** stadsdeel (recommended: change to قِسْمٌ مِنَ الْمَدِينَة "part of the city"), moordenaar
  (recommended: keep the phrase, as pilot rule 3; the plain word would be a 6th accepted vowel-only pair).
- **Tier 2, accept unless he objects (4):** hygiëne (applied fix, accept), bevallen (keep), plicht (keep), ademen (keep; follows
  the pilot rule 2 answer).
- **Tier 3, skip:** not listed: the 2 WEAK rows (therapie, gebit; optional suggestions in the findings sheet) and the 15 rows on
  provisional rules (listed above under "Rows on PROVISIONAL rules"); they follow the owner's answers to the pilot rule questions
  of `review/ar-b1-1-owner.csv` (a `no` changes them in the import, run plan 2.3).
- The owner priority guide is written once per owner-sheet group (run plan 2.5 and section 4); batch 2 closes group G1
  (pilot + batch 2), so the G1 guide is due before Pause 1 (business analyst), not written here.

## Spot check (ADR-019) and native read
- **Draw:** `npm run spot-check -- draw --lang ar --seed 20261219 --result review/ar-b1-2-result.csv`: pool 163 (`OK` rows),
  0 released, the tally does not force 50.
- **Sheet** `review/ar-b1-2-spot-check.csv`: 20 initial and 30 extension rows with en, our Arabic, the pivot reading and the
  blind Dutch Arabic; DeepL not read. Initial 20: verpleeghuis, misdrijf, hoest, stadhuis, ontsteking, vaas, letsel, aanklacht,
  erfelijk, wetsvoorstel, psycholoog, geneeskunde, breuk, besmettelijk, inbreken, diabetes, kliniek, verstrekken, kanker,
  aanhouding.
- **Rule:** 0 errors pass; 1 error adds the 30; 2 or more in the 20 fail. The read needs someone who reads Arabic; none is named.

## Notes for later batches
- The second editor and the blind passes do not see the other rows, so their fixes can collide with an older text (4 of the 7
  two-reader fixes here did; a fifth broke rule 8). The compare editor checks every proposed text against `ar.json` before applying it.
- Later B1 words that need another text: see the writer's list above; add nauwkeurig (keeps دَقِيق, pilot note).

## Not done here
No import (`import-roundtrip` / `import-review`), no `reviewed` or `review_source` change; `ar.json` changed in one text only;
`manifest.json`, `release/**`, `scripts/**` and the other translation files untouched; `ar` stays excluded.

## How long the owner needs
6 lines (2 to read, 4 to accept): about 5 minutes at the A2 pace, inside the plan's 5 to 10. With the pilot sheet (11 lines) at
Pause 1: about 13 minutes. The 20-word native read: about 20 minutes, 30 more only after one error; it needs someone who reads
Arabic.

## Owner answer 2026-12-19
Owner answer 2026-12-19 (relayed by the coordinator): "Kurallar 1-6: evet. Tier 1: hepsi evet. Tier 2: hepsi kabul." Changed in `data/translations/ar.json`: stadsdeel `قِسْمٌ مِنَ الْمَدِينَة`. Kept: moordenaar (phrase), hygiëne (fix stays), bevallen, plicht, ademen. Nothing imported; `reviewed` stays false.
