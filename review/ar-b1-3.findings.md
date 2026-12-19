# ar B1 batch 3 (run plan batch 3, 2026-12-19): writer step

**Words:** 169 B1 words, positions 320 to 488 in file order of `data/words-own.json` (`data/words.json` is empty):
`noun-wijkagent` .. `noun-koopkracht`. Slice row `3,B1,169,noun-wijkagent,noun-koopkracht` of `review/ar-b1-b2-batches.csv`; the
four sheets were written empty by `npm run ar-slice -- --level b1 --batch 3` and filled in this step in the same row order. 0 of the
169 were already in `ar.json`; all 169 are `cefr` B1.
**Mix:** 123 nouns, 32 verbs, 14 adjectives. **Categories:** 62 `b1-education-courses`, 43 `b1-society-politics`, 35
`b1-media-news`, 28 `b1-economy-business`, 1 `b1-government-law` (wijkagent). No category title written (all 21 B1 titles exist).
**State:** 169 rows appended after `noun-voorziening`, all `reviewed: false`, no `review_source`; no earlier row changed. No fit
check, blind pass, compare step or DeepL yet.

## Writing rule
Rules 1 to 12 of `review/ar-a2-summary.md`, the A2 writing rule of `review/ar-a2-1.findings.md`, and rules 13 to 18 as settled by
the owner on 2026-12-19 (`review/ar-b1-b2-rules.md`). The owner's sense answers of 2026-12-19 are taken as given; none of the open
sense questions (aarde, attractie, broodje) is in this slice, and nauwkeurig is not in it either.

## New rules
None. Choices that lean on an existing precedent:
- **Parenthesis to separate a twin:** werkwoord `فِعْل (قَوَاعِد)` (doen `فَعَلَ`), after acuut `حَادّ (مَرَض)` and patiënt `مَرِيض (شَخْص)`.
- **Plural for a word whose usual Arabic is plural:** onrust `اِضْطِرَابَات`, binnenland `شُؤُونٌ دَاخِلِيَّة`, nepnieuws `أَخْبَارٌ زَائِفَة`
  (as nieuws `أَخْبَار`, spaargeld `مُدَّخَرَات`).
- **A synonym instead of a qualifier (rule 10):** leerkracht `مُدَرِّس` (leraar `مُعَلِّم`), examen `اِمْتِحَان` (test `اِخْتِبَار`),
  toetsen `اِخْتَبَرَ` (testen `جَرَّبَ`), verslaggever `مُرَاسِل` (journalist `صَحَفِيّ`), welvaart `رَخَاء` (rijkdom `ثَرْوَة`).
- **Definite second term in a set phrase (rule 3):** wijkagent `شُرْطِيُّ الْحَيّ`, voedselbank `بَنْكُ الطَّعَام`, klaslokaal
  `غُرْفَةُ الصَّفّ`, as `سُوقُ الْعَمَل`.

## Rows on rules 13 to 18 (13 rows) and rule 10 inside B1 (7 rows)
- Rule 13 (definite start), rule 17 (titles), rule 18 (sense follows tr): none. Where a qualifier was needed, its wording follows
  tr or uk (inleveren, optellen, adverteren, emigreren, aanbieder, magazine, inburgeren); none of these is an en/tr sense conflict.
- Rule 14 (the verb takes the complement), 3 rows: opleiden `دَرَّبَ عَلَى مِهْنَة` (pad `دَرْب`), lesgeven `دَرَّسَ الطُّلَّاب`
  (les `دَرْس`, studeren `دَرَسَ`), exporteren `صَدَّرَ بَضَائِع` (borst `صَدْر`).
- Rule 15 (an A1/A2 neighbour holds the plain gloss), 9 rows: inleveren `سَلَّمَ الْوَاجِب` (afgeven), opletten `اِنْتَبَهَ جَيِّدًا`
  (letten), optellen `جَمَعَ الْأَعْدَاد` (verzamelen), aantekening `مُلَاحَظَةٌ مَكْتُوبَة` (opmerking), klaslokaal `غُرْفَةُ الصَّفّ`
  (klas), magazine `مَجَلَّةٌ مُصَوَّرَة` (tijdschrift), aankondiging `إِعْلَانٌ رَسْمِيّ` (reclame), vermist `مَفْقُودُ الْأَثَر` (kwijt),
  soap `مُسَلْسَلٌ دِرَامِيّ` (serie).
- Rule 16 (final adverb keeps tanwin): opletten `اِنْتَبَهَ جَيِّدًا`.
- Rule 10 only (B1 against B1, or a noun against an older verb): diploma `شَهَادَةٌ دِرَاسِيَّة` (certificaat `شَهَادَة`), faculteit
  `كُلِّيَّةٌ جَامِعِيَّة` (nier `كُلْيَة`, a vowel-only twin the validate run found), meervoud `صِيغَةُ الْجَمْع` (verzamelen `جَمَعَ`),
  werkwoord `فِعْل (قَوَاعِد)` (doen `فَعَلَ`), nakijken `صَحَّحَ الْوَاجِبَات` (corrigeren `صَحَّحَ`), immigratie `هِجْرَةٌ وَافِدَة`
  (migratie `هِجْرَة`), aanmelding `طَلَبُ اِلْتِحَاق` (registratie `تَسْجِيل`).

## Writer marks (`review/ar-b1-3-writer-fit.csv`: 151 FIT, 18 WEAK)
Same columns as the fit sheet (`id,dutch,pos,category,ar,fit,note`); a reason on each WEAK row and a note on 38 FIT rows (the rule
rows above, synonyms, and the texts kept apart from an older row). The fit check gets `review/ar-b1-3-fit-in.csv` with `fit` and
`note` blank and must not see the writer sheet.
WEAK patterns:
- **Word or qualifier chosen only to stay apart from an older row (8):** opletten, aantekening, werkwoord, nakijken, magazine,
  aankondiging, soap, immigratie.
- **Dutch institution or term with no Arabic equivalent (4):** hogeschool `جَامِعَةٌ تَطْبِيقِيَّة`, lijsttrekker
  `مُتَصَدِّرُ قَائِمَةٍ اِنْتِخَابِيَّة`, statushouder `لَاجِئٌ مُعْتَرَفٌ بِهِ`, inburgeren `حَضَرَ دَوْرَةَ اِنْدِمَاج`.
- **Approximate gloss or phrase for a word with no short MSA term (5):** markeren `ظَلَّلَ النَّصّ`, aanmelding `طَلَبُ اِلْتِحَاق`,
  doorbraak `اِخْتِرَاقٌ نَوْعِيّ`, rubriek `بَابٌ صَحَفِيّ`, ondertitel `تَرْجَمَةٌ عَلَى الشَّاشَة`.
- **Form and section sense (1):** binnenland `شُؤُونٌ دَاخِلِيَّة` (plural, en domestic affairs; tr yurt içi; alternative
  `دَاخِلُ الْبِلَاد`, which mirrors buitenland `خَارِجُ الْبِلَاد`).
WEAK rate 10.7 per 100, below the pilot (15.3) and batch 2 (14.2): education and economy words mostly have a plain one-word Arabic
term that no older row holds.

## Rows the writer is least sure of (UNVERIFIED: no Arabic reader checked any row)
binnenland, rubriek, ondertitel, doorbraak, hogeschool, inburgeren, statushouder, markeren, opletten; among the FIT rows: wijkagent
`شُرْطِيُّ الْحَيّ` (definite second term), actueel `رَاهِن` (formal register), aftrekken `طَرَحَ` (second sense 'to put forward'),
evacueren `أَخْلَى` (also 'to vacate'), nieuwsbrief `نَشْرَةٌ بَرِيدِيَّة` (web usage), and the loanword spellings podcast
`بُودْكَاسْت`, master `مَاجِسْتِير`, geografie `جُغْرَافِيَا`, scheikunde `كِيمْيَاء`; mondeling `شَفَهِيّ` has a second dictionary form
`شَفَوِيّ`.

## Notes for later batches
- Taken here, so the later word needs another text: godsdienst `دِين` (a later schuld/debt must not be plain `دَيْن`, a vowel-only
  twin; staatsschuld took `دَيْنٌ عَامّ`); provider (B1) against aanbieder `مُزَوِّدُ خِدْمَات`; rooster (B1) against tabel `جَدْوَل`;
  opstel (B2) against essay `مَقَالَة`; leerjaar (B2) against schooljaar `عَامٌ دِرَاسِيّ`; rectificatie (B2) against correctie `تَصْحِيح`;
  doceren (B2) against lesgeven `دَرَّسَ الطُّلَّاب` and leerkracht `مُدَرِّس`; scriptie (B2) against proefschrift; toetsing (B2) against
  toetsen `اِخْتَبَرَ`; inburgering (B2) against integratie `اِنْدِمَاج` and inburgeren; immigrant and emigrant (B2) against
  emigreren `هَاجَرَ إِلَى الْخَارِج` and immigratie; oproer (B2) against onrust `اِضْطِرَابَات`; betoger (B2) against protesteren
  `اِحْتَجَّ` and activist `نَاشِط`; blogger (B2) `مُدَوِّن` is not a twin of blog `مُدَوَّنَة` (ة).
- faculteit/nier: `كُلِّيَّة` and `كُلْيَة` share one skeleton; any later word on either root needs a qualifier.

## Files for the next steps (all in `review/`)
- `ar-b1-3-fit-in.csv` (`id,dutch,pos,category,ar,fit,note`, answer columns blank): the second editor's fit check.
- `ar-b1-3-blind-pivot-in.csv` (`id,dutch,pos,ar,en_back`) and `ar-b1-3-blind-nl-in.csv` (`id,dutch,pos,ar_blind_nl,article_guess`):
  the blind sheets, 169 rows each, answer columns blank. Agent wording: as recorded in `review/ar-b1-2.findings.md`.

## Checks (writer step)
`npm run typecheck` clean; `npm test`: 564 tests, 563 pass, 0 fail, 1 skipped; `npm run validate`: content and audio valid,
`ar B1: 488 translated, 0 reviewed (0 by round trip) / 1164 words`, `ar B2: 0 translated`, 5 `ar` vowel-only warnings (the same 5
as on `main`, none new; faculteit/nier was caught by a pre-write check and resolved with a qualifier). Every new text is NFC, fully
vowelled, without tatweel or bidirectional controls, and unique across `ar` words and titles. DeepL: not read (`DEEPL_API_KEY` not
set; advisory only).

## Not done here
No import, no `reviewed` or `review_source` change, no earlier `ar` row changed; `manifest.json`, `release/**`, `scripts/**`,
`data/words*.json` and the other translation files untouched; `ar` stays excluded.

## Agent instructions used and validation of the three outputs (PM)
Same wording and layout as batch 2 (recorded under "Agent instructions used" in `review/ar-b1-2.findings.md`); scratch folders `/tmp/ar-b1-3/{fit,blind-pivot,blind-nl}/` outside the repository, one input sheet each. `validate-blind-pass`: blind pivot valid (169 rows); blind Dutch valid (169 rows); fit check valid (169 rows) on a copy with the `note` column emptied (`--answers fit`, as in batch 2). Fit check: 162 FIT, 7 WEAK (inleveren, spelling, opletten, certificaat, nakijken, soap, opvang), 0 WRONG; only the 7 WEAK rows have a note. Outputs copied unchanged into `review/` before any comparison.

# Compare step (batch 3, 2026-12-19)

**Inputs** (committed in 4109db6 before any comparison; validated by the PM step, see above): `review/ar-b1-3-blind-pivot-out.csv`
(sonnet), `review/ar-b1-3-blind-nl-out.csv` (sonnet, with `article_guess`), `review/ar-b1-3-fit-out.csv` (second editor, strongest
model, writer marks blanked: 162 FIT, 7 WEAK, 0 WRONG), writer marks `review/ar-b1-3-writer-fit.csv` (151 FIT, 18 WEAK).
Compare editor: a new agent that wrote neither the batch nor the fit check.
**Outputs:** result sheet `review/ar-b1-3-result.csv`, `review/ar-b1-3.findings.csv` (one row per word, `verdict` OK / WEAK /
WRONG / UNSURE; `severity` `unsure` for UNSURE, `style` for WEAK, blank for OK), owner sheet `review/ar-b1-3-owner.csv`, spot check
`review/ar-b1-3-spot-check.csv`.
**Fix rule (run plan 2.5, batches 2 to 17):** no row met it; `ar.json` is unchanged in this step.
**DeepL: not run** (`DEEPL_API_KEY` not set); `deepl` / `deepl_same` are blank, so every finding row goes to the owner.

## Counts
- **Pivot pass** (our Arabic back to English, against en and tr): 156 match, 13 close, 0 mismatch. Close: 7 rows where a settled
  rule's qualifier or object narrows en (diploma "academic certificate", opletten "to pay close attention", aantekening "written
  note", lesgeven "to teach students", magazine "illustrated magazine", aankondiging "official announcement", exporteren "to export
  goods"), and 6 sense rows (spelling "spelling or dictation", aanmelding "application for enrolment", enquête "opinion survey",
  soap "drama series", raadslid "municipal council member", inburgeren "to attend an integration course"). A qualifier that is also
  in the tr prompt counts as match (inleveren ödevi, optellen matematik, emigreren yurt dışına, aanbieder hizmet), as does a
  parenthesis that only names the sense (werkwoord "verb (grammar)", as acuut in batch 2).
- **Blind Dutch pass** (the blind writer's Arabic against ours): 122 match, 47 close, 0 mismatch. Match includes case endings,
  hamzat al-wasl marks, ال, number (onrust اضْطِرَاب), a dropped governed preposition (promoten) and vowel variants (censuur رِقَابَة,
  leverancier). Close: 24 rows where ours carries a qualifier or object and the blind writer wrote the bare word, 23 synonyms or near
  words (hogeschool مَعْهَدٌ عَالٍ, onregelmatig شَاذّ, omkomen هَلَكَ, binnenland الدَّاخِل, opvang إِيوَاء, adverteren أَعْلَنَ, ...).
  18 blind texts are taken by other rows and could not be used: exact text of certificaat (diploma), afgeven (inleveren), leraar
  (leerkracht), letten (opletten), verzamelen (optellen), opmerking (aantekening), registratie (aanmelding), tijdschrift (magazine),
  reclame (aankondiging), deur (rubriek), kwijt (vermist), migratie (immigratie); vowel-only twins of pad (opleiden), nier (faculteit),
  doen (werkwoord), les/studeren (lesgeven), verzamelen (meervoud), borst (exporteren).
- **Article check** (123 nouns): 0 disagreements.
- **Close/close rows** (11): diploma, aantekening, lesgeven, aanmelding, magazine, aankondiging, enquête, raadslid, inburgeren,
  exporteren set `OK` (both readers read the meaning; the qualifier follows rule 10, 14 or 15, or the blind text is the head of
  ours); opletten kept as WEAK (below). No close/close row goes to the owner.
- **Verdicts (findings sheet):** 162 OK, 5 WEAK (opletten, nakijken, inleveren, spelling, certificaat), 0 WRONG, 2 UNSURE (soap,
  opvang). Result sheet: 167 `OK`, 2 `owner`.
- **Three readers (ADR-019):** `npm run three-readers -- --lang ar --result review/ar-b1-3-result.csv --findings
  review/ar-b1-3.findings.csv --deepl <header-only file id,lang,dutch,mt> --dry-run`: 0 with a reading, 0 eligible, **0 released**,
  2 held (class: soap, opvang). Released ids: none.

## Fixes applied to `data/translations/ar.json`
None. Considered and **not applied**:
- opletten اِنْتَبَهَ (second editor and blind Dutch agree): exact text of letten (A2); settled rules 15 and 16 answer it.
- nakijken (writer and second editor agree on the defect, "kept apart from corrigeren only"): the readers name different texts
  (رَاجَعَ وَصَحَّحَ, رَاجَعَ); plain رَاجَعَ reads "to review" and loses en "to mark (homework)"; the pivot read ours as en.
- soap (writer and second editor agree on the defect, too wide): no second reader names a text (the blind writer wrote ours);
  owner row.
- opvang (second editor إِيوَاءٌ وَرِعَايَة, blind Dutch إِيوَاء: one head word, not one text): إِيوَاء shares its root with onderdak
  مَأْوَى (A2), which neither reader saw, and the en/tr sense choice (rule 18) is the owner's; owner row.
- spelling تَهْجِئَة (second editor; the pivot also read "or dictation"): the blind Dutch writer chose إِمْلَاء, the school term.

## How the readers were weighed
- Writer vs second editor: both FIT 147, both WEAK 3, writer only 15, second editor only 4.
- Both editors WEAK (3): soap to the owner; opletten and nakijken kept as WEAK (settled rules 10, 15, 16 answer them).
- Second editor only (4): opvang to the owner; inleveren, spelling, certificaat kept as WEAK (the other readers read them as meant).
- Writer only (15): all OK; the second editor and both blind readers read them as meant.

## Owner rows (`review/ar-b1-3-owner.csv`, 2 lines; tier in the question)
- **Tier 1, must read (1):** soap (recommended: change to مُسَلْسَلٌ تِلْفِزْيُونِيٌّ طَوِيل "long-running TV serial").
- **Tier 2, accept unless he objects (1):** opvang (recommended: keep "reception of refugees").
- **Tier 3, skip:** not listed: the 5 WEAK rows (optional suggestions in the findings sheet) and the 20 rule rows listed under
  "Rows on rules 13 to 18"; settled rules answer them.
- No priority guide here: it is written once per owner-sheet group (G2 = batches 3 to 5) by the business analyst.

## Spot check (ADR-019) and native read
- **Draw:** `npm run spot-check -- draw --lang ar --seed 20261219 --result review/ar-b1-3-result.csv`: pool 167 (`OK` rows),
  0 released, the tally does not force 50.
- **Sheet** `review/ar-b1-3-spot-check.csv`: 20 initial and 30 extension rows with en, our Arabic, the pivot reading and the blind
  Dutch Arabic; DeepL not read. Initial 20: verdrinken, progressief, doorbraak, zakenman, aanbieder, tabel, leerkracht, herkomst,
  driehoek, psychologie, onrust, marktaandeel, essay, vragenlijst, komma, campus, immigratie, actueel, hogeschool, voedselbank.
- **Rule:** 0 errors pass; 1 error adds the 30; 2 or more in the 20 fail. The read needs someone who reads Arabic; none is named.

## Notes for later batches
- dictee (if it comes) must not take إِمْلَاء (spelling); sector (if it comes) against bedrijfstak قِطَاع; a later "shelter" word
  against onderdak مَأْوَى and opvang.

## Not done here
No import (`import-roundtrip` / `import-review`), no `reviewed` or `review_source` change; `ar.json` unchanged in this step;
`manifest.json`, `release/**`, `scripts/**` and the other translation files untouched; `ar` stays excluded.

## How long the owner needs
2 lines (1 to read, 1 to accept): about 2 minutes. The 20-word native read: about 20 minutes, 30 more only after one error; it
needs someone who reads Arabic.
