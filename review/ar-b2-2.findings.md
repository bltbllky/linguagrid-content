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
