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

# Compare step (batch 4, 2026-12-19)

**Inputs** (committed in 85da76f before any comparison; validated by the PM step, see above): `review/ar-b1-4-blind-pivot-out.csv`
(sonnet), `review/ar-b1-4-blind-nl-out.csv` (sonnet, with `article_guess`; `-` for verbs and adjectives, written blank in the result
sheet as in batch 3), `review/ar-b1-4-fit-out.csv` (second editor, strongest model, writer marks blanked: 156 FIT, 13 WEAK, 0 WRONG),
writer marks `review/ar-b1-4-writer-fit.csv` (152 FIT, 17 WEAK). Compare editor: a new agent that wrote neither the batch nor the fit
check.
**Outputs:** result sheet `review/ar-b1-4-result.csv`, `review/ar-b1-4.findings.csv` (one row per word, `verdict` OK / WEAK /
WRONG / UNSURE; `severity` `unsure` for UNSURE, `style` for WEAK, blank for OK), owner sheet `review/ar-b1-4-owner.csv`, spot check
`review/ar-b1-4-spot-check.csv`.
**DeepL: not run** (`DEEPL_API_KEY` not set); `deepl` / `deepl_same` are blank, so every finding row goes to the owner.

## Counts
- **Pivot pass** (our Arabic back to English, against en and tr): 160 match, 9 close, 0 mismatch. Close: 4 rows where a settled
  rule's qualifier or complement narrows en (truck "heavy freight truck", instappen "to get into the car", afdrukken "to print on
  paper", beeldscherm "computer screen"), and 5 sense rows (neerslag "rainfall", old text; inzamelen "to collect (waste)";
  accommodatie "temporary accommodation"; laden "to load (goods)"; beveiliging "protection"). A sense that follows tr counts as
  match (warmte "heat" = tr ısı, opwarming "global warming" = tr ısınma (küresel), zadel "bicycle saddle" = tr sele: settled rule 18).
- **Blind Dutch pass** (the blind writer's Arabic against ours): 114 match, 55 close, 0 mismatch. Match includes case endings,
  hamzat al-wasl marks, ال, number (uitstoot انْبِعاث, voetganger مُشاة, drinkwater مِياه) and tanwin or initial-sukun variants
  (weiland, scooter). Close: 22 rows where ours carries a qualifier, object or complement and the blind writer wrote the bare word,
  33 synonyms or near phrases (opwarming احْتِباس حَرارِيّ, geit ماعِز, remmen فَرْمَلَ, router مُوَجِّه, liken أَعْجَبَ "to please", ...).
  18 blind texts are taken by other rows and could not be used: exact text of tabel (beek), vriezen (bevriezen), verzamelen
  (inzamelen), bui (regenbui), kruispunt (kruising), vrachtwagen (truck), uitgang (afrit), kaart (plattegrond), riem (gordel),
  batterij (accu), printen (afdrukken), scherm (beeldscherm); vowel-only twins of verwachten (voorspelling تَوَقُّع), kou (afkoelen),
  monteren (instappen), uitstappen (downloaden), dragen (laden), doen (activeren).
- **Article check** (122 nouns): 1 disagreement, stikstof: stored `de` (owner-reviewed), guess `het`. nl.wiktionary gives
  "de stikstof v / m"; the het form is spoken usage. No data change; owner row (ADR-012 rule 5), recommended keep `de`.
- **Close/close rows** (8): accommodatie, afdrukken, beeldscherm set `OK` (both readers read the meaning; the qualifier follows rule
  15, or the blind text is the head of ours); inzamelen, truck, instappen kept as WEAK (below); neerslag (fixed) and laden go to the
  owner.
- **Verdicts (findings sheet):** 155 OK, 10 WEAK (streek, opwarming, inzamelen, afkoelen, bevriezen, truck, voetganger, brommer,
  instappen, activeren), 0 WRONG, 4 UNSURE (neerslag, aanmaken: applied fixes; laden: category; stikstof: article). Result sheet:
  165 `OK`, 4 `owner`.
- **Three readers (ADR-019):** `npm run three-readers -- --lang ar --result review/ar-b1-4-result.csv --findings
  review/ar-b1-4.findings.csv --deepl <header-only file id,lang,dutch,mt> --dry-run`: 0 with a reading, 0 eligible, **0 released**,
  4 held (class: neerslag, aanmaken; not-text: stikstof, laden). Released ids: none.

## Fixes applied to `data/translations/ar.json` (2 rows, `reviewed` left `false`)
| id | was | now | the two readers |
|---|---|---|---|
| noun-neerslag | هُطُولُ الْأَمْطَار | هُطُول | second editor (WEAK: over-narrow, neerslag also covers snow and hail; suggests هُطُول) and the blind Dutch writer (wrote هُطُول); tr yağış is precipitation; the pivot read the old text "rainfall" (close) |
| verb-aanmaken | أَنْشَأَ حِسَاب | أَنْشَأَ | second editor (WEAK: over-narrow, aanmaken also covers a file or profile; suggests أَنْشَأَ) and the blind Dutch writer (wrote أَنْشَأَ); the editor's accusative remark is not taken (rule 5) |

Both texts: no other ar row or title shares their letters (exact or vowel-only), NFC, fully vowelled, part of speech and category
unchanged; `npm run validate` after the change: same 5 vowel-only warnings. Both stay owner rows ("accept the fix"): the pivot read
the old text, as hygiëne in batch 2.

Considered and **not applied** although two readers agree:
- bevriezen تَجَمَّدَ (second editor, blind Dutch): exact text of vriezen (A2), rules 10 and 15.
- afkoelen بَرَدَ (second editor, blind Dutch; writer WEAK too): vowel-only twin of kou بَرْد, rules 10 and 14; بَرُدَ too.
- truck شَاحِنَة (second editor, blind Dutch; writer WEAK too): exact text of vrachtwagen (A2), rule 15.
- instappen رَكِبَ (second editor, blind Dutch; writer WEAK too): vowel-only twin of monteren رَكَّبَ, rule 14.
- activeren فَعَّلَ (second editor, blind Dutch; writer WEAK too): vowel-only twin of doen فَعَلَ, rule 10.
- voetganger مُشَاة (blind Dutch wrote it; writer and second editor name it the usual term): a plural for a singular count noun
  breaks rule 3 (the plural rows uitstoot, apparatuur, onrust are mass nouns); the editor's singular مُتَرَجِّل has one reader.
- inzamelen (writer and second editor agree on the defect, waste only): no common text; plain جَمَعَ is verzamelen; the category
  (environment) picks waste.
- laden (writer and second editor agree on the defect, cargo sense in technology-internet): category question, not a silent text
  change; plain حَمَّلَ is a vowel-only twin of dragen and also reads "to download" in Arabic. Owner row.

## How the readers were weighed
- Writer vs second editor: both FIT 146, both WEAK 7, writer only 10, second editor only 6.
- Both editors WEAK (7): laden to the owner; inzamelen, afkoelen, truck, voetganger, instappen, activeren kept as WEAK (a settled rule
  blocks the readers' text, or no common text).
- Second editor only (6): neerslag and aanmaken fixed (the blind Dutch writer wrote the same text); streek, opwarming, bevriezen,
  brommer kept as WEAK (the other readers read them as meant; opwarming follows settled rule 18; brommer is one adjective from
  motorfiets, optional دَرَّاجَةٌ بُخَارِيَّة from the blind writer).
- Writer only (10): all OK (beek, warmte, regenbui, rijstrook, scooter, accommodatie, beveiliging, afdrukken, cookie, router); the
  second editor and the pivot read them as meant; beveiliging حِمَايَة was also the blind writer's own text.

## Owner rows (`review/ar-b1-4-owner.csv`, 4 lines; tier in the question)
- **Tier 1, must read (1):** laden (recommended: change to حَمَّلَ الصَّفْحَة "to load (a page)", or keep and treat the category
  as a word-list question).
- **Tier 2, accept unless he objects (3):** neerslag and aanmaken (accept the applied fixes), stikstof (keep `de`).
- **Tier 3, skip:** not listed: the 10 WEAK rows (optional suggestions in the findings sheet) and the rule rows listed under "Rows on
  rules 13 to 18 and rule 10"; settled rules answer them.
- No priority guide here: it is written once per owner-sheet group (G2 = batches 3 to 5) by the business analyst.

## Spot check (ADR-019) and native read
- **Draw:** `npm run spot-check -- draw --lang ar --seed 20261219 --result review/ar-b1-4-result.csv`: pool 165 (`OK` rows),
  0 released, the tally does not force 50.
- **Sheet** `review/ar-b1-4-spot-check.csv`: 20 initial and 30 extension rows with en, our Arabic, the pivot reading and the blind
  Dutch Arabic; DeepL not read. Initial 20: tijger, verspillen, volger, boekhouding, waterval, chip, botsen, tankstation, warmte,
  woestijn, wiel, helikopter, teek, wesp, vulkaan, vorst, oever, accu, brommer, voorrang.
- **Rule:** 0 errors pass; 1 error adds the 30; 2 or more in the 20 fail. The read needs someone who reads Arabic; none is named.

## Notes for later batches
- Free now: هُطُولُ الْأَمْطَار (a later "rainfall" word), أَنْشَأَ is taken (a later creëren or oprichten needs another text,
  e.g. خَلَقَ, أَسَّسَ); a later laden-like computer verb (B2) waits for the owner's laden answer.

## Not done here
No import (`import-roundtrip` / `import-review`), no `reviewed` or `review_source` change; `ar.json` changed in 2 rows only;
`manifest.json`, `release/**`, `scripts/**` and the other translation files untouched; `ar` stays excluded.

## How long the owner needs
4 lines (1 to read, 3 to accept): about 3 minutes. The 20-word native read: about 20 minutes, 30 more only after one error; it
needs someone who reads Arabic.
