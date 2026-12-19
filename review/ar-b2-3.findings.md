# ar B2 batch 3 (run plan batch 10, 2026-12-19): writer step

**Words:** 157 B2 words, positions 315 to 471 of the B2 words in file order of `data/words-own.json`: `noun-beëdiging` ..
`verb-toedienen`. Slice row `10,B2,157,noun-beëdiging,verb-toedienen` of `review/ar-b1-b2-batches.csv`. 0 of the 157 were already in
`ar.json`; all 157 are `cefr` B2.
**Sheet names:** made with `npm run ar-slice -- --level b2 --batch 3` (the tool counts B2 batches within the level; `--batch 10` would
slice run plan batch 17), after the texts were written, so every file is `review/ar-b2-3-*`. First and last ids checked against the
slice row: `noun-beëdiging`, `verb-toedienen`.
**Mix:** 116 nouns, 12 verbs, 29 adjectives. **Categories:** 35 `b2-law-administration`, 120 `b2-politics-society`, 2
`b2-science-health` (straling, toedienen). All Dutch lemmas are at most 12 letters (homohuwelijk, islamofobie, liberalisme,
legitimiteit, persvrijheid, zakkenvuller, onveiligheid, waakzaamheid, weerbaarheid are the longest).
**State:** 157 rows appended after `noun-afschrift`, all `reviewed: false`, no `review_source`. No earlier row and no category title
changed (the 16 B2 titles were written in batch 8). No fit check, blind pass, compare step or DeepL yet.

## Writing rule
Rules 1 to 12 of `review/ar-a2-summary.md`, the A2 writing rule of `review/ar-a2-1.findings.md`, and rules 13 to 18 as settled on
2026-12-19 (`review/ar-b1-b2-rules.md`). Settled owner answers: none of the six changed words (doelstelling, zorgvuldig, motivatie,
vergaderen, werkvloer, stadsdeel) or the kept rows (moordenaar, bevallen, plicht, ademen) is in the slice; vergaderen `اِجْتَمَعَ` is a
neighbour of bijeenroepen (below). No debt word is in the slice and no text uses `دَيْن`. None of the open sense questions (aarde,
attractie, broodje) is in the slice or used by a text here. No text depends on a pending G2, G3 or G4 owner row. No text uses the blocked
`أَمْن` (bare), `عِبَارَة`, `خِطَاب`, `تَجَاوُز`, plain `فَصْل`/`فَصَلَ`, `مُدَرَّب`, `مُنَظَّم`, plain `قَيِّم`, plain `حَمَى` or plain `دَخَلَ`.

Notes from earlier batches applied: kansspel (B1 batch 6 note: `قِمَار` free; taken here `لُعْبَةُ حَظّ`, closer to en and tr, so `قِمَار`
stays free); betoger `مُتَظَاهِر` against protesteren `اِحْتَجَّ` and activist `نَاشِط` (batch 3 note); immigrant and emigrant against
emigreren and immigratie (batch 3 note: worded as those two, below); oproer against onrust `اِضْطِرَابَات` (batch 3 note); inburgering
against integratie `اِنْدِمَاج` and inburgeren (batch 3 note); gematigd not `مُعْتَدِل` (batch 7 note, mild); kinderarbeid
`عِمَالَةُ الْأَطْفَال` (batch 8 plan).

## New rules
None. Choices that lean on an existing precedent:
- **Definite object instead of a pause-form tanwin object** (batch 7 to 9 practice): aantreden `تَوَلَّى الْمَنْصِب`, scanderen
  `رَدَّدَ الشِّعَارَات`, toespreken `خَاطَبَ الْجُمْهُور`, toedienen `أَعْطَى الدَّوَاء`, polderen `سَعَى إِلَى التَّوَافُق`. Two indefinite objects
  where the indefinite reads right: hervormen `أَجْرَى إِصْلَاحَات` ("carried out reforms", plural in `ات`, no visible tanwin), bijeenroepen
  `دَعَا إِلَى اِجْتِمَاع` ("called a meeting"; hamzat al-wasl with kasra mid-phrase, the file's convention).
- **Verb with its governed preposition** (rule 8): onterven `حَرَمَ مِنَ الْمِيرَاث`, wildplassen `تَبَوَّلَ فِي الشَّارِع`.
- **Adjective written as an adjective, not a verb phrase:** oneigenlijk `خَارِجٌ عَنِ الْغَرَض`, aanhangig `مَنْظُورٌ أَمَامَ الْقَضَاء`,
  maakbaar `قَابِلٌ لِلتَّشْكِيل`, soeverein `ذُو سِيَادَة`; adjective idafa as `فَاحِشُ الثَّرَاء`: autonoom `ذَاتِيُّ الْحُكْم`, gematigd
  `مُعْتَدِلُ الْآرَاء`, eensgezind `مُوَحَّدُ الصَّفّ`, vrijzinnig `حُرُّ الْفِكْر`; one-word adjectives elsewhere.
- **Mirror pairs:** geweldloos `غَيْرُ عَنِيف` / gewelddadig `عَنِيف`; rechtvaardig `عَادِل` / oneerlijk `غَيْرُ عَادِل`.
- **Defective forms (rule 6):** strafrechter `قَاضٍ جِنَائِيّ`, wantoestand `وَضْعٌ مُزْرٍ` (tanwin kasra on the defective word, as `مُرْتَخٍ`).
- **Set phrase with a definite second term (rule 3):** beëdiging `أَدَاءُ الْيَمِين`, onteigening `نَزْعُ الْمِلْكِيَّة`, heling
  `إِخْفَاءُ الْمَسْرُوقَات`, wapenhandel `تِجَارَةُ الْأَسْلِحَة`, eerherstel `رَدُّ الِاعْتِبَار`, afgifte `إِصْدَارُ الْوَثَائِق`, gunning
  `تَرْسِيَةُ الْمُنَاقَصَة`, formatie `تَشْكِيلُ الْحُكُومَة`, bewind `نِظَامُ الْحُكْم`, dodental `حَصِيلَةُ الْوَفَيَات`, persvrijheid
  `حُرِّيَّةُ الصَّحَافَة`, kiesrecht `حَقُّ الِاقْتِرَاع`, kinderarbeid, vredesmacht `قُوَّةُ حِفْظِ السَّلَام`, vragenuur `جَلْسَةُ الْأَسْئِلَة`,
  asielbeleid `سِيَاسَةُ اللُّجُوء`, the three phobias. No text starts with `ال` (rule 13 not used).
- **Families worded alike** (check 4): the phobias islamofobie `رُهَابُ الْإِسْلَام`, homofobie `رُهَابُ الْمِثْلِيَّة`, xenofobie
  `رُهَابُ الْأَجَانِب`; the election words with `اِنْتِخَابِيّ` (electoraal bare; stemgedrag, kiesdrempel, kieskring, kiesstelsel in
  noun-adjective phrases); emigrant `مُهَاجِرٌ إِلَى الْخَارِج` (as emigreren) and immigrant `مُهَاجِرٌ وَافِد` (as immigratie), migreren bare
  `هَاجَرَ`; bankoverval `سَطْوٌ عَلَى بَنْك` as inbraak `سَطْوٌ عَلَى مَنْزِل`; lobby `جَمَاعَةُ ضَغْط` and lobbyist `مُمَثِّلُ جَمَاعَةِ ضَغْط`.

## Qualifiers (batch 9's compare step removed three qualifiers that no rule needed)
Every qualifier in this batch is required by a rule or is the sense of the Dutch word itself:
- Rule 15 (an older row holds the plain gloss): kennisgeving `إِشْعَارٌ رَسْمِيّ` (mededeling `إِشْعَار`), motie `اِقْتِرَاحٌ بَرْلَمَانِيّ`
  (suggestie `اِقْتِرَاح`), mandaat `تَفْوِيضٌ نِيَابِيّ` (machtiging `تَفْوِيض`), doelwit `هَدَفٌ لِلْهُجُوم` (doel `هَدَف`), gematigd (mild),
  redevoering `خُطْبَةٌ رَسْمِيَّة` (toespraak `خُطْبَة`), kanshebber `مُرَشَّحٌ قَوِيّ` (gegadigde `مُرَشَّح`), inburgering
  `اِنْدِمَاجُ الْمُهَاجِرِين` (integratie `اِنْدِمَاج`). Five of these also follow tr (rule 18): resmî bildirim, hedef (saldırı), resmî
  konuşma, güçlü aday, entegrasyon (göçmen); gematigd follows en "(in views)".
- Rule 10: smeergeld `مَالُ الرِّشْوَة` (omkoping `رِشْوَة`, B2), segregatie `فَصْلٌ اِجْتِمَاعِيّ` (bare `فَصْل` is seizoen; tr ayrışma
  (toplumsal)).
- The sense of the Dutch compound itself, not a qualifier: strafrechter, staatsbezoek, noodhulp, wereldmacht, namaak (tr sahte ürün),
  afgifte (en and tr: of a document), illegaliteit (en illegal status), stemgedrag, burgerzin.
- Dropped while writing: beding first had `شَرْطٌ تَعَاقُدِيّ`; no rule needs the qualifier (bare `شَرْط` is free and not a twin of politie
  `شُرْطَة` under any key), so the row is bare `شَرْط`. embargo is bare `حَظْر` for the same reason (WEAK, below).

## Rows on rules 13 to 18 and rule 10 (16 distinct rows)
- Rule 13 (definite start), rule 14 (verb complement against a noun twin), rule 16 (final adverb), rule 17 (titles): none.
- Rule 15, 11 rows: kennisgeving, motie, autonoom `ذَاتِيُّ الْحُكْم` (zelfstandig `مُسْتَقِلّ`), mandaat, doelwit, hervormen
  `أَجْرَى إِصْلَاحَات` (herstellen `أَصْلَحَ`), gematigd, redevoering, kanshebber, inburgering, toedienen `أَعْطَى الدَّوَاء` (geven `أَعْطَى`).
- Rule 18 (sense follows tr where en is wider or narrower), 7 rows: kennisgeving, doelwit, redevoering, kanshebber, inburgering (all also
  rule 15), oproer `تَمَرُّد` (tr ayaklanma, uk заколот; en riot (uprising)), leegloop `تَنَاقُصُ السُّكَّان` (tr nüfus kaybı).
- Rule 10 only, 3 rows: smeergeld, segregatie, misstand `اِنْتِهَاك` (plain `تَجَاوُز` is a vowel-only twin of inhalen `تَجَاوَزَ`;
  overtreding holds `مُخَالَفَة`).
- Synonym choices where an older row holds the first gloss (writer sheet notes, not rule rows): onpartijdig `غَيْرُ مُنْحَاز` (neutraal
  `مُحَايِد`), kiesrecht `حَقُّ الِاقْتِرَاع` (stemrecht `حَقُّ التَّصْوِيت`), terugtreden `تَنَحَّى` (aftreden `اِسْتَقَالَ`), rompslomp (routine
  `رُوتِين`), neutraliteit `حِيَاد`, kansspel `لُعْبَةُ حَظّ` (geluk `حَظّ`, inside a phrase).

## Writer marks (`review/ar-b2-3-writer-fit.csv`: 134 FIT, 23 WEAK)
Same columns as the fit sheet (`id,dutch,pos,category,ar,fit,note`); a reason on each WEAK row and a note on every FIT row. The fit check
gets `review/ar-b2-3-fit-in.csv` with `fit` and `note` blank and must not see the writer sheet. WEAK by part of speech: 18 nouns, 0 verbs,
5 adjectives.
WEAK patterns:
- **(a) No short MSA term, a phrase or a loose rendering (10):** illegaliteit `وَضْعٌ غَيْرُ قَانُونِيّ`, pakkans `اِحْتِمَالُ الْقَبْض`,
  oneigenlijk `خَارِجٌ عَنِ الْغَرَض`, rompslomp `تَعْقِيدَاتٌ إِدَارِيَّة`, aanhangig `مَنْظُورٌ أَمَامَ الْقَضَاء`, loverboy
  `مُسْتَدْرِجٌ لِلدَّعَارَة`, lobbyist `مُمَثِّلُ جَمَاعَةِ ضَغْط`, informateur `وَسِيطُ الِائْتِلَاف`, leegloop `تَنَاقُصُ السُّكَّان`, brandbrief
  `نِدَاءٌ عَاجِل`.
- **(b) Qualifier chosen only to stay apart from an older row (2):** mandaat `تَفْوِيضٌ نِيَابِيّ`, doelwit `هَدَفٌ لِلْهُجُوم`.
- **(c) Second reading or a shade off (11):** clandestien `سِرِّيّ` ("secret"; tr kaçak), autonoom `ذَاتِيُّ الْحُكْم` (self-governing only),
  misstand `اِنْتِهَاك` ("violation"), inclusie `إِدْمَاج` (next to integratie), feminisme `نَسَوِيَّة` (also the feminine adjective),
  weerbaarheid `صُمُود` ("steadfastness"), oproer `تَمَرُّد` ("rebellion", en also riot), patstelling `طَرِيقٌ مَسْدُود` (also a real
  blocked road), orthodox `أُرْثُوذُكْسِيّ` (first reads the church), zakkenvuller `مُسْتَغِلّ` ("exploiter"), embargo `حَظْر` (alone
  reads "ban").
WEAK rate 14.6 per 100, between batch 9 (12.1) and batch 8 (17.2). The politics words mostly have fixed MSA terms (`تَشْكِيلُ الْحُكُومَة`,
`عَتَبَةٌ اِنْتِخَابِيَّة`, `قُوَّةُ حِفْظِ السَّلَام`, `مَحْسُوبِيَّة`, `شَعْبَوِيّ`); the weak rows are Dutch-specific concepts (informateur,
loverboy, brandbrief, polder-type words) and abstract nouns with a second reading.

## Rows the writer is least sure of (UNVERIFIED: no Arabic reader checked any row)
The 23 WEAK rows, most of all loverboy, brandbrief, leegloop, clandestien, misstand, zakkenvuller and weerbaarheid. Among the FIT rows:
gerechtigd `مُسْتَحِقّ` (also "due, deserving"), alimentatie `نَفَقَة` (also "expense"), aangetekend `مُسَجَّل` (also "recorded"), behoudend
`مُحَافِظ` (also "governor" as a noun), medeburger `مُوَاطِن` (en fellow citizen is a shade wider; tr yurttaş), consensus `إِجْمَاع` (leans
"unanimity"), seksisme `تَمْيِيزٌ جِنْسِيّ` (also "sexual discrimination"), voorvechter `مُنَاضِل` ("struggler for a cause"), militant `كِفَاحِيّ`,
stelsel `مَنْظُومَة`, taboe `تَابُو` (loanword), meineed `يَمِينٌ كَاذِبَة` (literal; `شَهَادَةُ الزُّور` is the other usual term).

## Confusables inside the batch (check 5; none is a twin under any key)
- burgerschap `مُوَاطَنَة` and medeburger `مُوَاطِن` (one letter and a vowel apart); feminist `نَسَوِيّ` and feminisme `نَسَوِيَّة`; diplomatiek
  `دِبْلُومَاسِيّ` and diplomatie `دِبْلُومَاسِيَّة`: adjective or person and abstract noun, as legitiem/legitimiteit across batches.
- emigrant `مُهَاجِرٌ إِلَى الْخَارِج`, immigrant `مُهَاجِرٌ وَافِد`, migreren `هَاجَرَ`, ontheemd `نَازِح`.
- dissident `مُعَارِضٌ سِيَاسِيّ` and tegengeluid `صَوْتٌ مُعَارِض` share `مُعَارِض`.
- achterban `قَاعِدَةٌ شَعْبِيَّة`, aanhang `أَنْصَار`, draagvlak `تَأْيِيدٌ شَعْبِيّ`: base, followers, support.
- bewind `نِظَامُ الْحُكْم`, stelsel `مَنْظُومَة`, kiesstelsel `نِظَامٌ اِنْتِخَابِيّ`.
- beëdiging `أَدَاءُ الْيَمِين` and meineed `يَمِينٌ كَاذِبَة` share `يَمِين` (rechts holds bare `يَمِين`).
- consensus `إِجْمَاع`, eensgezind `مُوَحَّدُ الصَّفّ`, polderen `سَعَى إِلَى التَّوَافُق`.
- bijeenroepen `دَعَا إِلَى اِجْتِمَاع` next to vergaderen `اِجْتَمَعَ` (owner answer) and uitnodigen `دَعَا`.
- voorvechter `مُنَاضِل` and militant `كِفَاحِيّ`: two roots on purpose.

## Sensitive words (check 6)
loverboy, homohuwelijk, homofobie, islamofobie, xenofobie, seksisme, atheïst, terreurdaad, extremisme, wildplassen, dodental: neutral
MSA terms for neutral Dutch words (`زَوَاجُ الْمِثْلِيِّين` and `رُهَابُ الْمِثْلِيَّة` use the neutral `مِثْلِيّ`, not a slur). None offensive.
No owner row from the writer.

## Notes for later batches (B2)
- Taken here, so a later word needs another text: `وِصَايَة`, `مُسْتَحِقّ`, `نَفَقَة`, `جَنَّدَ`, `مُسَجَّل`, `تَرِكَة`, `سِرِّيّ`, `شَرْط`, `بَارِز`,
  `مَنْظُومَة`, `قَرَار`, `تَنَازُل`, `اِمْتِيَاز`, `تَحَالُف`, `سِلْمِيّ`, `عَالَمِيّ`, `عَرِيضَة`, `أَنْصَار`, `وَفْد`, `اِسْتِيَاء`, `مُتَظَاهِر`,
  `مُرَاقِب`, `إِجْمَاع`, `اِنْتِهَاك`, `تَابُو`, `مُلْحِد`, `سُلْطَوِيّ`, `مُوَاطَنَة`, `مُوَاطِن` (a later burger needs another text),
  `تَمَاسُك`, `دِبْلُومَاسِيّ`, `دِبْلُومَاسِيَّة`, `شَعْبَوِيّ`, `تَطَرُّف`, `نَسَوِيّ`, `نَسَوِيَّة`, `إِدْمَاج`, `مُنَاضِل`, `بَرْلَمَانِيّ`, `شَرْعِيَّة`,
  `حِيَاد`, `اِنْتِخَابِيّ`, `صُمُود`, `تَمَرُّد`, `مِثَالِيَّة`, `تَنَحَّى`, `كِفَاحِيّ`, `يَقَظَة`, `نُخْبَوِيّ`, `وَزِيرَة`, `مُحَافِظ`, `مَحْرُوم`,
  `وَصْمَة`, `عَادِل`, `مَحْسُوبِيَّة`, `هَاجَرَ`, `مُسْتَغِلّ`, `حَظْر`, `إِنْسَانِيّ`, `نَازِح`, `إِشْعَاع`.
- Free and named here (exact, vowel-only and strict key, checked after the write): `قِمَار`, `شَهَادَةُ الزُّور`, `شَغَب` (a later rel or
  rellen), `مُحَرَّم`, `مَدِينَةٌ فَاضِلَة`, `كَرَاهِيَةُ الْأَجَانِب`, `وَزِير` (a later bewindsman or minister), bare `تَوَافُق`, `سَلَام`, `حُكُومَة`,
  `دَوْلَة`, `سُلْطَة` (no twin of `سُلْطَوِيّ`), `اِنْتِخَابَات`, bare `مُعَارِض`, bare `مُهَاجِر`, `مُتَحَرِّر`, `سِيَادَة`.
- Checked and blocked, for every later word: bare `تَجَاوُز` (inhalen `تَجَاوَزَ`), bare `أَصْلَحَ` (herstellen), bare `مُسْتَقِلّ` (zelfstandig),
  bare `إِشْعَار` (mededeling), bare `تَفْوِيض` (machtiging), bare `اِقْتِرَاح` (suggestie), bare `مُخَالَفَة` (overtreding), bare `جُغْرَافِيَا`
  (geografie), bare `تَمْيِيز` (onderscheid), bare `دَعَا` (uitnodigen), bare `أَعْطَى` (geven), bare `يَمِين` (rechts), bare `رُوتِين` (routine).

## Files for the next steps (all in `review/`)
- `ar-b2-3-fit-in.csv` (`id,dutch,pos,category,ar,fit,note`, answer columns blank): the second editor's fit check.
- `ar-b2-3-blind-pivot-in.csv` (`id,dutch,pos,ar,en_back`) and `ar-b2-3-blind-nl-in.csv` (`id,dutch,pos,ar_blind_nl,article_guess`):
  the blind sheets, 157 rows each, answer columns blank. Agent wording: as recorded in `review/ar-b1-2.findings.md`. 116 nouns for the
  article check.
- `ar-b2-3-writer-fit.csv`: the writer's marks; never copied into a scratch folder.

## Checks (writer step)
`npm run typecheck` clean; `npm test`: 564 tests, 563 pass, 0 fail, 1 skipped; `npm run validate`: content and audio valid
(`ar B1: 1164 translated, 0 reviewed (0 by round trip) / 1164 words`, `ar B2: 471 translated, 0 reviewed (0 by round trip) / 1572
words`, 5 `ar` vowel-only warnings, the same 5 as on `main`: bakken/brood, werken/werk, les/studeren, helpen/onderarm,
symptoom/breedte; none new). A pre-write script outside the repository compared every new text with all 2,874 earlier `ar` words and
68 titles and with the other new texts: 0 exact, 0 vowel-only and 0 pairs under the stricter key that also folds hamza forms, `ى`/`ي`
and `ة`/`ه` (re-run after the beding change). Every new text is NFC, without tatweel or bidirectional controls; a second script checked
that every letter carries a mark except long vowels, `ة`, `آ`, a sun-letter lam after the article (also after `بِ`/`لِ`) and the pausal
last letter, and that every non-final word of a phrase ends in its case vowel or is a particle or ends in a long vowel (`فِي`, `عَنِ`,
`مِنَ`, `إِلَى`, `ذُو`, `جُغْرَافِيَا`, `سَعَى`, `أَعْطَى`, `أَجْرَى`, `دَعَا`, `تَوَلَّى`). `validate-blind-pass` on the writer sheet against
`fit-in.csv`: valid (157 rows). DeepL: not read (`DEEPL_API_KEY` not set; advisory only).

## Not done here
No import, no `reviewed` or `review_source` change, no earlier `ar` row or title changed; `manifest.json`, `release/**`, `scripts/**`,
`data/words*.json`, `data/annotations.json` and the other translation files untouched; `ar` stays excluded. Bookkeeping: the batch 9 row
(PR #219) and owner-sheet group G4 (batch 9: 6 rows, total 8) added to `review/ar-b1-b2-summary.md`.

## Agent instructions used and validation of the three outputs (PM)
Same wording and layout as batch 2 (recorded under "Agent instructions used" in `review/ar-b1-2.findings.md`), with the file prefix `ar-b2-3`; scratch folders `/tmp/ar-b2-3/{fit,blind-pivot,blind-nl}/` outside the repository, one input sheet each. The three agents were told to write their output once, complete; every output was validated only after its agent had handed back. `validate-blind-pass`: blind pivot valid (157 rows); blind Dutch valid (157 rows); fit check valid (157 rows) on a copy with the `note` column emptied (`--answers fit`). Fit check: 145 FIT, 12 WEAK (oneigenlijk, clandestien, beding, resolutie, misstand, voorvechter, staatsbezoek, medeburger, brandbrief, zakkenvuller, embargo, humanitair), 0 WRONG; only the 12 WEAK rows have a note. The fit reader did not see any other file, so a note such as "same gloss as another Dutch word" is its own judgement and must be checked against ar.json in the compare step. Outputs copied unchanged into `review/` before any comparison.

# Compare step (batch 10 = ar B2 batch 3, 2026-12-19)

**Inputs** (committed in cc079b0 before any comparison; validated by the PM step, see above): `review/ar-b2-3-blind-pivot-out.csv`
(sonnet), `review/ar-b2-3-blind-nl-out.csv` (sonnet, with `article_guess`; empty for verbs and adjectives), `review/ar-b2-3-fit-out.csv`
(second editor, strongest model, writer marks blanked: 145 FIT, 12 WEAK, 0 WRONG), writer marks `review/ar-b2-3-writer-fit.csv` (134 FIT,
23 WEAK). Compare editor: a new agent that wrote neither the batch nor the fit check.
**Outputs:** result sheet `review/ar-b2-3-result.csv`, `review/ar-b2-3.findings.csv` (one row per word, `verdict` OK / WEAK / WRONG /
UNSURE; `severity` `unsure` for UNSURE, `style` for WEAK, blank for OK), owner sheet `review/ar-b2-3-owner.csv`, spot check
`review/ar-b2-3-spot-check.csv`. `precheck` in the result sheet is the second editor's fit mark. For the fixed row `ar_existing` and the
findings `current` hold the applied text; the old text is named in `reason` (batch 6 form).
**DeepL: not run** (`DEEPL_API_KEY` not set); `deepl` / `deepl_same` are blank, so every finding row goes to the owner.
**Collision check:** every suggested and applied text and every blind Dutch text named in a reason was compared with all `ar` rows and
titles (exact, vowel-only, and the stricter key that also folds hamza forms, `ى`/`ي` and `ة`/`ه`) by a scratch script outside the
repository.

## Counts
- **Pivot pass** (our Arabic back to English, against en and tr): 156 match, 1 close, 0 mismatch. Close: clandestien ("secret", broader
  than en clandestine and tr kaçak). A reading that equals tr counts as match (oproer "rebellion" = ayaklanma, leegloop "population
  decline" = nüfus kaybı, kennisgeving, redevoering, doelwit, informateur). staatsbezoek: the pivot read the old text ("state visit").
- **Blind Dutch pass** (the blind writer's Arabic against ours): 86 match, 70 close, 1 mismatch. Match includes case endings, a missing
  hamzat al-wasl vowel, an indefinite or definite second term (heling, bijeenroepen), a pronoun object (aantreden `مَنْصِبَه`) and vowel
  variants (kinderarbeid `عَمَالَة`). Close: 16 rows where the blind text is held by another row (exact text of mededeling, neutraal,
  omkoping, suggestie, zelfstandig, machtiging, doel, herstellen, mild, juichen, aftreden, brief, integratie, geven, and inside this
  batch voorvechter (for militant); a vowel-only twin of inhalen (misstand `تَجَاوُز`)); 50 synonyms, bare heads or qualified forms of
  ours, loanword/native swaps (taboe, utopie, islamofobie, geopolitiek), and staatsbezoek (the blind text is the applied fix); 4 other readings of a two-sense word (gerechtigd "authorised",
  voorkennis "prior knowledge", oproer and leegloop take en's riot and exodus where ours follows tr, rule 18). Mismatch: oneigenlijk
  (the blind writer took "figurative", `مَجَازِيّ`).
- **Article check** (116 nouns, 116 guesses): 0 disagreements; every guess equals the stored (owner-reviewed) article. Looked up
  separately: stereotype (het; nl.wiktionary `het [o]`, en.wiktionary `n`), taboe (het; nl.wiktionary), lobby (de; en.wiktionary `f`):
  one article each. No noun of the batch is known to have two accepted articles; the other 113 were not looked up one by one (two
  sources agree: the stored owner-reviewed article and the blind guess).
- **Close/close rows:** none (the one pivot close, clandestien, has a blind match).
- **Verdicts (findings sheet):** 147 OK, 8 WEAK (clandestien, misstand, brandbrief, zakkenvuller, embargo, beding, resolutie,
  voorvechter), 0 WRONG, 2 UNSURE (staatsbezoek: applied fix; oneigenlijk: blind mismatch). Result sheet: 155 `OK`, 2 `owner`.
- **Three readers (ADR-019):** `npm run three-readers -- --lang ar --result review/ar-b2-3-result.csv --findings
  review/ar-b2-3.findings.csv --deepl <header-only file id,lang,dutch,mt> --dry-run`: 0 with a reading, 0 eligible, **0 released**, 2 held
  (class: oneigenlijk, staatsbezoek). Released ids: none.

## Fixes applied to `data/translations/ar.json` (1 row, `reviewed` left `false`)
| id | was | now | the two readers |
|---|---|---|---|
| noun-staatsbezoek | زِيَارَةٌ رَسْمِيَّة | زِيَارَةُ دَوْلَة | second editor (WEAK: over-broad, any official visit; suggests زِيَارَةُ دَوْلَة) and the blind Dutch writer (wrote زِيَارَة دَوْلَة); = en state visit, tr devlet ziyareti |

No other `ar` row or title shares its letters under any key (exact, vowel-only, strict); bezoek keeps bare `زِيَارَة` (the head is
qualified, as rule 15 asks); NFC, fully vowelled, first word in its case vowel, pause form at the end; noun, category
`b2-politics-society` unchanged. `npm run validate` after the change: the same 5 vowel-only warnings. Owner row ("accept the fix"): the
pivot read the old text, as consultatie, verzwaren and oogmerk in batch 9.

Considered and **not applied** although two readers agree:
- misstand `تَجَاوُز` (second editor, one of two options, and blind Dutch): a vowel-only twin of verb-inhalen `تَجَاوَزَ` (rule 10; the
  writer had already named it blocked).
- clandestien, brandbrief, zakkenvuller, embargo (writer and second editor agree on the defect): no second reader names the editor's text
  (the blind writer wrote ours for clandestien and embargo, other texts for brandbrief and zakkenvuller). Optional, as deflatie and
  ontvreemden in batch 9.
- oneigenlijk (writer and second editor WEAK): ours follows tr amacı dışı and en improper (misused); the blind writer's "figurative" is the
  other sense. Owner row (blind mismatch), recommended keep.

## The second editor's clash claims, checked against `ar.json`
The fit reader saw no other file; its "same gloss as another Dutch word" notes were checked here (exact text, vowel-only and strict key,
and the Dutch word list `data/words-own.json`):
- beding `شَرْط` "= voorwaarde", resolutie `قَرَار` "= besluit", embargo `حَظْر` "= verbod", medeburger `مُوَاطِن` "= burger": **none of
  voorwaarde, besluit, verbod, burger is in the word list**, and no other `ar` row or title holds these texts under any key. `قَرَار`
  occurs only inside intrekken `سَحَبَ الْقَرَار`, `حَظْر` only as the head of rookverbod, rijverbod and inreisverbod, `مُوَاطِن` only next to
  burgerschap `مُوَاطَنَة` (no twin), `شَرْط` only next to politie `شُرْطَة` and agent `شُرْطِيّ` (no twin). The uniqueness test does not
  block any of them and does not demand a change.
- humanitair `إِنْسَانِيّ` vs menselijk / humaan: menselijk is not in the list; **humaan is a B2 word of a later batch** with no `ar`
  text yet: it must not take `إِنْسَانِيّ` (note below). No current clash; humanitair OK (the editor's own condition).
- So beding and resolutie stay WEAK on their meaning point only (contract clause; UN resolution, both as tr), embargo on the writer's and
  editor's shared "reads ban" point; medeburger and humanitair are OK.

## How the readers were weighed
- Writer vs second editor: both FIT 128, both WEAK 6, writer only 17, second editor only 6.
- Both WEAK (6): oneigenlijk (owner row), clandestien, misstand, brandbrief, zakkenvuller, embargo (WEAK; above).
- Second editor only (6): staatsbezoek fixed; beding, resolutie, voorvechter kept as WEAK (one reader; optional texts in the findings
  sheet, all free); medeburger, humanitair OK (the clash claim does not hold).
- Writer only (17): all OK (illegaliteit, pakkans, rompslomp, aanhangig, loverboy, autonoom, mandaat, doelwit, inclusie, feminisme,
  weerbaarheid, lobbyist, oproer, informateur, patstelling, orthodox, leegloop); the second editor and the pivot read them as meant.
- Confusable notes (check 5): militant `كِفَاحِيّ` and voorvechter `مُنَاضِل` (the blind writer wrote `مُنَاضِل` for militant: the writer's two
  roots hold); staatsbezoek `زِيَارَةُ دَوْلَة` and bezoek `زِيَارَة`; loverboy (blind `مُسْتَغِلّ عَاطِفِيّ`) and zakkenvuller `مُسْتَغِلّ`. None is a
  twin under any key; recorded only.
- Sensitive words: the eleven neutral words the writer named (loverboy .. dodental); none offensive, no owner row.

## Owner rows (`review/ar-b2-3-owner.csv`, 2 lines; tier in the question)
- **Tier 1, must read:** none.
- **Tier 2, accept unless he objects (2):** staatsbezoek (accept the fix), oneigenlijk (keep "outside its purpose").
- **Tier 3, skip:** not listed: the 8 WEAK rows (optional suggestions in the findings sheet) and the rule rows of the writer step.
- No priority guide here: it is written once per owner-sheet group (G4 = batches 8 to 10) by the business analyst.

## Spot check (ADR-019) and native read
- **Draw:** `npm run spot-check -- draw --lang ar --seed 20261219 --result review/ar-b2-3-result.csv`: pool 155 (`OK` rows), 0 released,
  the tally does not force 50. Seed form copied from batch 9 (the date; batches 8 to 10 run on 2026-12-19, so one seed).
- **Sheet** `review/ar-b2-3-spot-check.csv`: 20 initial and 30 extension rows with en, our Arabic, the pivot reading and the blind Dutch
  Arabic; DeepL not read. Initial 20: medeburger, meineed, aanhangig, illegaliteit, betoger, petitie, terreurdaad, aanhang, migreren,
  waakzaamheid, bijeenroepen, onvrede, wildplassen, inburgering, electoraal, aantreden, alliantie, mondiaal, embargo, bewindsvrouw.
- **Rule:** 0 errors pass; 1 error adds the 30; 2 or more in the 20 fail. The read needs someone who reads Arabic; none is named.

## Notes for later batches (B2)
- Taken here by the fix: `زِيَارَةُ دَوْلَة`.
- **humaan** (later B2) must not take `إِنْسَانِيّ` (humanitair holds it).
- Not in the word list at all (checked): voorwaarde, besluit, verbod, burger, menselijk; a later note "held by X" for these is void.
- Free and named here (exact, vowel-only and strict key): `سِرِّيٌّ غَيْرُ مَشْرُوع`, `رِسَالَةُ تَحْذِيرٍ عَاجِلَة`, `رِسَالَةٌ عَاجِلَة`, `حَظْرٌ تِجَارِيّ`,
  `شَرْطٌ تَعَاقُدِيّ`, `قَرَارٌ أُمَمِيّ`, `مُمَارَسَةٌ سَيِّئَة`, `نَصِيرٌ لِقَضِيَّة`, `مُدَافِعٌ عَنْ قَضِيَّة`, `مُنَاصِر`, `غَيْرُ سَلِيم`, `غَيْرُ مَشْرُوع`,
  `مَجَازِيّ`, `شَغَب`, `نُزُوح`, `مَنَاعَة`, `سُخْط`, `تَحْلِيف`, `مُخَوَّل`, `تَقْلِيد`, `شُمُول`, `جُمُود`, `قُوَّةٌ عُظْمَى`, bare `إِصْدَار`, `إِنْذَار`, `حُكْم`,
  `نِظَام`, `خَاطَبَ`, `تَحَوُّل`.
- Taken (checked here): `هَتَفَ` (juichen), `اِسْتَقَالَ` (aftreden), `مُحَايِد` (neutraal), `مُعْتَدِل` (mild), `خِطَاب` (brief); bare `تَجَاوُز` is
  blocked (inhalen `تَجَاوَزَ`).

## Not done here
No import (`import-roundtrip` / `import-review`), no `reviewed` or `review_source` change; `ar.json` changed in one text only (above);
`manifest.json`, `release/**`, `scripts/**`, `data/words*.json`, `data/annotations.json` and the other translation files untouched; `ar`
stays excluded.

## How long the owner needs
2 lines (0 to read, 2 to accept): about 2 minutes. The 20-word native read: about 20 minutes, 30 more only after one error; it needs
someone who reads Arabic.
