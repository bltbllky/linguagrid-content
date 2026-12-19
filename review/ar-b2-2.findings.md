# ar B2 batch 2 (run plan batch 9, 2026-12-19): writer step

**Words:** 157 B2 words, positions 158 to 314 of the B2 words in file order of `data/words-own.json`: `noun-geldnood` ..
`noun-afschrift`. Slice row `9,B2,157,noun-geldnood,noun-afschrift` of `review/ar-b1-b2-batches.csv`. 0 of the 157 were already in
`ar.json`; all 157 are `cefr` B2.
**Sheet names:** made with `npm run ar-slice -- --level b2 --batch 2` (the tool counts B2 batches within the level; `--batch 9` would
slice run plan batch 16), after the texts were written, so every file is `review/ar-b2-2-*`. First and last ids checked against the
slice row: `noun-geldnood`, `noun-afschrift`.
**Mix:** 93 nouns, 43 verbs, 21 adjectives. **Categories:** 115 `b2-law-administration`, 42 `b2-money-economy`. All Dutch lemmas are at
most 12 letters (inreisverbod, winstoogmerk, schadeclaim are the longest).
**State:** 157 rows appended after `noun-zorgpremie`, all `reviewed: false`, no `review_source`. No earlier row and no category title
changed (the 16 B2 titles were written in batch 8). No fit check, blind pass, compare step or DeepL yet.

## Writing rule
Rules 1 to 12 of `review/ar-a2-summary.md`, the A2 writing rule of `review/ar-a2-1.findings.md`, and rules 13 to 18 as settled on
2026-12-19 (`review/ar-b1-b2-rules.md`). Settled owner answers that touch this slice: the debt rule (no bare `دَيْن`; godsdienst is
`دِين`) gives schuldenaar `مَدِين` ("debtor", another word, not a twin of stad `مَدِينَة` under any key). None of the open sense questions
(aarde, attractie, broodje) and none of the pending G2 or G3 rows (nuchter/realistisch, uitvallen, glad, omkeren) is in the slice or used
by a text here. No text uses `دَيْن`, `أَمْن`, `أَنْشَأَ`, `عِبَارَة`, plain `أَلْغَى`, `عَلِقَ`, plain `فَصَلَ`, plain `قَيِّم`, `مُنَظَّم`, plain
`تَوَقُّف`, `مُدَرَّب`, `مَنْفَذ`, `مِضْرَب`, `تَعَطَّلَ` or `وَاقِعِيّ`.

Notes from earlier batches applied: bovengrens `حَدٌّ أَعْلَى` (batch 8 plan, next to ondergrens `حَدٌّ أَدْنَى`); nalatigheid `إِهْمَال`
(batch 6 note: free, slordig `مُهْمِل` is another skeleton).

## New rules
None. Choices that lean on an existing precedent:
- **Definite object instead of a pause-form tanwin object** (batch 7 and 8 practice): opdrijven `رَفَعَ الْأَسْعَار`, renderen
  `دَرَّ الْأَرْبَاح`, afromen `اِقْتَطَعَ الْأَرْبَاح`, zakendoen `مَارَسَ التِّجَارَة`, intrekken `سَحَبَ الْقَرَار`, verwerpen `رَفَضَ الِاقْتِرَاح`,
  witwassen `غَسَلَ الْأَمْوَال`, opvragen `طَلَبَ الْبَيَانَات`, inwilligen `لَبَّى الطَّلَب`, seponeren `أَسْقَطَ الدَّعْوَى`, verzwaren
  `شَدَّدَ الْعُقُوبَة`, verruimen `خَفَّفَ الْقُيُود`. Two indefinite objects end in `ة`, where the pause form shows no missing tanwin (rule 5,
  as uitkeren): uitloven `رَصَدَ مُكَافَأَة`, omkopen `دَفَعَ رِشْوَة`. Pronoun suffix keeps its vowel (rule 8): rondkomen
  `دَبَّرَ مَعِيشَتَهُ`, bestelen `سَرَقَ مَالَهُ`.
- **Adjective written as an adjective, not a verb phrase:** besteedbaar `قَابِلٌ لِلْإِنْفَاق`, voorradig `مُتَوَفِّرٌ فِي الْمَخْزَن`, schatrijk
  `فَاحِشُ الثَّرَاء`, ongegrond `عَارٍ عَنِ الصِّحَّة`, meerderjarig `بَالِغٌ سِنَّ الرُّشْد`, geoorloofd `مَسْمُوحٌ بِهِ`; one-word adjectives elsewhere.
- **Mirror pairs** (batch 7 and 8 practice): geoorloofd `مَسْمُوحٌ بِهِ` / ongeoorloofd `غَيْرُ مَسْمُوحٍ بِهِ`; B1 legaal `قَانُونِيّ` / onwettig
  `غَيْرُ قَانُونِيّ`.
- **Verb with its governed preposition and nothing after it** (rule 8): gedogen `تَغَاضَى عَنْ`, herroepen `تَرَاجَعَ عَنْ`.
- **Set phrase with a definite second term (rule 3):** verkoopprijs `سِعْرُ الْبَيْع`, winstoogmerk `دَافِعُ الرِّبْح`, klandizie
  `قَاعِدَةُ الزَّبَائِن`, gerechtshof `مَحْكَمَةُ الِاسْتِئْنَاف`, wapenbezit `حِيَازَةُ الْأَسْلِحَة`, deurwaarder `مَأْمُورُ التَّنْفِيذ`, bewijslast
  `عِبْءُ الْإِثْبَات`, rookverbod `حَظْرُ التَّدْخِين`, rijverbod `حَظْرُ الْقِيَادَة`, bedenktijd `مُهْلَةُ التَّفْكِير`, uitlevering
  `تَسْلِيمُ الْمُجْرِمِين`, meldkamer `غُرْفَةُ الْعَمَلِيَّات`, advocatuur `مِهْنَةُ الْمُحَامَاة`. No text starts with `ال` (rule 13 not used).
- **Penalty and ban families worded alike** (check 4, consistency): taakstraf `عُقُوبَةُ خِدْمَةِ الْمُجْتَمَع` follows celstraf
  `عُقُوبَةُ السِّجْن`; rookverbod, rijverbod and inreisverbod `حَظْرُ دُخُولِ الْبِلَاد` share `حَظْر`.

## Rows on rules 13 to 18 and rule 10 (25 distinct rows)
- Rule 13 (definite start): none. Rule 17 (titles): none in this batch.
- Rule 14 (the verb takes a complement), 1 row: verzegelen `خَتَمَ بِالشَّمْعِ الْأَحْمَر` (plain `خَتَمَ` is a vowel-only twin of stempel
  `خَتْم`).
- Rule 15 (an older row holds the plain gloss), 13 rows: bijproduct (product `مُنْتَج`), stagnatie `جُمُودٌ اِقْتِصَادِيّ` (recessie `رُكُود`),
  wereldmarkt (markt `سُوق`), spotgoedkoop (goedkoop `رَخِيص`), verwerpen (weigeren `رَفَضَ`), witwassen (wassen `غَسَلَ`), opvragen
  (bestellen `طَلَبَ`), raadsman `مُحَامِي الدِّفَاع` (advocaat `مُحَامٍ`), bestelen (stelen `سَرَقَ`, beroven `سَلَبَ`), calamiteit
  `حَادِثٌ جَسِيم` (ongeluk `حَادِث`), officieus `غَيْرُ مُعْتَمَدٍ رَسْمِيًّا` (informeel `غَيْرُ رَسْمِيّ`), beambte `مَسْؤُولٌ رَسْمِيّ` (manager
  `مَسْؤُول`), afschrift `نُسْخَةٌ رَسْمِيَّة` (kopie `نُسْخَة`).
- Rule 16 (final adverb keeps tanwin), 6 rows: spotgoedkoop `رَخِيصٌ جِدًّا`, schorsen `أَوْقَفَ مُؤَقَّتًا`, fouilleren `فَتَّشَ جَسَدِيًّا`,
  sommeren `أَنْذَرَ رَسْمِيًّا`, officieus, ontvankelijk `مَقْبُولٌ شَكْلًا`.
- Rule 18 (sense follows tr where en is wider or narrower), 6 rows: bekostiging `تَغْطِيَةُ التَّكَالِيف` (tr masrafların karşılanması; en
  funding, and financiering holds `تَمْوِيل`), incasso `خَصْمٌ تِلْقَائِيّ` (tr otomatik tahsilat), vrijgeven `أَتَاحَ لِلِاسْتِخْدَام` (tr
  kullanıma açmak), ambtelijk `بِيرُوقْرَاطِيّ` (tr bürokratik), herroepen `تَرَاجَعَ عَنْ` (tr (sözünü) geri almak), vrijwaren
  `أَعْفَى مِنَ الْمَسْؤُولِيَّة` (tr muaf tutmak).
- Rule 10 only, 1 row: aangever `مُقَدِّمُ الْبَلَاغ` (plain `مُبَلِّغ` is a vowel-only twin of bedrag `مَبْلَغ`).
- Synonym choices where an older row holds the first gloss (noted in the writer sheet, not counted as rule rows): schappelijk `مُنْصِف`
  (redelijk `مَعْقُول`), bedrieger `نَصَّاب` (oplichter `مُحْتَال`), inspecteren `فَتَّشَ` (checken `تَفَقَّدَ`), aantekenen
  `قَيَّدَ فِي السِّجِلّ` (inschrijven `سَجَّلَ اِسْمَهُ`, opschrijven `دَوَّنَ`), meerderjarig (volwassene `بَالِغ`), oogmerk `قَصْدٌ جِنَائِيّ`
  (voornemen `نِيَّة`), afdracht `سَدَادُ الْمُسْتَحَقَّات` (next to afdragen `وَرَّدَ الْمُسْتَحَقَّات`, whose `وَرَّدَ` reads "supply").

## Writer marks (`review/ar-b2-2-writer-fit.csv`: 138 FIT, 19 WEAK)
Same columns as the fit sheet (`id,dutch,pos,category,ar,fit,note`); a reason on each WEAK row and a note on every FIT row. The fit check
gets `review/ar-b2-2-fit-in.csv` with `fit` and `note` blank and must not see the writer sheet. WEAK by part of speech: 8 nouns, 8 verbs,
3 adjectives.
WEAK patterns:
- **(a) No short MSA term, a phrase or a loose rendering (8):** rondkomen `دَبَّرَ مَعِيشَتَهُ`, huismerk `عَلَامَةُ الْمَتْجَر`, koopavond
  `مَسَاءُ التَّسَوُّق`, aansmeren `بَاعَ بِالْخِدَاع`, afromen `اِقْتَطَعَ الْأَرْبَاح`, plofkraak `تَفْجِيرُ صَرَّافٍ آلِيّ`, medeweten
  `عِلْمٌ بِالْأَمْر`, verweer `دِفَاعٌ أَمَامَ الْقَضَاء`.
- **(b) Word or qualifier chosen only to stay apart from an older row (3):** officieus `غَيْرُ مُعْتَمَدٍ رَسْمِيًّا`, bedrieger `نَصَّاب`,
  aangever `مُقَدِّمُ الْبَلَاغ`.
- **(c) Second reading or a shade off (8):** procentueel `مِئَوِيّ` (also "centennial"), afschrijven `شَطَبَ مِنَ الْحِسَابَات` (en write off,
  not tr amortize), deflatie `اِنْكِمَاش` (also "contraction"), ontvreemden `اِخْتَلَسَ` (leans "embezzle"), seponeren `أَسْقَطَ الدَّعْوَى`
  (in Arab procedure usually the plaintiff's act), ambtelijk `بِيرُوقْرَاطِيّ` (can sound pejorative), herroepen `تَرَاجَعَ عَنْ` (tr
  "retract", narrower than en revoke), vrijwaren `أَعْفَى مِنَ الْمَسْؤُولِيَّة` (tr "exempt", narrower than en safeguard).
WEAK rate 12.1 per 100, below batch 8 (17.2) and inside the B1 range (9.5 to 14.2): the law words mostly have fixed MSA legal terms
(`حَبْسٌ اِحْتِيَاطِيّ`, `اِتِّجَارٌ بِالْبَشَر`, `عِبْءُ الْإِثْبَات`, `سَقَطَ بِالتَّقَادُم`); the weak rows are Dutch-specific concepts (koopavond,
plofkraak, huismerk) and informal verbs (aansmeren, afromen, rondkomen).

## Rows the writer is least sure of (UNVERIFIED: no Arabic reader checked any row)
The 19 WEAK rows, most of all seponeren, ontvreemden, afschrijven, medeweten, officieus and aansmeren. Among the FIT rows: krapte `شُحّ`
(same root as schaars `شَحِيح`), schappelijk `مُنْصِف` (fair-minded rather than "fairly priced"), afslanken `تَقَلَّصَ` (next to inkrimpen
`قَلَّصَ`, same root, other skeleton), betreden `وَطِئَ` (formal), heterdaad `حَالَةُ تَلَبُّس` (a noun for an en phrase), legitiem `شَرْعِيّ`
(also the religious-law adjective), precedent `سَابِقَةٌ قَضَائِيَّة`, arbitrage `تَحْكِيم` (also refereeing), surveillance `دَوْرِيَّة` (also
"periodical"), dekmantel `وَاجِهَةٌ وَهْمِيَّة` ("sham front"), geldigheid `صَلَاحِيَة` (also "authority, shelf life").

## Confusables inside the batch (check 5; none is a twin under any key)
- fouilleren `فَتَّشَ جَسَدِيًّا` and inspecteren `فَتَّشَ` share the head (as aansturing and coaching in batch 8).
- omkopen `دَفَعَ رِشْوَة` and omkoping `رِشْوَة`: verb and noun of one sense, different texts.
- storting `إِيدَاع` (money) and deponeren `أَوْدَعَ` (law): both "deposit", noun and verb, other categories.
- klager `مُشْتَكٍ`, aangever `مُقَدِّمُ الْبَلَاغ`, eiser `مُدَّعٍ` (B1 aanklager `مُدَّعٍ عَامّ`), aanvrager `صَاحِبُ الطَّلَب`: four
  complainant-type persons kept apart.
- intrekken `سَحَبَ الْقَرَار` and herroepen `تَرَاجَعَ عَنْ`: both "withdraw"; one a decision (tr karar), one one's word (tr sözünü).
- verzwaren `شَدَّدَ الْعُقُوبَة` and aanscherping `تَشْدِيد`: one root, verb with object and bare noun.
- bestraffing `مُعَاقَبَة`, strafmaat `مِقْدَارُ الْعُقُوبَة`, taakstraf `عُقُوبَةُ خِدْمَةِ الْمُجْتَمَع`.

## Sensitive words (check 6)
ontvoeren, ontvoerder, mensenhandel, drugsdealer, plofkraak, afpersen, omkopen, witwassen, stalken, laster: neutral legal glosses of
neutral legal words; none offensive. No owner row.

## Notes for later batches (B2)
- Taken here, so a later word needs another text: `شُحّ`, `مَدِين`, `إِيدَاع`, `أَوْدَعَ`, `مُصَدِّر`, `مُنْصِف`, `رَثّ`, `اِزْدَهَرَ`, `مُضَارِبِيّ`,
  `مُعْدِم`, `إِفْقَار`, `تَقَلَّصَ`, `اِنْكِمَاش`, `اِخْتَطَفَ`, `خَاطِف`, `وَطِئَ`, `تَقَاضَى`, `وَسَاطَة`, `تَوَسَّطَ`, `صَادَرَ`, `اِحْتِيَالِيّ`,
  `إِجْرَامِيّ`, `فَتَّشَ`, `إِهْمَال`, `مُشْتَكٍ`, `مُدَّعٍ`, `تَضْلِيل`, `اِخْتَلَسَ`, `رِشْوَة`, `شَرْعِيّ`, `مُتَوَاطِئ`, `تَزْوِير`, `تَلَاعَبَ`,
  `اِحْتِجَاز`, `مُهَرِّب`, `بِيرُوقْرَاطِيّ`, `نَصَّاب`, `تَحْرِيض`, `اِفْتِرَاء`, `تَشْدِيد`, `تَظَلُّم`, `مُعَاقَبَة`, `كَفَالَة`, `اِسْتِفْسَار`,
  `تَسْوِيَة`, `اِبْتَزَّ`, `تَحْكِيم`, `تَفْوِيض`, `دَوْرِيَّة`, `صَلَاحِيَة`, `حَدٌّ أَعْلَى`.
- Checked and blocked, for every later word: bare `مَصْدَر` ("source"; vowel-only twin of exporteur `مُصَدِّر`), bare `مُبَلِّغ` (bedrag
  `مَبْلَغ`), plain `خَتَمَ` (stempel `خَتْم`), bare `مُحْتَال` (oplichter), bare `غَيْرُ رَسْمِيّ` (informeel), bare `مَشْرُوع` (project, so a
  "legitimate" word cannot take it), bare `تَفَقَّدَ` (checken), bare `اِسْتَهْلَكَ` (verbruiken), bare `قَلَّصَ` (inkrimpen).
- Left free on purpose and checked (exact, vowel-only, strict key): bare `دِفَاع` (a later verdediging or defensie), bare `مُتَوَفِّر` (a
  later beschikbaar), bare `اِسْتِشَارَة`, bare `قَصْد`, `كَارِثَة` (a later ramp), `جَائِز`, `مُبَاح`, `قَذْف`, `تَمْوِيه`.

## Files for the next steps (all in `review/`)
- `ar-b2-2-fit-in.csv` (`id,dutch,pos,category,ar,fit,note`, answer columns blank): the second editor's fit check.
- `ar-b2-2-blind-pivot-in.csv` (`id,dutch,pos,ar,en_back`) and `ar-b2-2-blind-nl-in.csv` (`id,dutch,pos,ar_blind_nl,article_guess`):
  the blind sheets, 157 rows each, answer columns blank. Agent wording: as recorded in `review/ar-b1-2.findings.md`. 93 nouns for the
  article check.
- `ar-b2-2-writer-fit.csv`: the writer's marks; never copied into a scratch folder.

## Checks (writer step)
`npm run typecheck` clean; `npm test`: 564 tests, 563 pass, 0 fail, 1 skipped; `npm run validate`: content and audio valid
(`ar B1: 1164 translated, 0 reviewed (0 by round trip) / 1164 words`, `ar B2: 314 translated, 0 reviewed (0 by round trip) / 1572
words`, 5 `ar` vowel-only warnings, the same 5 as on `main`: bakken/brood, werken/werk, les/studeren, helpen/onderarm,
symptoom/breedte; none new). A pre-write script outside the repository compared every new text with all 2,717 `ar` words and 68 titles
and with the other new texts: 0 exact, 0 vowel-only and 0 pairs under the stricter key that also folds hamza forms, `ى`/`ي` and
`ة`/`ه`. Every new text is NFC, without tatweel or bidirectional controls; a second script checked that every letter carries a mark
except long vowels, `ة`, a sun-letter lam after the article and the pausal last letter, and that every non-final word of a phrase ends in
its case vowel (the only exceptions are `فِي`, `عَنْ`-type particles and the long `ي`/`ى` of `مُحَامِي`, `تَغَاضَى`, `لَبَّى`, `أَعْفَى`).
`validate-blind-pass` on the writer sheet against `fit-in.csv`: valid (157 rows). DeepL: not read (`DEEPL_API_KEY` not set; advisory
only).

## Not done here
No import, no `reviewed` or `review_source` change, no earlier `ar` row or title changed; `manifest.json`, `release/**`, `scripts/**`,
`data/words*.json` and the other translation files untouched; `ar` stays excluded. Bookkeeping: the batch 8 row (PR #218) and owner-sheet
group G4 (batch 8: 2 rows) added to `review/ar-b1-b2-summary.md`.

## Agent instructions used and validation of the three outputs (PM)
Same wording and layout as batch 2 (recorded under "Agent instructions used" in `review/ar-b1-2.findings.md`), with the file prefix `ar-b2-2`; scratch folders `/tmp/ar-b2-2/{fit,blind-pivot,blind-nl}/` outside the repository, one input sheet each. `validate-blind-pass`: blind pivot valid (157 rows); blind Dutch valid (157 rows); fit check valid (157 rows) on a copy with the `note` column emptied (`--answers fit`). The fit file was validated only after the fit agent had handed back: an early read of the file while the agent was still writing showed 23 rows and was not used. Fit check: 141 FIT, 16 WEAK (afschrijven, afslanken, deflatie, intrekken, vrijgeven, consultatie, ontvreemden, valsheid, inspecteren, verzwaren, ambtelijk, oogmerk, ontduiken, vrijwaren, verruimen, surveillance), 0 WRONG; only the 16 WEAK rows have a note. The blind pivot agent added short parenthetical clarifications to some en_back values; they are kept unchanged. Outputs copied unchanged into `review/` before any comparison.

# Compare step (batch 9 = ar B2 batch 2, 2026-12-19)

**Inputs** (committed in 8c71db0 before any comparison; validated by the PM step, see above): `review/ar-b2-2-blind-pivot-out.csv`
(sonnet; some `en_back` values carry a short parenthetical clarification, read as part of the reading), `review/ar-b2-2-blind-nl-out.csv`
(sonnet, with `article_guess`; empty for verbs and adjectives), `review/ar-b2-2-fit-out.csv` (second editor, strongest model, writer marks
blanked: 141 FIT, 16 WEAK, 0 WRONG), writer marks `review/ar-b2-2-writer-fit.csv` (138 FIT, 19 WEAK). Compare editor: a new agent that
wrote neither the batch nor the fit check.
**Outputs:** result sheet `review/ar-b2-2-result.csv`, `review/ar-b2-2.findings.csv` (one row per word, `verdict` OK / WEAK / WRONG /
UNSURE; `severity` `unsure` for UNSURE, `style` for WEAK, blank for OK), owner sheet `review/ar-b2-2-owner.csv`, spot check
`review/ar-b2-2-spot-check.csv`. `precheck` in the result sheet is the second editor's fit mark. For the three fixed rows `ar_existing`
and the findings `current` hold the applied text; the old text is named in `reason` (batch 6 form).
**DeepL: not run** (`DEEPL_API_KEY` not set); `deepl` / `deepl_same` are blank, so every finding row goes to the owner.
**Collision check:** every suggested and applied text was compared with all `ar` rows and titles (exact, vowel-only, and the stricter
key that also folds hamza forms, `ى`/`ي` and `ة`/`ه`) by a scratch script outside the repository; the blind Dutch texts were checked the
same way (named in `reason`).

## Counts
- **Pivot pass** (our Arabic back to English, against en and tr): 154 match, 3 close, 0 mismatch. Close: ontvreemden ("to embezzle"),
  oogmerk ("criminal intent", old text; fixed), afpersen ("to blackmail", near extort; `اِبْتَزَّ` covers both, kept OK). A reading that
  equals tr counts as match (bekostiging, vrijgeven, ambtelijk, afslanken, calamiteit, convenant, bedenktijd, renderen).
- **Blind Dutch pass** (the blind writer's Arabic against ours): 78 match, 78 close, 1 mismatch. Match includes case endings, a missing
  `بِهِ` (geoorloofd, ongeoorloofd), an indefinite second term, a singular object (wapenbezit), vowel or spelling variants (straatarm
  `مُعْدَم`, geldigheid `صَلَاحِيَّة`). Close: 20 rows where the blind text is held by another row (exact text of recessie, redelijk, tillen,
  financiering, inkrimpen, trekken, weigeren, hangen, bestellen, inspecteren (for fouilleren), advocaat, stelen, oplichter, annuleren,
  opsporen, klacht, medewerker, kopie; vowel-only twins of inkomen (betreden `دَخَلَ`) and bedrag (aangever `مُبَلِّغ`)), the rest bare heads of
  our qualified text or synonyms, plus two other readings of a two-sense word (afschrijven: tr's "depreciate"; incasso: "debt collection").
  Mismatch: vrijwaren (the blind writer took "to protect", `حَمَى`, a vowel-only twin of koorts `حُمَّى`).
- **Article check** (93 nouns, 93 guesses): 1 disagreement, incasso: stored `het` (owner-reviewed), guess `de`. Woordenlijst (Groene
  Boekje) gives incasso "m/o", **two accepted articles** (nl.wiktionary `het`, en.wiktionary `m`). No data change; owner row, recommended
  keep `het`. The other 92 stored articles agree with the guess and with the Woordenlijst gender (one look-up per word); no other noun of the
  batch has two articles there.
- **Close/close rows** (1): oogmerk, fixed (below).
- **Verdicts (findings sheet):** 140 OK, 11 WEAK (deflatie, ontvreemden, ambtelijk, afslanken, intrekken, vrijgeven, valsheid,
  inspecteren, ontduiken, verruimen, surveillance), 0 WRONG, 6 UNSURE (consultatie, verzwaren, oogmerk: applied fixes; afschrijven,
  incasso, vrijwaren). Result sheet: 151 `OK`, 6 `owner`.
- **Three readers (ADR-019):** `npm run three-readers -- --lang ar --result review/ar-b2-2-result.csv --findings
  review/ar-b2-2.findings.csv --deepl <header-only file id,lang,dutch,mt> --dry-run`: 0 with a reading, 0 eligible, **0 released**, 6 held
  (class: afschrijven, consultatie, verzwaren, oogmerk, vrijwaren; not-text: incasso). Released ids: none.

## Fixes applied to `data/translations/ar.json` (3 rows, `reviewed` left `false`)
| id | was | now | the two readers |
|---|---|---|---|
| noun-consultatie | اِسْتِشَارَةٌ عَامَّة | اِسْتِشَارَة | second editor (WEAK: over-narrow, "public" only; suggests اِسْتِشَارَة) and the blind Dutch writer (wrote اسْتِشَارَة); en "consultation (public)" is narrower than tr istişare, so rule 18 points to the bare word |
| verb-verzwaren | شَدَّدَ الْعُقُوبَة | شَدَّدَ | second editor (WEAK: over-narrow, verzwaren also covers rules or demands; suggests شَدَّدَ) and the blind Dutch writer (wrote شَدَّدَ); en "(a sentence)" is narrower than tr ağırlaştırmak (rule 18); masculine past (rule 8) |
| noun-oogmerk | قَصْدٌ جِنَائِيّ | قَصْد | second editor (WEAK: over-narrow, oogmerk is aim or intent in general; suggests قَصْد) and the blind Dutch writer (wrote قَصْد); pivot read the old text "criminal intent" (close to en intent (aim), tr kasıt) |

All three: no other `ar` row or title shares their letters under any key (exact, vowel-only, strict); NFC, fully vowelled, pause form;
part of speech and category unchanged; the writer had left bare `اِسْتِشَارَة` and `قَصْد` free. Neighbours kept apart: raadgever
`مُسْتَشَار`, advies `نَصِيحَة`; aanscherping `تَشْدِيد` (its noun, as omkopen/omkoping); voornemen `نِيَّة`, doel `هَدَف`, winstoogmerk
`دَافِعُ الرِّبْح`. `npm run validate` after the change: the same 5 vowel-only warnings. All three stay owner rows ("accept the fix"): the
pivot read the old text, as hygiëne and neerslag in batches 2 and 6.

Considered and **not applied** although two readers agree:
- intrekken `سَحَبَ` (second editor, blind Dutch): exact text of verb-trekken (rule 15).
- vrijgeven `أَفْرَجَ عَنْ` (second editor, blind Dutch; free): ours follows tr kullanıma açmak where en "release" is wider (rule 18).
- verruimen `وَسَّعَ` (second editor, blind Dutch; free): en "to broaden (relax rules)" and tr "esnetmek (kural)" both name relaxing
  rules, which ours says; rule 18 follows tr.
- surveillance `مُرَاقَبَة` (second editor, blind Dutch; free): en "patrol (police)" and tr devriye both give patrol; the fix would leave
  the en/tr sense (rule 11, as diner in batch 6).
- ontduiken (second editor `تَهَرَّبَ مِنْ`, blind Dutch `تَهَرَّبَ`: one head, two texts): en "to evade (tax)" and tr "(vergiden) kaçmak"
  both name tax (rule 11). Optional `تَهَرَّبَ مِنْ` (free) in the findings sheet.
- vrijwaren (second editor `صَانَ` / `حَمَى مِنْ`, blind Dutch `حَمَى`): bare `حَمَى` is a vowel-only twin of koorts `حُمَّى` (rule 10),
  `حَمَى مِنْ` sits next to beschermen `حَمَى مِنَ الْأَذَى`, and ours follows tr muaf tutmak (rule 18). Owner row (blind mismatch).
- deflatie, ontvreemden (writer and second editor agree on the defect): only the second editor names a free text (`اِنْكِمَاشٌ نَقْدِيّ`,
  `اِسْتَوْلَى عَلَى`); the blind writer wrote ours (ontvreemden) or the flagged reading itself (deflatie). Optional, as imago in batch 8.

## How the readers were weighed
- Writer vs second editor: both FIT 127, both WEAK 5, writer only 14, second editor only 11.
- Both WEAK (5): deflatie, ontvreemden, ambtelijk kept as WEAK (above; ambtelijk = tr bürokratik, rule 18; the editor's
  `إِدَارِيٌّ حُكُومِيّ` is one reader's); afschrijven and vrijwaren are owner rows.
- **afschrijven** (owner row): ours follows en "to write off"; tr amortize etmek is depreciation, whose verb `اِسْتَهْلَكَ` is the exact text of
  verbruiken; the blind writer's `أَهْلَكَ` also reads "to destroy"; the editor's "to debit an account" is in neither en nor tr. A rule 18
  question with no free common text; recommended keep.
- Second editor only (11): consultatie, verzwaren, oogmerk fixed; afslanken, intrekken, vrijgeven, valsheid, inspecteren, ontduiken,
  verruimen, surveillance kept as WEAK (one reader, a settled rule, or ours follows en and tr; inspecteren: the editor's `تَفَقَّدَ` and
  `عَايَنَ` are the exact texts of checken and bezichtigen).
- Writer only (14): all OK (procentueel, rondkomen, huismerk, koopavond, aansmeren, afromen, plofkraak, medeweten, verweer, officieus,
  bedrieger, aangever, seponeren, herroepen); the second editor and the pivot read them as meant.
- Confusable notes (check 5): fouilleren `فَتَّشَ جَسَدِيًّا` and inspecteren `فَتَّشَ` (the blind writer wrote `فَتَّشَ` for fouilleren);
  verzwaren `شَدَّدَ` and aanscherping `تَشْدِيد` (verb and noun of one sense, as omkopen/omkoping); aanvrager `صَاحِبُ الطَّلَب` and the blind
  `مُقَدِّمُ الطَّلَب` next to aangever `مُقَدِّمُ الْبَلَاغ`; consultatie `اِسْتِشَارَة` and raadgever `مُسْتَشَار`. None is a twin under any key;
  recorded only.
- Sensitive words: the ten neutral legal words the writer named (ontvoeren .. laster); none offensive, no owner row.

## Owner rows (`review/ar-b2-2-owner.csv`, 6 lines; tier in the question)
- **Tier 1, must read:** none.
- **Tier 2, accept unless he objects (6):** consultatie, verzwaren, oogmerk (accept the fix); afschrijven (keep "write off"), incasso
  (keep `het`), vrijwaren (keep "exempt from liability").
- **Tier 3, skip:** not listed: the 11 WEAK rows (optional suggestions in the findings sheet) and the rule rows of the writer step.
- No priority guide here: it is written once per owner-sheet group (G4 = batches 8 to 10) by the business analyst.

## Spot check (ADR-019) and native read
- **Draw:** `npm run spot-check -- draw --lang ar --seed 20261219 --result review/ar-b2-2-result.csv`: pool 151 (`OK` rows),
  0 released, the tally does not force 50. Seed form copied from batch 8 (the date; both batches run on 2026-12-19, so one seed).
- **Sheet** `review/ar-b2-2-spot-check.csv`: 20 initial and 30 extension rows with en, our Arabic, the pivot reading and the blind
  Dutch Arabic; DeepL not read. Initial 20: inreisverbod, misdadig, floreren, wereldmarkt, verruimen, wapenbezit, precedent,
  procederen, ontvankelijk, bekostiging, ambtelijk, renderen, fouilleren, deponeren, beklag, opvragen, betreden, procentueel, afpersen,
  ingezetene.
- **Rule:** 0 errors pass; 1 error adds the 30; 2 or more in the 20 fail. The read needs someone who reads Arabic; none is named.

## Notes for later batches (B2)
- Taken here by the fixes: `اِسْتِشَارَة`, `شَدَّدَ`, `قَصْد` (a later advies-, verscherpen- or bedoeling-type word needs another text).
- Free and named here (exact, vowel-only and strict key): `اِنْكِمَاشٌ نَقْدِيّ`, `اِسْتَوْلَى عَلَى`, `إِدَارِيٌّ حُكُومِيّ`, `قَلَّصَ الْحَجْم`,
  `تَهَرَّبَ مِنْ`, bare `تَهَرَّبَ`, `وَسَّعَ` (a later uitbreiden), `أَفْرَجَ عَنْ` (a later vrijlaten), `مُرَاقَبَة` (a later toezicht or bewaking),
  `خَصَمَ مِنَ الْحِسَاب`, `زَيْف`, `صَانَ`, `غَايَة` (doelstelling holds `هَدَفٌ مُحَدَّد`).
- Taken (checked here): `سَحَبَ` (trekken), `عَايَنَ` (bezichtigen), `تَفَقَّدَ` (checken), `رَفَعَ` (tillen), `عَلَّقَ` (hangen), `أَلْغَى`
  (annuleren), `تَعَقَّبَ` (opsporen), `شَكْوَى` (klacht), `مُوَظَّف` (medewerker), `مُحَامٍ` (advocaat), `حَمَى مِنَ الْأَذَى` (beschermen);
  bare `حَمَى` is blocked (koorts `حُمَّى`), bare `دَخَلَ` is blocked (inkomen `دَخْل`).

## Not done here
No import (`import-roundtrip` / `import-review`), no `reviewed` or `review_source` change; `ar.json` changed in three texts only (above);
`manifest.json`, `release/**`, `scripts/**`, `data/words*.json`, `data/annotations.json` and the other translation files untouched; `ar`
stays excluded.

## How long the owner needs
6 lines (0 to read, 6 to accept): about 4 to 5 minutes. The 20-word native read: about 20 minutes, 30 more only after one error; it
needs someone who reads Arabic.
