# ar B2 batch 1 (run plan batch 8, 2026-12-19): writer step

**Words:** 157 B2 words, positions 1 to 157 of the B2 words in file order of `data/words-own.json` (`data/words.json` is empty):
`noun-arbeid` .. `noun-zorgpremie`. Slice row `8,B2,157,noun-arbeid,noun-zorgpremie` of `review/ar-b1-b2-batches.csv`. 0 of the
157 were already in `ar.json`; all 157 are `cefr` B2. This is the first B2 batch.
**Sheet names:** `npm run ar-slice` counts B2 batches within the level (`findBatch`: B2 `--batch 1` = run plan batch 8; `--batch 8`
would select run plan batch 15, `adj-akelig` ..). The sheets were made with `npm run ar-slice -- --level b2 --batch 1`, after the
texts were written (the tool copies the `ar` text into the sheets), so every file of this batch is `review/ar-b2-1-*`, the stem the
run plan names for batch 8 (section 2: "B2 stems: `ar-b2-1` (batch 8)").
**Mix:** 100 nouns, 37 verbs, 20 adjectives. **Categories:** 100 `b2-work-organisation`, 57 `b2-money-economy`.
**State:** 157 rows appended after `verb-tegenvallen`, all `reviewed: false`, no `review_source`; 16 B2 category titles appended to
`categories` in `ar.json` (same file and shape as the A1, A2 and B1 titles: `{category_id, title}`, no `reviewed` key). No earlier
row or title changed. No fit check, blind pass, compare step or DeepL yet.

## Writing rule
Rules 1 to 12 of `review/ar-a2-summary.md`, the A2 writing rule of `review/ar-a2-1.findings.md`, and rules 13 to 18 as settled by
the owner on 2026-12-19 (`review/ar-b1-b2-rules.md`). Settled owner answers that touch this slice: zorgvuldig `حَرِيص` gives the mirror
onzorgvuldig `غَيْرُ حَرِيص`; the debt rule (no bare `دَيْن`, godsdienst is `دِين`) gives schuldenlast `عِبْءُ الدُّيُون` (plural). None of
the open sense questions (aarde, attractie, broodje) and none of the pending G3 rows (nuchter, uitvallen, glad, omkeren) is in the
slice or used by a text here. No text uses `دَيْن`, `أَمْن`, `أَنْشَأَ`, `عِبَارَة`, plain `أَلْغَى`, `عَلِقَ`, plain `فَصَلَ`/`فَصَّلَ`, plain
`قَيِّم`, `مُنَظَّم`, plain `تَوَقُّف` or `مُدَوَّنَة`.

Notes from earlier batches applied: beloning against bonus `مُكَافَأَة` (pilot note) takes `مُكَافَأَةٌ مُسْتَحَقَّة`; gegadigde takes
`مُرَشَّح` (free, batch 4 note); kostbaar takes `ثَمِين` (free, batch 7 note); begroten against begroting `مِيزَانِيَّة`.

## The 16 B2 category titles (rule 17)
| category | en | ar | earlier titles it is kept apart from |
|---|---|---|---|
| b2-work-organisation | Work and organisation | الْعَمَلُ وَالتَّنْظِيم | A1 `الْمَدْرَسَةُ وَالْعَمَل`, A2 `الْعَمَلُ وَالدِّرَاسَة`, B1 `الْعَمَلُ وَالْمِهْنَة` |
| b2-money-economy | Money and the economy | الْمَالُ وَالِاقْتِصَاد | B1 `الْمَالُ وَالْبُنُوك`, `الِاقْتِصَادُ وَالتِّجَارَة` |
| b2-law-administration | Law and administration | الْقَانُونُ وَالْإِدَارَة | B1 `الدَّوْلَةُ وَالْقَانُون`; word beheer `إِدَارَة` |
| b2-politics-society | Politics and society | السِّيَاسَةُ وَالْمُجْتَمَع | B1 `الْمُجْتَمَعُ وَالسِّيَاسَة` (same two words, other order, as en and tr) |
| b2-science-health | Science and health | الْعُلُومُ وَالصِّحَّة | A1 `الْجِسْمُ وَالصِّحَّة`, A2 `الصِّحَّةُ وَالْجِسْم`, B1 `الصِّحَّةُ وَالرِّعَايَة` |
| b2-environment-energy | Environment and energy | الْبِيئَةُ وَالطَّاقَة | B1 `الْبِيئَةُ وَالطَّبِيعَة` |
| b2-technology-media | Technology and media | التِّقْنِيَةُ وَالْإِعْلَام | B1 `التِّكْنُولُوجْيَا وَالْإِنْتَرْنِت`, `الْإِعْلَامُ وَالْأَخْبَار` |
| b2-education-research | Education and research | التَّعْلِيمُ وَالْبَحْثُ الْعِلْمِيّ | B1 `التَّعْلِيمُ وَالدَّوْرَات` |
| b2-culture-arts | Culture and the arts | الثَّقَافَةُ وَالْفُنُون | B1 `الثَّقَافَةُ وَالرِّيَاضَة` |
| b2-housing-city | Housing and the city | السَّكَنُ وَالْمَدِينَة | B1 `السَّكَنُ وَالْعُقُود`, A1/A2 city titles |
| b2-travel-mobility | Travel and mobility | السَّفَرُ وَالتَّنَقُّل | B1 `الْمُرُورُ وَالسَّفَر` |
| b2-relationships-behaviour | Relationships and behaviour | الْعَلَاقَاتُ وَالسُّلُوك | B1 `الْعَلَاقَاتُ وَالْأُسْرَة`; word gedragscode `قَوَاعِدُ السُّلُوك` |
| b2-feelings-attitudes | Feelings and attitudes | الْمَشَاعِرُ وَالْمَوَاقِف | A1 `الْمَشَاعِر`, A2 `الْمَشَاعِرُ وَالشَّخْصِيَّة`, B1 `الْعَوَاطِفُ وَالطِّبَاع` |
| b2-thinking-arguing | Thinking and arguing | التَّفْكِيرُ وَالنِّقَاش | B1 `الرَّأْيُ وَالتَّوَاصُل`; word aankaarten `طَرَحَ لِلنِّقَاش` |
| b2-describing | Describing | الْأَوْصَاف | A1 `الْوَصْف`, A2 `التَّوْصِيف`, B1 `الصِّفَات` |
| b2-abstract-verbs | Abstract verbs | أَفْعَالٌ مُجَرَّدَة | A1 `أَفْعَالٌ يَوْمِيَّة`, A2 `أَفْعَالٌ شَائِعَة`, B1 `أَفْعَالُ الْحَيَاةِ الْيَوْمِيَّة` |

Style as the earlier titles: definite nouns joined by `وَ`, case vowel on the first noun, pause form at the end; the verb titles
indefinite as A1 and A2. **Uniqueness check:** every title was compared with all 2,560 earlier `ar` words, the 52 earlier titles, the
157 new words and the other new titles: 0 exact, 0 vowel-only and 0 strict-key twins. The slice tool writes words only, so the titles
are not rows of the four sheets; the fit check sees them only here. Least sure: `السِّيَاسَةُ وَالْمُجْتَمَع` (the B1 title with the
words swapped; unique text, but a reader sees the same pair) and `الْأَوْصَاف` (a fourth form of "describing", kept apart only by its
pattern).

## New rules
None. Choices that lean on an existing precedent:
- **Definite object instead of a pause-form tanwin object** (batch 7 practice): opschalen `وَسَّعَ النِّطَاق`, stroomlijnen
  `بَسَّطَ الْإِجْرَاءَات`, bijsturen `عَدَّلَ الْمَسَار`, leidinggeven `قَادَ الْفَرِيق`, begroten `وَضَعَ الْمِيزَانِيَّة`, spenderen
  `أَنْفَقَ الْمَال`, verrekenen `سَوَّى الْحِسَابَات`, aflossen `سَدَّدَ الْقَرْض`, afdragen `وَرَّدَ الْمُسْتَحَقَّات`. Two indefinite objects
  end in `ة`, where the pause form shows no missing tanwin (rule 5, as rijden `قَادَ سَيَّارَة`): uitwerken `فَصَّلَ خُطَّة`, uitkeren
  `صَرَفَ إِعَانَة`. aankaarten `طَرَحَ لِلنِّقَاش` has no object.
- **Adjective written as an adjective, not a verb phrase:** tijdrovend `مُسْتَهْلِكٌ لِلْوَقْت`, werkbaar `قَابِلٌ لِلتَّطْبِيق` (as haalbaar),
  doelmatig `مُلَائِمٌ لِلْغَرَض`; one-word adjectives elsewhere.
- **Mirror pairs** (batch 7 practice): bekwaam `كُفْء` / incompetent `غَيْرُ كُفْء`; efficiënt `فَعَّال` / inefficiënt `غَيْرُ فَعَّال`;
  zorgvuldig `حَرِيص` / onzorgvuldig `غَيْرُ حَرِيص`.
- **Verb with its governed preposition and nothing after it** (rule 8, as `حَلَمَ بِ` and promoten `رَوَّجَ لِ`): initiëren `بَادَرَ بِ`,
  aanprijzen `أَشَادَ بِ`; also afstemmen `وَاءَمَ بَيْنَ`, ambiëren `طَمَحَ إِلَى`.
- **Set phrase with a definite second term (rule 3):** loonlijst `كَشْفُ الرَّوَاتِب`, rangorde `تَسَلْسُلُ الْمَرَاتِب`, gedragscode
  `قَوَاعِدُ السُّلُوك`, zakenwereld `عَالَمُ الْأَعْمَال`, droombaan `وَظِيفَةُ الْأَحْلَام`, groothandel `تِجَارَةُ الْجُمْلَة`, armoedegrens
  `خَطُّ الْفَقْر`, schuldenlast `عِبْءُ الدُّيُون`, aansturing `تَوْجِيهُ الْفَرِيق`, evaluatie `تَقْيِيمُ النَّتَائِج`. No text starts with `ال`
  (rule 13 not used).

## Rows on rules 13 to 18 and rule 10
- Rule 13 (definite start): none. Rule 17 (titles): the 16 titles above.
- Rule 14 (the verb takes the complement), 2 rows: uitwerken `فَصَّلَ خُطَّة` (plain `فَصَّلَ` is a vowel-only twin of seizoen `فَصْل`),
  begroten `وَضَعَ الْمِيزَانِيَّة` (begroting holds `مِيزَانِيَّة`; no one-word verb).
- Rule 15 (an older neighbour holds the plain gloss; for B1 neighbours this is rule 10 across levels), 27 rows: arbeid (werk, werken),
  beloning (bonus), ordenen `رَتَّبَ بِنِظَام` (opruimen `رَتَّبَ`, organiseren `نَظَّمَ`), evaluatie (beoordeling `تَقْيِيم`), afstemmen
  (coördineren `نَسَّقَ`), zakenpartner and vennoot (partner `شَرِيك`), loondienst and bijbaan (werk `عَمَل`), actieplan (plan `خُطَّة`),
  innoveren `قَامَ بِالِابْتِكَار` (bedenken `اِبْتَكَرَ`), coaching (begeleiding `إِرْشَاد`), werkervaring (ervaring `خِبْرَة`), verzuim
  (afwezigheid `غِيَاب`), vervolgstap (stap), kantoortuin (kantoor), zakenreis (reis), dagdeel (periode `فَتْرَة`), droombaan (baan
  `وَظِيفَة`), aanschaf (aankoop `شِرَاء`), vennootschap (bedrijf `شَرِكَة`), basisinkomen (inkomen `دَخْل`), afzetmarkt and niche (markt
  `سُوق`), spenderen (uitgeven `أَنْفَقَ`), vakantiegeld (toeslag `عِلَاوَة`), spaarzaam `مُوَفِّر` (zuinig `مُقْتَصِد`).
- Rule 16 (final adverb keeps tanwin), 1 row: sponsoren `رَعَى مَالِيًّا`.
- Rule 18 (sense follows tr where en is wider or narrower), 3 rows: evaluatie (tr "değerlendirme (sonuç)", uk "оцінка результатів"),
  minimum `أَقَلُّ مِقْدَار` (tr "en az miktar"), stroomlijnen (tr "sadeleştirmek (süreç)").
- Rule 10 only (kept apart from a B1 row or another row of this batch), 6 rows: stilstand `تَوَقُّفٌ تَامّ` (plain `تَوَقُّف` twins
  stoppen `تَوَقَّفَ`), beheerder `مُشْرِف` (directeur holds `مُدِير`; plain `قَيِّم` is blocked), geschoold `مُؤَهَّل` (`مُدَرَّب` twins trainer
  `مُدَرِّب`), consulent `مُسْتَشَارٌ مُخْتَصّ` (raadgever `مُسْتَشَار` in this batch), ondergrens/minimum (one `حَدٌّ أَدْنَى`, the other a
  phrase).

## Writer marks (`review/ar-b2-1-writer-fit.csv`: 130 FIT, 27 WEAK)
Same columns as the fit sheet (`id,dutch,pos,category,ar,fit,note`); a reason on each WEAK row and a note on every FIT row (rule rows,
texts kept apart from an older row, second senses, later-word notes). The fit check gets `review/ar-b2-1-fit-in.csv` with `fit` and
`note` blank and must not see the writer sheet.
WEAK patterns:
- **No short MSA term, a phrase or a loose rendering (9):** roeping `نِدَاءٌ دَاخِلِيّ`, slagkracht `قُدْرَةٌ عَلَى التَّنْفِيذ`, coaching
  `تَوْجِيهٌ شَخْصِيّ`, uitbesteden `اِسْتَعَانَ بِجِهَةٍ خَارِجِيَّة`, vakkenvuller `مُرَتِّبُ رُفُوف`, klankbord `مُحَاوِرٌ مُؤْتَمَن`, omrekenen
  `حَوَّلَ إِلَى وَحْدَةٍ أُخْرَى` (four words), wachtgeld `تَعْوِيضُ إِنْهَاءِ الْخِدْمَة`, declareren `طَالَبَ بِاسْتِرْدَادِ النَّفَقَات`.
- **Word or qualifier chosen only to stay apart from an older row (9):** arbeid `عَمَالَة`, beloning `مُكَافَأَةٌ مُسْتَحَقَّة`, ordenen
  `رَتَّبَ بِنِظَام`, innoveren, stilstand, minimum, consulent, vennootschap `شَرِكَةٌ تِجَارِيَّة`, spaarzaam `مُوَفِّر`.
- **Second reading or a shade off (9):** imago `صُورَةٌ ذِهْنِيَّة` ("mental image"), beheerder `مُشْرِف` ("supervisor"), positioneren
  `مَوْضَعَ` (rare verb), detacheren `اِنْتَدَبَ` (also "to delegate"), voortvarend `مِقْدَام` (leans to "bold"), verrekenen `سَوَّى الْحِسَابَات`
  (near afrekenen), afdragen `وَرَّدَ الْمُسْتَحَقَّات` (`وَرَّدَ` first reads "to supply"), niche `سُوقٌ مُتَخَصِّصَة` (market niche only),
  jaaromzet `إِيرَادَاتٌ سَنَوِيَّة` ("revenue", not quite "turnover").
WEAK rate 17.2 per 100, above B1 (9.5 to 14.2): the work and money terms are compounds and loan concepts (klankbord, vakkenvuller,
wachtgeld, declareren) with no short MSA word, and A1 to B1 already hold the plain work, plan, market and pay glosses.

## Rows the writer is least sure of (UNVERIFIED: no Arabic reader checked any row)
arbeid, imago, beheerder, roeping, coaching, positioneren, klankbord, voortvarend, consulent, vennootschap, minimum, afdragen,
verrekenen, jaaromzet, spaarzaam; among the FIT rows: bezigheid `نَشَاط` (also "energy, vigour"), briefing `إِحَاطَة` (also
"awareness", the UN term), limiet `حَدّ` (also "edge"), onderpand `رَهْن` (also "pawn"; hypotheek holds `رَهْنٌ عَقَارِيّ`), doornemen
`رَاجَعَ` (also "to check with someone"), doelgericht `هَادِف` (also "meaningful"), daadkrachtig `حَازِم` (also "strict"), geschoold
`مُؤَهَّل` (also "eligible"), vakmanschap `حِرَفِيَّة` next to ambachtelijk `حِرَفِيّ` (one letter apart, not a twin under any key),
structureren `هَيْكَلَ` (a later "structure" noun would want `هَيْكَل`), and the B2 titles named above.

## Sensitive words (fit check item 6)
staker `مُضْرِب` and incompetent `غَيْرُ كُفْء` are neutral glosses of neutral words. None is offensive. All 157 Dutch lemmas are at most
12 letters.

## Notes for later batches (B2)
- Taken here, so a later word needs another text: `إِدَارَة` (beheer; a later bestuur or administratie), `مُشْرِف`, `إِشْرَاف`,
  `مُسْتَشَار`, `مُرَشَّح`, `مُنَفِّذ`, `مُبْتَدِئ`, `مُتَدَرِّب`, `تَوْظِيف`, `وَظَّفَ`, `نَشَاط`, `إِحَاطَة`, `حَدّ`, `حَدٌّ أَدْنَى`, `هَيْكَلَ`,
  `رَاجَعَ`, `قَلَّلَ`, `قَلَّصَ`, `مِهْنِيّ`, `حِرَفِيّ`, `حِرَفِيَّة`, `هَرَمِيّ`, `ثَمِين`, `فَائِض`, `مَنْفَعَة`, `مَكْسَب`, `إِنْفَاق`, `اِقْتِنَاء`,
  `هِبَة`, `رَهْن`, `تَنَافُسِيّ`, `حَازِم`, `هَادِف`, `كُفْء`, `مُؤَهَّل`, `كَدَحَ`, `اِنْتَدَبَ`, `مَوْضَعَ`, `أَرْشَفَ`.
- Planned pairs: bovengrens (B2, later) can take `حَدٌّ أَعْلَى` (free) next to ondergrens `حَدٌّ أَدْنَى`; foutmarge (later) can take
  `هَامِشُ خَطَأ` next to marge `هَامِشُ رِبْح`; kinderarbeid (later) against arbeid `عَمَالَة` needs a phrase that is not a twin
  (`عِمَالَةُ الْأَطْفَال` is free); ordelijk (later) must not take `مُنَظَّم` (twin of organisator).
- Checked and blocked, for every later word: plain `تَوَقُّف` (stoppen), plain `شُغْل` (aanzetten `شَغَّلَ`), `مُدَرَّب` (trainer), a later
  `مَنْفَذ` (outlet) or `مِضْرَب` (racket) would twin uitvoerder `مُنَفِّذ` or staker `مُضْرِب`.

## Files for the next steps (all in `review/`)
- `ar-b2-1-fit-in.csv` (`id,dutch,pos,category,ar,fit,note`, answer columns blank): the second editor's fit check.
- `ar-b2-1-blind-pivot-in.csv` (`id,dutch,pos,ar,en_back`) and `ar-b2-1-blind-nl-in.csv` (`id,dutch,pos,ar_blind_nl,article_guess`):
  the blind sheets, 157 rows each, answer columns blank. Agent wording: as recorded in `review/ar-b1-2.findings.md`. 100 nouns, so
  the article check is larger than in batch 7.
- `ar-b2-1-writer-fit.csv`: the writer's marks; never copied into a scratch folder.

## Checks (writer step)
`npm run typecheck` clean; `npm test`: 564 tests, 563 pass, 0 fail, 1 skipped; `npm run validate`: content and audio valid
(`ar B1: 1164 translated, 0 reviewed (0 by round trip) / 1164 words`, `ar B2: 157 translated, 0 reviewed (0 by round trip) / 1572
words`, 5 `ar` vowel-only warnings, the same 5 as on `main`, none new). A pre-write script outside the repository compared every new
text and title with all `ar` words and titles and with the other new texts: 0 exact, 0 vowel-only and 0 pairs under the stricter key
that also folds hamza forms, `ى`/`ي` and `ة`/`ه`. Every new text is NFC, fully vowelled (one script check per letter; the only
unmarked letters besides long vowels, `ة` and the pausal last letter are a sun-letter lam after the article), without tatweel or
bidirectional controls. `validate-blind-pass` on the writer sheet against `fit-in.csv`: valid (157 rows). DeepL: not read
(`DEEPL_API_KEY` not set; advisory only).

## Not done here
No import, no `reviewed` or `review_source` change, no earlier `ar` row or title changed; `manifest.json`, `release/**`,
`scripts/**`, `data/words*.json` and the other translation files untouched; `ar` stays excluded.

## Agent instructions used and validation of the three outputs (PM)
Same wording and layout as batch 2 (recorded under "Agent instructions used" in `review/ar-b1-2.findings.md`), with the file prefix `ar-b2-1`; scratch folders `/tmp/ar-b2-1/{fit,blind-pivot,blind-nl}/` outside the repository, one input sheet each. The three readers saw the 157 words only, not the 16 category titles (the slice tool writes words only; the titles are checked in the compare step). `validate-blind-pass`: blind pivot valid (157 rows); blind Dutch valid (157 rows); fit check valid (157 rows) on a copy with the `note` column emptied (`--answers fit`). Fit check: 141 FIT, 16 WEAK (arbeid, beloning, imago, beheerder, evaluatie, aansturing, innoveren, daadkrachtig, coaching, doelgericht, ambachtelijk, voortvarend, consulent, uitkeren, teruggave, aanprijzen), 0 WRONG; only the 16 WEAK rows have a note. Outputs copied unchanged into `review/` before any comparison.

# Compare step (batch 8 = ar B2 batch 1, 2026-12-19)

**Inputs** (committed in f7973e9 before any comparison; validated by the PM step, see above): `review/ar-b2-1-blind-pivot-out.csv`
(sonnet), `review/ar-b2-1-blind-nl-out.csv` (sonnet, with `article_guess`; empty for verbs and adjectives), `review/ar-b2-1-fit-out.csv`
(second editor, strongest model, writer marks blanked: 141 FIT, 16 WEAK, 0 WRONG), writer marks `review/ar-b2-1-writer-fit.csv` (130 FIT,
27 WEAK). Compare editor: a new agent that wrote neither the batch nor the fit check.
**Outputs:** result sheet `review/ar-b2-1-result.csv`, `review/ar-b2-1.findings.csv` (one row per word, `verdict` OK / WEAK /
WRONG / UNSURE; `severity` `unsure` for UNSURE, `style` for WEAK, blank for OK), owner sheet `review/ar-b2-1-owner.csv`, spot check
`review/ar-b2-1-spot-check.csv`. `precheck` in the result sheet is the second editor's fit mark (as batch 7).
**DeepL: not run** (`DEEPL_API_KEY` not set); `deepl` / `deepl_same` are blank, so every finding row goes to the owner.
**Collision check:** every blind text, every suggested text and every title was compared with all `ar` rows and titles (exact,
vowel-only, and the stricter key that also folds hamza forms, `ى`/`ي` and `ة`/`ه`) by a scratch script outside the repository.

## Counts
- **Pivot pass** (our Arabic back to English, against en and tr): 152 match, 5 close, 0 mismatch. Close: imago ("mental image"),
  beheerder ("supervisor"), werkgebied ("scope of work"), doelgericht ("purposeful"), marge ("profit margin", narrower than en
  margin). A reading that equals tr counts as match (evaluatie "evaluation of results", minimum "minimum amount", stroomlijnen "to
  simplify procedures", segment "market segment", voortvarend "bold / enterprising" = tr atak, aanprijzen "to praise" = tr methetmek).
- **Blind Dutch pass** (the blind writer's Arabic against ours): 84 match, 72 close, 1 mismatch. Match includes case endings, a
  missing article inside a set phrase, a singular object (verrekenen) and a missing governed preposition (initiëren). Close: 28 rows
  where the blind text is held by another row (exact text of werk, bonus, foto, directeur, coördineren, opruimen, beoordeling,
  boodschap, partner, opleiding, oprecht, slordig, afwezigheid, actief, efficiënt, raadgever, bedrijfstak, recessie, aankoop, bedrijf,
  uitgeven, promoten, zuinig; vowel-only twins of seizoen, bedenken, organisator, ondergrens, half), the rest bare heads of our
  qualified text or synonyms. Mismatch: draagkracht (the blind writer took "capacity to bear, endurance" `الْقُدْرَة عَلَى التَّحَمُّل`).
- **Article check** (100 nouns, 100 guesses): 1 disagreement, portfolio: stored `het` (owner-reviewed), guess `de`. nl.wiktionary
  gives "portfolio m / o" (both articles). No data change; owner row (ADR-012 rule 5), recommended keep `het`.
- **Close/close rows** (4): werkgebied, marge kept (OK: the money and work sense of the category; both editors FIT); imago, beheerder
  kept as WEAK (no two readers name one rule-keeping text).
- **Verdicts (findings sheet):** 139 OK, 16 WEAK (arbeid, beloning, imago, beheerder, evaluatie, aansturing, innoveren, daadkrachtig,
  coaching, doelgericht, ambachtelijk, voortvarend, consulent, uitkeren, teruggave, aanprijzen), 0 WRONG, 2 UNSURE (draagkracht,
  portfolio). Result sheet: 155 `OK`, 2 `owner`.
- **Three readers (ADR-019):** `npm run three-readers -- --lang ar --result review/ar-b2-1-result.csv --findings
  review/ar-b2-1.findings.csv --deepl <header-only file id,lang,dutch,mt> --dry-run` (the script has no level flag; B2 ran as B1 did):
  0 with a reading, 0 eligible, **0 released**, 2 held (not-text: portfolio; class: draagkracht). Released ids: none.

## Fixes applied to `data/translations/ar.json`
**None.** Where two independent readers agree, a settled rule blocks their text, or they name no common text:
- arbeid `عَمَل` (second editor, blind Dutch): exact text of werk, rule 15; `شُغْل` is a vowel-only twin of aanzetten.
- beloning `مُكَافَأَة` (second editor, blind Dutch): exact text of bonus, rule 15.
- evaluatie `تَقْيِيم` (second editor, blind Dutch): exact text of beoordeling, rule 15; ours follows tr (rule 18).
- innoveren `اِبْتَكَرَ` (second editor, blind Dutch): exact text of bedenken, rule 15.
- aanprijzen `رَوَّجَ لِ` (second editor, blind Dutch): exact text of promoten, rule 10; ours "to praise" = tr methetmek.
- coaching: the second editor (`تَدْرِيبٌ شَخْصِيّ`, free) and the blind Dutch writer (`تَدْرِيب`, exact text of opleiding) share only
  the head; `تَدْرِيبٌ شَخْصِيّ` also reads gym "personal training". Not applied.
- voortvarend: writer, second editor and pivot agree on the defect ("bold"); the editor's `نَشِيطٌ مُبَادِر` is free, the blind Dutch
  `نَشِيط` is the exact text of actief (rule 15). Not applied: ours = tr atak, so a move toward en is a rule 18 question; optional.
- imago, beheerder: writer, second editor and pivot agree on the defect ("mental image", "supervisor"); only the second editor names
  free texts (`سُمْعَة`, `صُورَةٌ عَامَّة`; `مَسْؤُولُ الْإِدَارَة`), and `صُورَةٌ ذِهْنِيَّة` is the usual Arabic PR term for a public image.
  Not sure enough for a change; optional suggestions in the findings sheet.

## How the readers were weighed
- Writer vs second editor: both FIT 122, both WEAK 8, writer only 19, second editor only 8.
- Both WEAK (8): arbeid, beloning, imago, beheerder, innoveren, coaching, voortvarend, consulent kept as WEAK (above; consulent: the
  editor's free texts `مُرْشِدٌ مُخْتَصّ`, `مُسْتَشَارُ خِدْمَة` are one reader's, the blind writer wrote raadgever's `مُسْتَشَار`).
- Second editor only (8): evaluatie, aansturing, daadkrachtig, doelgericht, ambachtelijk, uitkeren, teruggave, aanprijzen kept as WEAK
  (one reader, a settled rule, or ours follows en and tr). Optional free text: doelgericht `مُوَجَّهٌ نَحْوَ الْهَدَف`.
- Writer only (19): all OK (ordenen, roeping, slagkracht, uitbesteden, positioneren, vakkenvuller, klankbord, detacheren, stilstand,
  minimum, omrekenen, vennootschap, verrekenen, wachtgeld, afdragen, declareren, niche, jaaromzet, spaarzaam); the second editor
  and the pivot read them as meant.
- Blind Dutch mismatch with both editors FIT (1): draagkracht, owner row, recommended keep.
- Confusable notes (item 5): aansturing `تَوْجِيهُ الْفَرِيق` and coaching `تَوْجِيهٌ شَخْصِيّ` share the head `تَوْجِيه`; ambachtelijk
  `حِرَفِيّ` and vakmanschap `حِرَفِيَّة` differ by one letter; minimum `أَقَلُّ مِقْدَار` and ondergrens `حَدٌّ أَدْنَى`; the blind writer
  wrote `عَمَل إِضَافِيّ` for both bijbaan and overwerk, ours keep them apart (`عَمَلٌ جَانِبِيّ`, `سَاعَاتٌ إِضَافِيَّة`). None is a twin
  under any key; all in one category, so the level builder may show them together; recorded only.
- Sensitive words: staker `مُضْرِب`, incompetent `غَيْرُ كُفْء` are neutral glosses of neutral words; no owner row.

## The 16 B2 category titles (compare editor; the three readers did not see them)
| category | en / tr | ar | check |
|---|---|---|---|
| b2-work-organisation | Work and organisation / İş ve organizasyon | الْعَمَلُ وَالتَّنْظِيم | OK; apart from A1, A2, B1 work titles |
| b2-money-economy | Money and the economy / Para ve ekonomi | الْمَالُ وَالِاقْتِصَاد | OK; wasl kasra on the lam is right |
| b2-law-administration | Law and administration / Hukuk ve idare | الْقَانُونُ وَالْإِدَارَة | OK |
| b2-politics-society | Politics and society / Siyaset ve toplum | السِّيَاسَةُ وَالْمُجْتَمَع | OK, kept: en and tr swap the same two words against B1 (Society and politics / Toplum ve siyaset); exact text unique (rule 17) |
| b2-science-health | Science and health / Bilim ve sağlık | الْعُلُومُ وَالصِّحَّة | OK ("sciences") |
| b2-environment-energy | Environment and energy / Çevre ve enerji | الْبِيئَةُ وَالطَّاقَة | OK |
| b2-technology-media | Technology and media / Teknoloji ve medya | التِّقْنِيَةُ وَالْإِعْلَام | OK; apart from B1 `التِّكْنُولُوجْيَا…` and `الْإِعْلَامُ…` |
| b2-education-research | Education and research / Eğitim ve araştırma | التَّعْلِيمُ وَالْبَحْثُ الْعِلْمِيّ | OK; "scientific" is the usual Arabic name for research and keeps `الْبَحْث` from reading "search" |
| b2-culture-arts | Culture and the arts / Kültür ve sanat | الثَّقَافَةُ وَالْفُنُون | OK |
| b2-housing-city | Housing and the city / Konut ve şehir | السَّكَنُ وَالْمَدِينَة | OK |
| b2-travel-mobility | Travel and mobility / Seyahat ve ulaşım | السَّفَرُ وَالتَّنَقُّل | OK |
| b2-relationships-behaviour | Relationships and behaviour / İlişkiler ve davranış | الْعَلَاقَاتُ وَالسُّلُوك | OK |
| b2-feelings-attitudes | Feelings and attitudes / Duygular ve tutumlar | الْمَشَاعِرُ وَالْمَوَاقِف | OK; `الْمَوَاقِف` alone can mean "parking places", next to `الْمَشَاعِر` it reads "attitudes" |
| b2-thinking-arguing | Thinking and arguing / Düşünme ve tartışma | التَّفْكِيرُ وَالنِّقَاش | OK |
| b2-describing | Describing / Tanımlama | الْأَوْصَاف | OK, kept: "descriptions, features"; apart from A1 `الْوَصْف`, A2 `التَّوْصِيف`, B1 `الصِّفَات` under every key |
| b2-abstract-verbs | Abstract verbs / Soyut fiiller | أَفْعَالٌ مُجَرَّدَة | OK; indefinite as the A1 and A2 verb titles |

All 16: 0 exact, 0 vowel-only, 0 strict-key twins against the 2,717 words and 52 older titles; same style as the older titles. No title
changed; no owner row.

## Owner rows (`review/ar-b2-1-owner.csv`, 2 lines; tier in the question)
- **Tier 1, must read:** none.
- **Tier 2, accept unless he objects (2):** draagkracht (keep "ability to pay"), portfolio (keep `het`).
- **Tier 3, skip:** not listed: the 16 WEAK rows (optional suggestions in the findings sheet) and the rule rows of the writer step.
- No priority guide here: it is written once per owner-sheet group (G4 = batches 8 to 10) by the business analyst.

## Spot check (ADR-019) and native read
- **Draw:** `npm run spot-check -- draw --lang ar --seed 20261219 --result review/ar-b2-1-result.csv`: pool 155 (`OK` rows),
  0 released, the tally does not force 50.
- **Sheet** `review/ar-b2-1-spot-check.csv`: 20 initial and 30 extension rows with en, our Arabic, the pivot reading and the blind
  Dutch Arabic; DeepL not read. Initial 20: verrekenen, vennoot, nevenfunctie, beloning, bijsturen, staker, dekking, toegewijd,
  groothandel, overschot, inkrimpen, loonlijst, raadgever, marktwaarde, dagdeel, coaching, tijdrovend, sleutelrol, meebetalen,
  vennootschap.
- **Rule:** 0 errors pass; 1 error adds the 30; 2 or more in the 20 fail. The read needs someone who reads Arabic; none is named.

## Notes for later batches (B2)
- Free and named here (exact, vowel-only and strict key): `سُمْعَة`, `صُورَةٌ عَامَّة`, `مَسْؤُولُ الْإِدَارَة`, `نَشِيطٌ مُبَادِر`,
  `مُوَجَّهٌ نَحْوَ الْهَدَف`, `مُرْشِدٌ مُخْتَصّ`, `مُسْتَشَارُ خِدْمَة`, `تَدْرِيبٌ شَخْصِيّ`, `إِرْشَادٌ مِهْنِيّ`, `اِسْتِرْدَاد`, bare `صَرَفَ`,
  `قُدْرَةٌ عَلَى التَّحَمُّل`.
- Taken (checked here): `تَدْرِيب` (opleiding), `نَشِيط` (actief), `حَاسِم` (cruciaal), `صُورَة` (foto), `رِسَالَة` (boodschap), `رُكُود`
  (recessie), `قِطَاع` (bedrijfstak), `مُخْلِص` (oprecht), `مُهْمِل` (slordig), `رَوَّجَ لِ` (promoten).

## Not done here
No import (`import-roundtrip` / `import-review`), no `reviewed` or `review_source` change; `ar.json` unchanged in this step;
`manifest.json`, `release/**`, `scripts/**` and the other translation files untouched; `ar` stays excluded.

## How long the owner needs
2 lines (0 to read, 2 to accept): about 1 to 2 minutes. The 20-word native read: about 20 minutes, 30 more only after one error; it
needs someone who reads Arabic.
