# ar B1 batch 5 (run plan batch 5, 2026-12-19): writer step

**Words:** 169 B1 words, positions 658 to 826 in file order of `data/words-own.json` (`data/words.json` is empty):
`noun-printer` .. `adj-verward`. Slice row `5,B1,169,noun-printer,adj-verward` of `review/ar-b1-b2-batches.csv`; the four
sheets were written empty by `npm run ar-slice -- --level b1 --batch 5` and filled in this step in the same row order. 0 of the
169 were already in `ar.json`; all 169 are `cefr` B1.
**Mix:** 96 nouns, 38 verbs, 35 adjectives. **Categories:** 59 `b1-consumer-shopping`, 37 `b1-relationships-family`, 35
`b1-food-cooking`, 34 `b1-feelings-character`, 4 `b1-technology-internet` (printer, vastlopen, googelen, streamen). No category
title written (all 21 B1 titles exist).
**State:** 169 rows appended after `noun-oplader`, all `reviewed: false`, no `review_source`; no earlier row changed. No fit
check, blind pass, compare step or DeepL yet.

## Writing rule
Rules 1 to 12 of `review/ar-a2-summary.md`, the A2 writing rule of `review/ar-a2-1.findings.md`, and rules 13 to 18 as settled by
the owner on 2026-12-19 (`review/ar-b1-b2-rules.md`). None of the owner's settled word answers (doelstelling, zorgvuldig,
motivatie, vergaderen, werkvloer, stadsdeel, moordenaar, bevallen, plicht, ademen) is in this slice, nor nauwkeurig (B1 position
1018), nor any of the open sense questions (aarde, attractie, broodje are A2 rows); no text here touches them. No text uses
`دَيْن`, `أَمْن`, `أَنْشَأَ` or `عِبَارَة`.

## New rules
None. Choices that lean on an existing precedent:
- **Built like an older row:** grootouder `أَحَدُ الْجَدَّيْن` (ouder `أَحَدُ الْوَالِدَيْن`), zielig `مُثِيرٌ لِلشَّفَقَة` (interessant
  `مُثِيرٌ لِلِاهْتِمَام`).
- **A pair kept apart by its qualifier:** exclusief `غَيْرُ مَشْمُولٍ فِي السِّعْر` / inbegrepen `مَشْمُولٌ فِي السِّعْر` (tr and uk
  carry the price qualifier); mengen `خَلَطَ` / mixen `خَلَطَ بِالْخَلَّاط`; annuleren `أَلْغَى` / opzeggen `أَلْغَى الِاشْتِرَاك`.
- **Verb plus verbal noun in the pause form (rule 5):** terugsturen `أَعَادَ إِرْسَال` (as recyclen `أَعَادَ تَدْوِير`).
- **Definite second term in a set phrase (rule 3):** menu `قَائِمَةُ الطَّعَام`, toiletpapier `وَرَقُ الْمِرْحَاض`, wachtrij
  `صَفُّ الِانْتِظَار`, wantrouwen `اِنْعِدَامُ الثِّقَة`, peperduur `بَاهِظُ الثَّمَن`, zelfgemaakt `مَنْزِلِيُّ الصُّنْع`.
- **Plural for a mass noun:** graan `حُبُوب` (as uitstoot, apparatuur).
- **Masculine citation of a person noun (rules 3 and 9):** verloofde `خَطِيب` (fiancé(e)).

## Rows on rules 13 to 18 and rule 10
- Rule 13 (definite start), rule 17 (titles): none.
- Rule 14 (the verb takes the complement), 1 row: smeren `دَهَنَ الْخُبْز` (vet `دُهْن`).
- Rule 15 (an A1/A2 neighbour holds the plain gloss), 16 rows: terugbrengen `أَعَادَ إِلَى الْمَتْجَر` (teruggeven `أَعَادَ`), knoop
  `زِرُّ مَلَابِس` (knop `زِرّ`), opsturen `أَرْسَلَ بِالْبَرِيد` (sturen `أَرْسَلَ`), wachtrij (rij `طَابُور`), reservering
  `حَجْزٌ مُسْبَق` (reserveren `حَجَزَ`), pittig `حِرِّيف` (heet `حَارّ`), kleinzoon `حَفِيدٌ ذَكَر` (kleinkind `حَفِيد`), gehuwd
  `مُتَأَهِّل` (getrouwd `مُتَزَوِّج`), puber `يَافِع` (tiener `مُرَاهِق`), oprecht `مُخْلِص` (eerlijk `صَادِق`), schrik `فَزَعٌ مُفَاجِئ`
  (schrikken `فَزِعَ`), stom `أَحْمَق` (dom `غَبِيّ`, belachelijk `سَخِيف`), boekhandel `مَتْجَرُ كُتُب` (bibliotheek `مَكْتَبَة`),
  benieuwd `مُتَشَوِّقٌ لِلْمَعْرِفَة` (nieuwsgierig `فُضُولِيّ`), alleenstaand `يَعِيشُ بِمُفْرَدِهِ` (alleen `بِمُفْرَدِهِ`), afrekenen
  `دَفَعَ الْحِسَاب` (betalen `دَفَعَ`).
- Rule 16 (final adverb keeps tanwin), 1 row: samenwonen `عَاشَ مَعًا`.
- Rule 18 (sense follows tr), 1 row: fanatiek `شَدِيدُ الْحَمَاس` (tr hevesli, tutkulu; en fanatical). stoer is an en/tr sense
  conflict that rule 18 cannot settle (tr havalı "cool" has no MSA word); WEAK, below.
- Rule 10 only (B1 against B1): balie `مَكْتَبُ الْخِدْمَة` (receptie `مَكْتَبُ الِاسْتِقْبَال`), voordelig `اِقْتِصَادِيّ` (betaalbaar
  `مَعْقُولُ الثَّمَن`), haat `كَرَاهِيَة` (haten `كَرِهَ`, so not `كُرْه`), the three pairs above.

## Writer marks (`review/ar-b1-5-writer-fit.csv`: 145 FIT, 24 WEAK)
Same columns as the fit sheet (`id,dutch,pos,category,ar,fit,note`); a reason on each WEAK row and a note on 64 FIT rows (rule rows,
texts kept apart from an older row, second senses, later-word notes). The fit check gets `review/ar-b1-5-fit-in.csv` with `fit`
and `note` blank and must not see the writer sheet.
WEAK patterns:
- **Word or complement chosen only to stay apart from an older row (7):** smeren, gehuwd, puber, stom, balie, voordelig, peuter.
- **Phrase for a word with no short MSA term (10):** vastlopen `تَوَقَّفَ عَنِ الِاسْتِجَابَة`, bouwmarkt `مَتْجَرُ مَوَادِّ الْبِنَاء`,
  houdbaar `طَوِيلُ الصَّلَاحِيَة`, trakteren `دَعَا عَلَى حِسَابِهِ`, borrel `جَلْسَةُ شَرَاب`, bevriend `عَلَى صَدَاقَة`,
  alleenstaand `يَعِيشُ بِمُفْرَدِهِ`, benieuwd, and the in-law pair zwager `أَخُو الزَّوْجِ أَوِ الزَّوْجَة` (also narrower: it leaves
  out tr enişte) / schoonvader `وَالِدُ الزَّوْجِ أَوِ الزَّوْجَة` (both follow uk).
- **Approximate gloss (3):** pannenkoek `فَطِيرَةٌ رَقِيقَة`, plagen `مَازَحَ`, daten `وَاعَدَ`.
- **Loanword (2):** googelen `بَحَثَ فِي غُوغِل` (also `جُوجِل`), shirt `تِي شِيرْت`.
- **Sense between en and tr (2):** stoer `جَرِيء`, fanatiek (rule 18).
WEAK rate 14.2 per 100, as batch 2 (14.2) and above batches 3 and 4 (10.7, 10.1): family and feelings words mostly have a
plain MSA word that an A1/A2 row already holds (married, teenager, honest, stupid, alone), and shopping and food bring Dutch
customs (borrel, trakteren, bouwmarkt) without an Arabic term.

## Rows the writer is least sure of (UNVERIFIED: no Arabic reader checked any row)
stoer, fanatiek, borrel, trakteren, plagen, daten, gehuwd `مُتَأَهِّل`, peuter `طِفْلٌ دَارِج`, pannenkoek, voordelig `اِقْتِصَادِيّ`,
houdbaar (spelling `صَلَاحِيَة` / `صَلَاحِيَّة`); among the FIT rows: langskomen `مَرَّ عَلَى` (also "passed over"), hekel `نُفُور`
("aversion", stronger than dislike), mode `مُوضَة` (everyday, `أَزْيَاء` formal), sieraad `حِلْيَة`, etiket `مُلْصَق` (also
"sticker"), laars `حِذَاءٌ طَوِيلُ السَّاق`, portie `حِصَّةُ طَعَام`, schoonmoeder `حَمَاة` (one word while schoonvader is a phrase),
verzenden `شَحَنَ طَرْد` (`شَحَنَ` is also opladen), bewonderen `أُعْجِبَ بِ` (passive form), and the loanword spellings
`كَتَالُوج`, `بُرُوتِين`, `سَلْمُون`, `رُومَانْسِيّ`, `كَرْتُون`.

## Sensitive words (fit check item 6)
borrel `جَلْسَةُ شَرَاب` may read as an alcohol gathering; flirten `غَازَلَ`, daten `وَاعَدَ`, samenwonen `عَاشَ مَعًا` and tatoeage
`وَشْم` are neutral glosses of neutral Dutch words. None is offensive; the PM may raise borrel with the fit check.

## Notes for later batches
- Taken here, so the later word needs another text: afzeggen (B1) not plain `أَلْغَى` (annuleren), e.g. the pause form
  `أَلْغَى مَوْعِد`; uitwisselen (B1) not `تَبَادَلَ` (ruilen), e.g. `تَبَادَلَ الْآرَاء`; vastzitten (B1) against vastlopen, and not
  `عَلِقَ` (vowel-only twin of hangen `عَلَّقَ`); verwarren and verwarrend (B1) against verwarring `اِرْتِبَاك` and verward `مُرْتَبِك`
  (`أَرْبَكَ`, `مُرْبِك` are free); eerlijkheid (B1) not `صِدْق` (vowel-only twin of geloven `صَدَّقَ`); begrafenis (if it comes)
  against uitvaart `جِنَازَة` (`دَفْن` is free).
- Checked free (no exact or vowel-only twin): medelijden `شَفَقَة`, dapper `شُجَاع` (moed `شَجَاعَة` differs by `ة`), kroeg `حَانَة`,
  and `قَمِيص`, `عَشَاء`, `أَزْيَاء`, `صِهْر`, `حَمُو`, `مُرَاهَقَة`.

## Files for the next steps (all in `review/`)
- `ar-b1-5-fit-in.csv` (`id,dutch,pos,category,ar,fit,note`, answer columns blank): the second editor's fit check.
- `ar-b1-5-blind-pivot-in.csv` (`id,dutch,pos,ar,en_back`) and `ar-b1-5-blind-nl-in.csv` (`id,dutch,pos,ar_blind_nl,article_guess`):
  the blind sheets, 169 rows each, answer columns blank. Agent wording: as recorded in `review/ar-b1-2.findings.md`.

## Checks (writer step)
`npm run typecheck` clean; `npm test`: 564 tests, 563 pass, 0 fail, 1 skipped; `npm run validate`: content and audio valid,
`ar B1: 826 translated, 0 reviewed (0 by round trip) / 1164 words`, `ar B2: 0 translated`, 5 `ar` vowel-only warnings (the same 5
as on `main`, none new). A pre-write script outside the repository compared every new text with all `ar` words and titles and
with the other new texts: 0 exact and 0 vowel-only twins. The first draft had two exact twins (wachtrij `طَابُور` = rij, now
`صَفُّ الِانْتِظَار`; stom `سَخِيف` = belachelijk, now `أَحْمَق`); its shared-word listing showed the other near rows named above.
Every new text is NFC, fully vowelled (one script check per letter; the only unmarked letters besides long vowels and the pausal
last letter are a sun-letter lam and a long `ي` after a shadda-kasra), without tatweel or bidirectional controls. DeepL: not read
(`DEEPL_API_KEY` not set; advisory only).

## Not done here
No import, no `reviewed` or `review_source` change, no earlier `ar` row changed; `manifest.json`, `release/**`, `scripts/**`,
`data/words*.json` and the other translation files untouched; `ar` stays excluded.

## Agent instructions used and validation of the three outputs (PM)
Same wording and layout as batch 2 (recorded under "Agent instructions used" in `review/ar-b1-2.findings.md`); scratch folders `/tmp/ar-b1-5/{fit,blind-pivot,blind-nl}/` outside the repository, one input sheet each. `validate-blind-pass`: blind pivot valid (169 rows); blind Dutch valid (169 rows; verbs and adjectives left `article_guess` empty); fit check valid (169 rows) on a copy with the `note` column emptied (`--answers fit`). Fit check: 155 FIT, 14 WEAK (terugsturen, gehuwd, plagen, oprecht, stoer, eenzaamheid, puber, terugbrengen, verzenden, houdbaar, diner, zwager, pannenkoek, alleenstaand), 0 WRONG; only the 14 WEAK rows have a note. Outputs copied unchanged into `review/` before any comparison.

# Compare step (batch 5, 2026-12-19)

**Inputs** (committed in 478ad37 before any comparison; validated by the PM step, see above): `review/ar-b1-5-blind-pivot-out.csv`
(sonnet), `review/ar-b1-5-blind-nl-out.csv` (sonnet, with `article_guess`; empty for verbs and adjectives), `review/ar-b1-5-fit-out.csv`
(second editor, strongest model, writer marks blanked: 155 FIT, 14 WEAK, 0 WRONG), writer marks `review/ar-b1-5-writer-fit.csv` (145 FIT,
24 WEAK). Compare editor: a new agent that wrote neither the batch nor the fit check.
**Outputs:** result sheet `review/ar-b1-5-result.csv`, `review/ar-b1-5.findings.csv` (one row per word, `verdict` OK / WEAK /
WRONG / UNSURE; `severity` `unsure` for UNSURE, `style` for WEAK, blank for OK), owner sheet `review/ar-b1-5-owner.csv`, spot check
`review/ar-b1-5-spot-check.csv`.
**DeepL: not run** (`DEEPL_API_KEY` not set); `deepl` / `deepl_same` are blank, so every finding row goes to the owner.

## Counts
- **Pivot pass** (our Arabic back to English, against en and tr): 168 match, 1 close, 0 mismatch. Close: stoer ("bold" against en
  tough, tr havalı "cool"). A sense that follows tr counts as match (fanatiek "very enthusiastic" = tr hevesli, settled rule 18;
  exclusief, inbegrepen, opsturen, verzenden, smeren, mixen, knoop, deksel follow the tr qualifier).
- **Blind Dutch pass** (the blind writer's Arabic against ours): 105 match, 63 close, 1 mismatch. Match includes case endings, `ال`,
  hamza and vowel variants (postzegel, rauw, vijandig) and a missing governed preposition (pesten, verwelkomen, uitlachen). Close: 26
  rows where the blind text is taken by another row (exact text of vriezen, teruggeven, breedte, knop, sturen x2, bibliotheek, rij,
  mengen, heet, vriend, kleinkind, opa, getrouwd, storen, tiener, vrijgezel, bezoeken, nieuwsgierig, sterk, dom; vowel-only twins of
  reserveren, vet, haten, wond, schrikken), the rest bare heads of our qualified text or synonyms. Mismatch: exclusief (the blind
  writer took the other sense, `حَصْرِيّ` "exclusive"; ours follows en excluding and tr hariç (fiyat)).
- **Article check** (96 nouns): 0 disagreements.
- **Close/close rows** (1): stoer, to the owner.
- **Verdicts (findings sheet):** 154 OK, 12 WEAK (terugbrengen, verzenden, houdbaar, diner, pannenkoek, zwager, alleenstaand, gehuwd,
  plagen, puber, oprecht, eenzaamheid), 0 WRONG, 3 UNSURE (terugsturen, stoer: suggested texts; exclusief: blind Dutch mismatch).
  Result sheet: 166 `OK`, 3 `owner`.
- **Three readers (ADR-019):** `npm run three-readers -- --lang ar --result review/ar-b1-5-result.csv --findings
  review/ar-b1-5.findings.csv --deepl <header-only file id,lang,dutch,mt> --dry-run`: 0 with a reading, 0 eligible, **0 released**,
  3 held (class: exclusief, terugsturen, stoer). Released ids: none.

## Fixes applied to `data/translations/ar.json`: none
No row met the fix rule (two independent readers agree on the defect and on the same better text, and the text keeps every settled
rule). Considered and **not applied**:
- diner `عَشَاء` (second editor and blind Dutch wrote the same free text): en "dinner (formal meal)" and tr "akşam yemeği (davet)"
  both name the formal meal, the Dutch sense of diner; the fix would leave the en/tr sense (rule 11).
- gehuwd `مُتَزَوِّج` (second editor, blind Dutch; writer WEAK too): exact text of getrouwd (A2), rule 15.
- puber `مُرَاهِق` (second editor, blind Dutch; writer WEAK too): exact text of tiener (A2), rule 15.
- verzenden `أَرْسَلَ` (second editor, blind Dutch): exact text of sturen (A1); the editor's other text `شَحَنَ` is opladen. Rule 15.
- oprecht: the second editor's `صَادِق` is eerlijk (A2, rule 15); the blind Dutch writer wrote our `مُخْلِص` itself.
- terugsturen (second editor `أَرْجَعَ بِالْبَرِيد`, blind Dutch `أَرْجَعَ`) and stoer (second editor `قَوِيُّ الْمَظْهَر`, blind Dutch
  `قَوِيّ`, the exact text of sterk): the readers share a head word, not a text. Both are owner rows with the editor's free text
  as the suggestion.
- plagen (writer and second editor WEAK; the editor's `أَغَاظَ` "to vex"): tr takılmak (şakayla) names the playful sense (rule 18);
  the blind Dutch `أَزْعَجَ` is storen; the pivot read "to tease".
- zwager, alleenstaand, pannenkoek (writer and second editor WEAK on one defect): no common text (see the findings sheet);
  pannenkoek's ours reads "thin pancake", as tr krep.
- eenzaamheid, terugbrengen (second editor only): one reader; the blind writer wrote our `وَحْدَة` for eenzaamheid, and the blind
  `أَعَادَ` for terugbrengen is teruggeven.

## How the readers were weighed
- Writer vs second editor: both FIT 139, both WEAK 8, writer only 16, second editor only 6.
- Both WEAK (8): stoer to the owner; houdbaar, pannenkoek, zwager, alleenstaand, gehuwd, plagen, puber kept as WEAK (a settled rule
  blocks the readers' text, or no common text).
- Second editor only (6): terugsturen to the owner; terugbrengen, verzenden, diner, oprecht, eenzaamheid kept as WEAK.
- Writer only (16): all OK (vastlopen, googelen, shirt, voordelig, balie, bouwmarkt, trakteren, borrel, smeren, bevriend, daten,
  schoonvader, peuter, benieuwd, stom, fanatiek); the second editor and the pivot read them as meant.
- Sensitive words: borrel `جَلْسَةُ شَرَاب` follows tr içkili buluşma ("drinks"); flirten, daten, samenwonen, tatoeage are neutral.
  None is offensive; no owner row.

## Owner rows (`review/ar-b1-5-owner.csv`, 3 lines; tier in the question)
- **Tier 1, must read (2):** terugsturen (recommended: change to `أَرْجَعَ بِالْبَرِيد` "to send back by post"; ours may read
  "to resend"), stoer (recommended: change to `قَوِيُّ الْمَظْهَر` "tough-looking"; ours reads "bold").
- **Tier 2, accept unless he objects (1):** exclusief (keep "not included in the price").
- **Tier 3, skip:** not listed: the 12 WEAK rows (optional suggestions in the findings sheet) and the rule rows listed under "Rows on
  rules 13 to 18 and rule 10"; settled rules answer them.
- No priority guide here: it is written once per owner-sheet group (G2 = batches 3 to 5) by the business analyst.

## Spot check (ADR-019) and native read
- **Draw:** `npm run spot-check -- draw --lang ar --seed 20261219 --result review/ar-b1-5-result.csv`: pool 166 (`OK` rows),
  0 released, the tally does not force 50.
- **Sheet** `review/ar-b1-5-spot-check.csv`: 20 initial and 30 extension rows with en, our Arabic, the pivot reading and the blind
  Dutch Arabic; DeepL not read. Initial 20: proeven, veiling, mengsel, lidmaatschap, vastlopen, tatoeage, toiletpapier, mouw, afhalen,
  peperduur, gewoonte, mand, naïef, gevuld, ontvangst, kwetsen, eiwit, ruilen, langskomen, voordelig.
- **Rule:** 0 errors pass; 1 error adds the 30; 2 or more in the 20 fail. The read needs someone who reads Arabic; none is named.

## Notes for later batches
- Free and named here: `أَرْجَعَ`, `أَرْجَعَ بِالْبَرِيد`, `قَوِيُّ الْمَظْهَر`, `عَشَاء`, `صِهْر`, `شُعُورٌ بِالْوَحْدَة`; a later word
  that takes one waits for the owner's terugsturen and stoer answers. ongehuwd and schoonzus (in the word list, no ar text yet) sit next
  to gehuwd and zwager.

## Not done here
No import (`import-roundtrip` / `import-review`), no `reviewed` or `review_source` change; `ar.json` unchanged in this step;
`manifest.json`, `release/**`, `scripts/**` and the other translation files untouched; `ar` stays excluded.

## How long the owner needs
3 lines (2 to read, 1 to accept): about 2 minutes. The 20-word native read: about 20 minutes, 30 more only after one error; it
needs someone who reads Arabic.
