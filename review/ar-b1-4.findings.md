# ar B1 batch 4 (run plan batch 4, 2026-12-19): writer step

**Words:** 169 B1 words, positions 489 to 657 in file order of `data/words-own.json` (`data/words.json` is empty):
`adj-winstgevend` .. `noun-oplader`. Slice row `4,B1,169,adj-winstgevend,noun-oplader` of `review/ar-b1-b2-batches.csv`; the
four sheets were written empty by `npm run ar-slice -- --level b1 --batch 4` and filled in this step in the same row order. 0 of the
169 were already in `ar.json`; all 169 are `cefr` B1.
**Mix:** 122 nouns, 43 verbs, 4 adjectives. **Categories:** 61 `b1-environment-nature`, 54 `b1-traffic-travel`, 52
`b1-technology-internet`, 2 `b1-economy-business` (winstgevend, boekhouding). No category title written (all 21 B1 titles exist).
**State:** 169 rows appended after `noun-koopkracht`, all `reviewed: false`, no `review_source`; no earlier row changed. No fit
check, blind pass, compare step or DeepL yet.

## Writing rule
Rules 1 to 12 of `review/ar-a2-summary.md`, the A2 writing rule of `review/ar-a2-1.findings.md`, and rules 13 to 18 as settled by
the owner on 2026-12-19 (`review/ar-b1-b2-rules.md`). None of the owner's settled word answers (doelstelling, zorgvuldig,
motivatie, vergaderen, werkvloer, stadsdeel, moordenaar, bevallen, plicht, ademen) is in this slice, nor nauwkeurig, nor any of
the open sense questions (aarde, attractie, broodje); no text here touches them. No text is the bare `دَيْن` (godsdienst `دِين`).

## New rules
None. Choices that lean on an existing precedent:
- **Synonym instead of a qualifier (rule 10, inside B1):** botsing `اِصْطِدَام` / botsen `تَصَادَمَ` (`تَصَادُم` would twin the
  verb), beveiliging `حِمَايَة` / beveiligen `أَمَّنَ` (`أَمْن` would twin the verb), activeren `نَشَّطَ` (`فَعَّلَ` twins doen
  `فَعَلَ`), as leerkracht and examen in batch 3.
- **Plural for a word whose usual Arabic is plural:** uitstoot `اِنْبِعَاثَات`, apparatuur `مُعَدَّات`, elektronica
  `إِلِكْتْرُونِيَّات` (as onrust, nepnieuws).
- **Definite second term in a set phrase (rule 3):** neerslag `هُطُولُ الْأَمْطَار`, zeespiegel `مُسْتَوَى سَطْحِ الْبَحْر`, drinkwater
  `مَاءُ الشُّرْب`, afrit `مَخْرَجُ الطَّرِيقِ السَّرِيع`, inloggen `سَجَّلَ الدُّخُول`, handleiding `دَلِيلُ الْمُسْتَخْدِم`, cookie
  `مِلَفُّ تَعْرِيفِ الِارْتِبَاط`, terugweg / terugreis `... الْعَوْدَة`.
- **Verb plus verbal noun in the pause form (rule 5):** hergebruiken `أَعَادَ اِسْتِخْدَام`, recyclen `أَعَادَ تَدْوِير`, herstarten
  `أَعَادَ تَشْغِيل`, doorsturen `أَعَادَ تَوْجِيه`; aanmaken `أَنْشَأَ حِسَاب`.
- **Loanword with an initial vowel (rule 7):** scooter `سِكُوتَر` (as `غِرَام`).

## Rows on rules 13 to 18 and rule 10
- Rule 13 (definite start), rule 17 (titles): none.
- Rule 14 (the verb takes the complement), 4 rows: afkoelen `بَرَدَ تَدْرِيجِيًّا` (kou `بَرْد`), instappen `رَكِبَ السَّيَّارَة`
  (monteren `رَكَّبَ`), downloaden `نَزَّلَ مِنَ الْإِنْتَرْنِت` (uitstappen `نَزَلَ`), laden `حَمَّلَ الْبَضَائِع` (dragen `حَمَلَ`).
- Rule 15 (an A1/A2 neighbour holds the plain gloss), 14 rows: windmolen (molen), bevriezen `تَحَوَّلَ إِلَى جَلِيد` (vriezen),
  regenbui `مَطَرٌ عَابِر` (bui `زَخَّةُ مَطَر`), truck `شَاحِنَةُ نَقْلٍ ثَقِيل` (vrachtwagen), stadscentrum `وَسَطُ الْمَدِينَة`
  (centrum `مَرْكَزُ الْمَدِينَة`), afrit (uitgang), plattegrond `خَرِيطَةُ الْمَدِينَة` (kaart), leasen `اِسْتَأْجَرَ لِمُدَّةٍ طَوِيلَة`
  (huren), accu (batterij), afdrukken `طَبَعَ عَلَى الْوَرَق` (printen), beeldscherm `شَاشَةُ حَاسُوب` (scherm), gordel (riem),
  computerspel (spel), kruising `مُفْتَرَقُ طُرُق` (kruispunt `تَقَاطُع`).
- Rule 16 (final adverb keeps tanwin), 3 rows: afkoelen, crashen `تَعَطَّلَ فَجْأَةً`, scannen `مَسَحَ ضَوْئِيًّا`.
- Rule 18 (sense follows tr), 3 rows: warmte `حَرَارَة` (tr ısı; en warmth would be `دِفْء`), zadel `سَرْجُ دَرَّاجَة` (tr sele),
  opwarming `اِحْتِرَارٌ عَالَمِيّ` (tr ısınma (küresel)).
- Rule 10 only (B1 against B1): account `حِسَابُ مُسْتَخْدِم` (bankrekening), handleiding (instructie), provider `مُزَوِّدُ إِنْتَرْنِت`
  (aanbieder, batch 3 note), brommer `دَرَّاجَةٌ نَارِيَّةٌ خَفِيفَة` (motorfiets), beek `جَدْوَلُ مَاء` (tabel `جَدْوَل`), stekker
  `قَابِس` (stopcontact, batch 2 note), and the three synonym pairs above.

## Writer marks (`review/ar-b1-4-writer-fit.csv`: 152 FIT, 17 WEAK)
Same columns as the fit sheet (`id,dutch,pos,category,ar,fit,note`); a reason on each WEAK row and a note on 71 FIT rows (rule rows,
synonyms, texts kept apart from an older row, second senses). The fit check gets `review/ar-b1-4-fit-in.csv` with `fit` and `note`
blank and must not see the writer sheet.
WEAK patterns:
- **Word or complement chosen only to stay apart from an older row (8):** beek, regenbui, truck, afdrukken, afkoelen, instappen,
  laden, activeren.
- **Approximate or second-sense gloss (5):** inzamelen `جَمَعَ النُّفَايَات` (en and tr give waste or money; waste chosen by the
  category; alternative `جَمَعَ التَّبَرُّعَات`), accommodatie `سَكَنٌ مُؤَقَّت`, beveiliging `حِمَايَة` ("protection"), voetganger
  `مَاشٍ` (usual Arabic is the plural `مُشَاة`), rijstrook `حَارَةُ سَيْر` (regional term).
- **Loanword or technical phrase (3):** scooter `سِكُوتَر`, router `رَاوْتَر` (tr modem), cookie `مِلَفُّ تَعْرِيفِ الِارْتِبَاط`.
- **Sense by rule 18 against en (1):** warmte `حَرَارَة`.
WEAK rate 10.1 per 100, close to batch 3 (10.7). Nature and travel words mostly have a plain MSA term; the tech words are where
loanwords and older rows (print, screen, battery, game) force phrases.

## Rows the writer is least sure of (UNVERIFIED: no Arabic reader checked any row)
warmte, inzamelen, laden, rijstrook, voetganger, accommodatie, activeren, beveiliging, router, regenbui; among the FIT rows:
teek `قُرَادَة` (unit noun of `قُرَاد`), geit `عَنْزَة` (also "she-goat"; `مَاعِز` is the collective), weiland `مَرْعَى`, streek
`مِنْطَقَة` (very general), navigatie `مِلَاحَة` (also sea navigation), remmen `كَبَحَ` (also "to curb"), overnachten
`قَضَى اللَّيْلَة`, kenteken `لَوْحَةُ أَرْقَام`, wifi `وَايْ فَاي` (spelling), and the loanword spellings kabel `كَابِل`, filter
`فِلْتَر`, stikstof `نِيتْرُوجِين`, diesel `دِيزِل`, microfoon `مِيكْرُوفُون`.

## Notes for later batches
- Taken here, so the later word needs another text: uitdrukking (B1) not `عِبَارَة` (vowel-only twin of veerboot `عَبَّارَة`;
  `تَعْبِير` is free); aanzetten (B1) may take plain `شَغَّلَ` (opstarten took `شَغَّلَ الْحَاسُوب`); koel (B1) against kou `بَرْد` and
  afkoelen; falen (B1) `فَشِلَ` is free (crashen took `تَعَطَّلَ فَجْأَةً`); streamen (B1) `بَثَّ` is free.
- B2: inzameling not `جَمْعُ النُّفَايَات` (vowel-only twin of inzamelen); verspilling `إِهْدَار` is free (verspillen `أَهْدَرَ`, a
  different skeleton); reuk against geur `رَائِحَة`; overnachting against overnachten `قَضَى اللَّيْلَة` and logeren; busbaan
  against rijstrook `حَارَةُ سَيْر` and route `مَسَار`; gegadigde: `مُرَشَّح` stays free (filter took `فِلْتَر`); spoorwegnet against
  spoorweg `سِكَّةُ حَدِيد`; wegennet against weg `طَرِيق`.
- Any later "security" word: `أَمْن` would twin beveiligen `أَمَّنَ`.

## Files for the next steps (all in `review/`)
- `ar-b1-4-fit-in.csv` (`id,dutch,pos,category,ar,fit,note`, answer columns blank): the second editor's fit check.
- `ar-b1-4-blind-pivot-in.csv` (`id,dutch,pos,ar,en_back`) and `ar-b1-4-blind-nl-in.csv` (`id,dutch,pos,ar_blind_nl,article_guess`):
  the blind sheets, 169 rows each, answer columns blank. Agent wording: as recorded in `review/ar-b1-2.findings.md`.

## Checks (writer step)
`npm run typecheck` clean; `npm test`: 564 tests, 563 pass, 0 fail, 1 skipped; `npm run validate`: content and audio valid,
`ar B1: 657 translated, 0 reviewed (0 by round trip) / 1164 words`, `ar B2: 0 translated`, 5 `ar` vowel-only warnings (the same 5
as on `main`, none new). A pre-write script compared every new text with all `ar` words and titles: 0 exact and 0 vowel-only twins.
It found one exact twin in the first draft (regenbui `زَخَّةُ مَطَر` = bui, now `مَطَرٌ عَابِر`); its head-word listing showed the
other near rows named above (instappen against monteren, downloaden against uitstappen, laden against dragen). Every new text is NFC, fully vowelled
(one script check per letter), without tatweel or bidirectional controls. DeepL: not read (`DEEPL_API_KEY` not set; advisory only).

## Not done here
No import, no `reviewed` or `review_source` change, no earlier `ar` row changed; `manifest.json`, `release/**`, `scripts/**`,
`data/words*.json` and the other translation files untouched; `ar` stays excluded.

## Agent instructions used and validation of the three outputs (PM)
Same wording and layout as batch 2 (recorded under "Agent instructions used" in `review/ar-b1-2.findings.md`); scratch folders `/tmp/ar-b1-4/{fit,blind-pivot,blind-nl}/` outside the repository, one input sheet each. `validate-blind-pass`: blind pivot valid (169 rows); blind Dutch valid (169 rows; the blind writer put "-" in `article_guess` for verbs and adjectives); fit check valid (169 rows) on a copy with the `note` column emptied (`--answers fit`). Fit check: 156 FIT, 13 WEAK (laden [sense for the category], streek, neerslag, opwarming, inzamelen, instappen, aanmaken, bevriezen, afkoelen, truck, voetganger, activeren, brommer), 0 WRONG; only the 13 WEAK rows have a note. Outputs copied unchanged into `review/` before any comparison.
