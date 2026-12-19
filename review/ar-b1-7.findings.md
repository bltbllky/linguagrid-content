# ar B1 batch 7 (run plan batch 7, 2026-12-19): writer step

**Words:** 169 B1 words, positions 996 to 1164 in file order of `data/words-own.json` (`data/words.json` is empty):
`verb-skiën` .. `verb-tegenvallen`. Slice row `7,B1,169,verb-skiën,verb-tegenvallen` of `review/ar-b1-b2-batches.csv`; the four
sheets were written empty by `npm run ar-slice -- --level b1 --batch 7` and filled in this step in the same row order. 0 of the 169
were already in `ar.json`; all 169 are `cefr` B1. This is the last B1 batch: `ar` B1 is now complete (1164 of 1164 translated).
**Mix:** 14 nouns, 81 verbs, 74 adjectives. **Categories:** 79 `b1-everyday-verbs`, 74 `b1-describing`, 16 `b1-culture-sport`. No
category title written (all 21 B1 titles exist).
**State:** 169 rows appended after `noun-speeltuin`, all `reviewed: false`, no `review_source`; no earlier row changed. No fit
check, blind pass, compare step or DeepL yet.

## Writing rule
Rules 1 to 12 of `review/ar-a2-summary.md`, the A2 writing rule of `review/ar-a2-1.findings.md`, and rules 13 to 18 as settled by
the owner on 2026-12-19 (`review/ar-b1-b2-rules.md`). Of the owner's settled word answers only nauwkeurig is in this slice: it takes
`دَقِيق` (owner answer on zorgvuldig; the text was free). None of the open sense questions (aarde, attractie, broodje) is in the slice;
pretpark `مَدِينَةُ الْمَلَاهِي` does not touch the attractie row. No text uses `دَيْن`, `أَمْن`, `أَنْشَأَ`, `عِبَارَة`, plain `أَلْغَى`,
plain `تَبَادَلَ`, `عَلِقَ`, `صِدْق`, `خِطَاب`, `قَاسٍ`, plain `بَالَغَ`, `مَارَسَ`, `صَمَتَ`, `شِعْر`, `عَجَلَة`, `مُلْصَق` or `عَصْر`.

Notes from earlier batches applied here: fotografie `فَنُّ التَّصْوِير` and realistisch `وَاقِعِيّ` (batch 6, left free for them);
speelfilm against film `فِيلْم` (batch 6); koel against kou `بَرْد` and afkoelen (batch 4); aanzetten plain `شَغَّلَ` (batch 4);
vastzitten not `عَلِقَ` and against vastlopen (batch 5); verwarren and verwarrend against verwarring and verward (batch 5:
`مُرْبِك` free, used for verwarrend). One earlier note was wrong: batch 4 called falen `فَشِلَ` free, but mislukken (A2) holds it;
falen takes `أَخْفَقَ`.

**realistisch** depends on the batch 6 tier 1 row nuchter: today nuchter is `رَزِين` and realistisch takes `وَاقِعِيّ`. If the
owner moves nuchter to `وَاقِعِيّ`, realistisch needs another text (for example `مُطَابِقٌ لِلْوَاقِع`, free today, exact and vowel-only).

## New rules
None. Choices that lean on an existing precedent:
- **Adjective written as an adjective phrase, not a verb phrase (batch 4 to 6 fit lesson):** bereikbaar `سَهْلُ الْوُصُول` (not
  `يُمْكِنُ الْوُصُولُ إِلَيْهِ`), ongelooflijk `عَصِيٌّ عَلَى التَّصْدِيق` (not `لَا يُصَدَّق`), begrijpelijk `قَابِلٌ لِلْفَهْم` and
  voorspelbaar `قَابِلٌ لِلتَّنَبُّؤ` (as haalbaar `قَابِلٌ لِلتَّحْقِيق`), overdreven `مُبَالَغٌ فِيهِ` (as hopeloos), zinvol
  `ذُو مَعْنَى` and waardevol `ذُو قِيمَة` (as relevant `ذُو صِلَة`), eindeloos `لَا نِهَائِيّ`. No adjective is a prepositional phrase.
- **The first sense chosen over a common second reading:** sponsor `رَاعٍ رَسْمِيّ` (plain `رَاعٍ` first reads "shepherd"), knippen
  `قَصَّ بِالْمِقَصّ` (plain `قَصَّ` also "to narrate"), abstract `تَجْرِيدِيّ` (not `مُجَرَّد` "mere"), vaag `مُبْهَم` (not `غَامِض`
  "mysterious"), verrassend `مُدْهِش` (not `مُفَاجِئ` "sudden"), schaars `شَحِيح` (not `نَادِر` "rare"), voorspelbaar (not `مُتَوَقَّع`
  "expected"), begrijpelijk (not `مَفْهُوم`, also "concept"), puzzel `أُحْجِيَّة` (not `لُغْز` "mystery").
- **Definite object instead of a pause-form tanwin object (rule 5 not triggered; the batch 4 to 6 accusative remarks):** blussen
  `أَخْمَدَ النَّار`, uitzoeken `بَحَثَ فِي الْأَمْر`, uitpakken `فَكَّ التَّغْلِيف`, losmaken `فَكَّ الْعُقْدَة`, meevallen
  `فَاقَ التَّوَقُّعَات`, tegenvallen `خَيَّبَ التَّوَقُّعَات`. One indefinite object remains, after a preposition (genitive, no
  accusative question): opzoeken `بَحَثَ عَنْ مَعْلُومَة`.
- **Mirror pairs inside the batch:** passend `مُلَائِم` / ongeschikt `غَيْرُ مُلَائِم`; meevallen / tegenvallen; uitzetten `أَطْفَأَ` /
  aanzetten `شَغَّلَ`; inpakken `غَلَّفَ` / uitpakken `فَكَّ التَّغْلِيف`; waardevol `ذُو قِيمَة` / waardeloos `عَدِيمُ الْقِيمَة`.
- **Set phrase with a definite second term (rule 3):** atletiek `أَلْعَابُ الْقُوَى`, basketbal `كُرَةُ السَّلَّة`, pretpark
  `مَدِينَةُ الْمَلَاهِي`, schouwburg `مَبْنَى الْمَسْرَح`, popmuziek `مُوسِيقَى الْبُوب` (as rock), ouderwets `قَدِيمُ الطِّرَاز`.

## Rows on rules 13 to 18 and rule 10
- Rule 13 (definite start), rule 17 (titles): none.
- Rule 14 (the verb takes the complement), 4 rows: splitsen `قَسَمَ إِلَى جُزْأَيْن` (afdeling `قِسْم`), omkeren
  `قَلَبَ رَأْسًا عَلَى عَقِب` (hart `قَلْب`), fluiten `صَفَّرَ بِشَفَتَيْهِ` (nul `صِفْر`), scheren `حَلَقَ لِحْيَتَهُ` (keel `حَلْق`).
- Rule 15 (an A1/A2 neighbour holds the plain gloss), 27 rows: skiën (schaatsen), sporthal (sportschool `صَالَةُ رِيَاضَة`),
  speelfilm (film), rondleiding (tocht `جَوْلَة`), schouwburg (theater), strikt `مُشَدَّد` (streng `صَارِم`), netjes `حَسَنُ التَّرْتِيب`
  (keurig `مُرَتَّب`), intens `مُكَثَّف` (ernstig `شَدِيد`), gaaf `مُذْهِل` (geweldig `رَائِع`), krap `ضَيِّقُ الْمِسَاحَة` (smal), matig
  `مُتَوَسِّطُ الْمُسْتَوَى` (gemiddeld), alledaags `عَادِيّ` (dagelijks `يَوْمِيّ`), koel `مَائِلٌ لِلْبُرُودَة` (koud, kou), boeiend `شَيِّق`
  (spannend `مُشَوِّق`), schattig `ظَرِيف` (leuk `لَطِيف`), falen `أَخْفَقَ` (mislukken), voortzetten `اِسْتَمَرَّ فِي` (doorgaan, duren),
  uitdelen `وَزَّعَ عَلَى` (verdelen), vasthouden `أَمْسَكَ بِإِحْكَام` (houden), verschuiven `أَزَاحَ` (schuiven `زَحْزَحَ`), knippen
  (snijden `قَطَعَ`), checken `تَفَقَّدَ` (controleren), schoppen `رَفَسَ` (trappen `رَكَلَ`), opzoeken and uitzoeken (zoeken `بَحَثَ عَنْ`),
  gillen `صَرَخَ بِصَوْتٍ حَادّ` (schreeuwen), uitproberen `جَرَّبَ بِنَفْسِهِ` (testen; toetsen holds `اِخْتَبَرَ`).
- Rule 16 (final adverb keeps tanwin), 4 rows: betrappen `ضَبَطَ مُتَلَبِّسًا` (a circumstantial accusative), neerleggen `وَضَعَ أَرْضًا`
  (as wegleggen), weggeven `أَعْطَى مَجَّانًا`, uitvallen `أُلْغِيَ فَجْأَةً`.
- Rule 18 (sense follows tr where en is wider or narrower), 5 rows: drastisch `جَذْرِيّ` (tr radikal), matig (tr vasat "mediocre"; en
  moderate is wider), verwarren `خَلَطَ بَيْنَ` (tr birbirine karıştırmak, uk плутати "to mix up"), inpakken `غَلَّفَ` (tr paketlemek; en
  pack also covers a suitcase), uitpakken (tr paketi açmak). bijhouden is an en/tr conflict that rule 18 cannot settle (en keep track of,
  tr güncel tutmak "keep up to date", uk вести облік "keep records"; none is wider); WEAK, below.
- Rule 10 only (a plain gloss that would be an exact or vowel-only twin of a B1 row or another text), 7 rows: waardevol (evalueren
  `قَيَّمَ`), netjes (also organisator `مُنَظِّم`), soepel `لَيِّن` (flexibel `مَرِن`), heftig `مُحْتَدِم` (gewelddadig `عَنِيف`), tikken
  `نَقَرَ بِخِفَّة` (klikken `نَقَرَ`), verwarren (mengen `خَلَطَ`), and two rows my own stricter check caught although `validate` would not
  warn (it strips vowel marks only, not hamza or the final `ى`/`ي`): uitzien `بَدَا فِي مَظْهَرِهِ` (plain `بَدَا` against beginnen `بَدَأَ`;
  built like klinken `بَدَا عِنْدَ سَمَاعِهِ`) and uitvallen (plain `أُلْغِيَ` against annuleren `أَلْغَى`).

## Writer marks (`review/ar-b1-7-writer-fit.csv`: 148 FIT, 21 WEAK)
Same columns as the fit sheet (`id,dutch,pos,category,ar,fit,note`); a reason on each WEAK row and a note on 114 FIT rows (rule rows,
texts kept apart from an older row, second senses, later-word notes). The fit check gets `review/ar-b1-7-fit-in.csv` with `fit` and
`note` blank and must not see the writer sheet.
WEAK patterns:
- **Word or complement chosen only to stay apart from an older row (9):** strikt `مُشَدَّد`, intens `مُكَثَّف`, gaaf `مُذْهِل`, alledaags
  `عَادِيّ`, schattig `ظَرِيف`, uitproberen, uitvallen, uitzien, scheren (narrows to the beard).
- **Half of the meaning (4):** uitpakken and inpakken (the wrapping sense; leave out a suitcase), vastzitten `اِنْحَشَرَ` (physical only;
  not stuck in traffic or a problem), bereikbaar (adds "easily").
- **Sense between en and tr (2):** matig (rule 18), bijhouden `وَاكَبَ` (follows tr; en keep track of).
- **No short MSA term, a phrase or idiom (4):** fictie `أَدَبٌ قَصَصِيّ`, terechtkomen `اِنْتَهَى بِهِ الْمَطَاف`, omkeren (idiom "upside
  down"), stinken `نَتُنَ` (the verb is rare in speech).
- **Approximate gloss (2):** fris `مُنْعِش` ("refreshing"; vers holds `طَازَج`), tegenhouden `صَدَّ` ("to repel"; also "to turn away").
WEAK rate 12.4 per 100, between batch 6 (9.5) and batches 2 and 5 (14.2): everyday verbs and describing words mostly have a plain MSA
word, and an A1 or A2 row already holds it in 27 rows (rule 15), more than in any earlier batch.

## Rows the writer is least sure of (UNVERIFIED: no Arabic reader checked any row)
bijhouden, uitvallen, uitzien, terechtkomen, vastzitten, tegenhouden, stinken, fictie, gaaf, alledaags, matig; among the FIT rows:
mild `مُعْتَدِل` (reads "moderate"; next to matig), kamperen `خَيَّمَ` (also "to hang over", figurative), privé `خَاصّ` (also "special"),
soepel `لَيِّن` (also "lenient"), onderbreken `قَاطَعَ` (also "to boycott"), loslaten `أَفْلَتَ` (also "to escape"), aarzelen `تَرَدَّدَ`
(also "to frequent" with `عَلَى`), schoppen `رَفَسَ` (often of animals), sporthal `صَالَةٌ رِيَاضِيَّةٌ مُغَطَّاة` (three words), voortzetten
`اِسْتَمَرَّ فِي` (close to doorgaan), verschuiven `أَزَاحَ` (one letter from weghalen `أَزَالَ`), and the loanword spellings `هُوكِي`,
`مُوسِيقَى الْبُوب`.

## Sensitive words (fit check item 6)
kaal `أَصْلَع` (bald), stinken `نَتُنَ` and verraden `خَانَ` are neutral glosses of neutral Dutch words. None is offensive.

## Notes for later batches (B2)
- Taken here, so a later word needs another text: `دَقِيق` (nauwkeurig; a B2 "precise" or "exact" word), `وَاقِعِيّ` (realistisch, unless
  the nuchter answer moves it), `مُعْتَدِل` (mild; a B2 gematigd needs another text), `مُرِيح`, `مُفِيد`, `خَاصّ`, `عَادِيّ`, `دَائِم`, `تَامّ`,
  `أَطْفَأَ`, `شَغَّلَ`, `أَخْفَقَ`, `أَزَاحَ`, `صَدَّ`, `فَرَّ`, `أَفْلَتَ`, `رَفَعَ`, `ثَبَّتَ`, `غَلَّفَ`, `وَاكَبَ`.
- Checked and blocked, for every later word: plain `قَيِّم` (twin of evalueren `قَيَّمَ`), `مُنَظَّم` (twin of organisator `مُنَظِّم`), plain
  `قَلَبَ` (hart), plain `صَفَّرَ` (nul), plain `حَلَقَ` (keel), plain `قَسَمَ` (afdeling), plain `بَدَا` (beginnen `بَدَأَ`), passive `أُلْغِيَ`
  (annuleren `أَلْغَى`).
- Free and named here (checked exact and vowel-only): `مُطَابِقٌ لِلْوَاقِع` (a fallback for realistisch), `ثَمِين`, `نَقِيّ`, `مُفَاجِئ`, `مَفْهُوم`, `مُتَوَقَّع`, `لُغْز`, `غَامِض`.

## Files for the next steps (all in `review/`)
- `ar-b1-7-fit-in.csv` (`id,dutch,pos,category,ar,fit,note`, answer columns blank): the second editor's fit check.
- `ar-b1-7-blind-pivot-in.csv` (`id,dutch,pos,ar,en_back`) and `ar-b1-7-blind-nl-in.csv` (`id,dutch,pos,ar_blind_nl,article_guess`):
  the blind sheets, 169 rows each, answer columns blank. Agent wording: as recorded in `review/ar-b1-2.findings.md`. Only 14 nouns
  here, so the article check is small.

## Checks (writer step)
`npm run typecheck` clean; `npm test`: 564 tests, 563 pass, 0 fail, 1 skipped; `npm run validate`: content and audio valid,
`ar B1: 1164 translated, 0 reviewed (0 by round trip) / 1164 words`, `ar B2: 0 translated`, 5 `ar` vowel-only warnings (the same 5 as
on `main`, none new). A pre-write script outside the repository compared every new text with all `ar` words and titles and with the
other new texts: 0 exact and 0 vowel-only twins, and 0 pairs under a stricter key that also folds hamza forms, `ى`/`ي` and `ة`/`ه`.
The first draft had 8: exact text of mislukken (falen `فَشِلَ`) and schuiven (verschuiven `زَحْزَحَ`); vowel-only twins of evalueren
(waardevol `قَيِّم`), organisator (netjes `مُنَظَّم`), hart (omkeren `قَلَبَ`), nul (fluiten `صَفَّرَ`); stricter pairs with annuleren
(uitvallen `أُلْغِيَ`) and beginnen (uitzien `بَدَا`). All were rewritten as above. Every new text is NFC, fully vowelled (one script check
per letter; the only unmarked letters besides long vowels, `ة` and the pausal last letter are a sun-letter lam after the article),
without tatweel or bidirectional controls. DeepL: not read (`DEEPL_API_KEY` not set; advisory only).

## Not done here
No import, no `reviewed` or `review_source` change, no earlier `ar` row changed; `manifest.json`, `release/**`, `scripts/**`,
`data/words*.json` and the other translation files untouched; `ar` stays excluded.

## Agent instructions used and validation of the three outputs (PM)
Same wording and layout as batch 2 (recorded under "Agent instructions used" in `review/ar-b1-2.findings.md`); scratch folders `/tmp/ar-b1-7/{fit,blind-pivot,blind-nl}/` outside the repository, one input sheet each. `validate-blind-pass`: blind pivot valid (169 rows); blind Dutch valid (169 rows); fit check valid (169 rows) on a copy with the `note` column emptied (`--answers fit`). Fit check: 153 FIT, 16 WEAK (puzzel, fris, strikt, privé, intens, gaaf, heftig, krap, alledaags, splitsen, neerleggen, uitvallen, omkeren, omvallen, inpakken, losmaken), 0 WRONG; only the 16 WEAK rows have a note. Outputs copied unchanged into `review/` before any comparison.

# Compare step (batch 7, 2026-12-19)

**Inputs** (committed in 1ccfb9a before any comparison; validated by the PM step, see above): `review/ar-b1-7-blind-pivot-out.csv`
(sonnet), `review/ar-b1-7-blind-nl-out.csv` (sonnet, with `article_guess`; empty for verbs and adjectives), `review/ar-b1-7-fit-out.csv`
(second editor, strongest model, writer marks blanked: 153 FIT, 16 WEAK, 0 WRONG), writer marks `review/ar-b1-7-writer-fit.csv` (148 FIT,
21 WEAK). Compare editor: a new agent that wrote neither the batch nor the fit check.
**Outputs:** result sheet `review/ar-b1-7-result.csv`, `review/ar-b1-7.findings.csv` (one row per word, `verdict` OK / WEAK /
WRONG / UNSURE; `severity` `unsure` for UNSURE, `style` for WEAK, blank for OK), owner sheet `review/ar-b1-7-owner.csv`, spot check
`review/ar-b1-7-spot-check.csv`.
**DeepL: not run** (`DEEPL_API_KEY` not set); `deepl` / `deepl_same` are blank, so every finding row goes to the owner.
**Collision check:** every blind text and every suggested text was compared with all `ar` rows (exact, vowel-only, and the writer's
stricter key that also folds hamza forms, `ى`/`ي` and `ة`/`ه`) by a scratch script outside the repository.

## Counts
- **Pivot pass** (our Arabic back to English, against en and tr): 163 match, 6 close, 0 mismatch. Close: bereikbaar ("easy to
  reach"), fris ("refreshing"), alledaags ("ordinary"), splitsen ("to split in two"), uitzoeken ("to look into a matter"), bijhouden
  ("to keep up with", = tr güncel tutmak, not en keep track of). A reading that equals tr counts as match (matig "mediocre" = vasat,
  omkeren "to turn upside down" = ters çevirmek, uitpakken "to unwrap" = paketi açmak, inpakken "to wrap" = paketlemek, volhouden
  "to hold out" = dayanmak; rule 18 rows).
- **Blind Dutch pass** (the blind writer's Arabic against ours): 96 match, 70 close, 3 mismatch. Match includes case endings, a
  missing article inside a set phrase (atletiek, pretpark), a spelling variant (afgelegen) and a missing governed preposition
  (profiteren, riskeren, leunen, uitdelen; bare uitdelen `وَزَّعَ` is the text of verdelen). Close: 36 rows where the blind text is
  taken by another row (exact text of mislukken, doorgaan, houden, klikken, trappen, zoeken, zetten, schreeuwen, vallen, openen,
  ontsnappen, geven, testen; vowel-only twins of theater, evalueren, streng, keurig, zwak, gaaf, geweldig, flexibel, gewelddadig,
  smal, elegant, ongeldig, gemiddeld, dagelijks, koud, leuk, afdeling, kiezen, nul, keel, hangen, kaak; strict-key twin of beginnen),
  three verb phrases the writer avoided for an adjective (bereikbaar, ongelooflijk, voorspelbaar), verwarren (the "bewilder" reading
  `أَرْبَكَ` of en to confuse; ours is the "mix up" reading of tr, rule 18), the rest bare heads of our qualified text or synonyms.
  Mismatch: glad (the blind writer took "smooth" `أَمْلَس`), uitvallen (took "to break down" `تَعَطَّلَ`), omkeren (took "to turn
  around" `اِسْتَدَارَ`, the vowel-only twin of omdraaien).
- **Article check** (14 nouns): 0 disagreements.
- **Close/close rows** (4): bereikbaar, uitzoeken kept (OK); alledaags, splitsen kept (WEAK, a settled rule blocks the readers'
  text).
- **Verdicts (findings sheet):** 152 OK, 14 WEAK (puzzel, fris, strikt, privé, intens, gaaf, heftig, krap, alledaags, splitsen,
  neerleggen, omvallen, inpakken, losmaken), 0 WRONG, 3 UNSURE (glad, uitvallen, omkeren). Result sheet: 166 `OK`, 3 `owner`.
- **Three readers (ADR-019):** `npm run three-readers -- --lang ar --result review/ar-b1-7-result.csv --findings
  review/ar-b1-7.findings.csv --deepl <header-only file id,lang,dutch,mt> --dry-run`: 0 with a reading, 0 eligible, **0 released**,
  3 held (class: glad, uitvallen, omkeren). Released ids: none.

## Fixes applied to `data/translations/ar.json`
**None.** Every row where two independent readers (second editor, blind Dutch writer) name the same text hits a settled rule:
- strikt `صَارِم`: exact text of streng (A2), rules 10 and 15.
- gaaf `رَائِع`: exact text of geweldig (A2), rules 10 and 15.
- heftig `عَنِيف`: exact text of gewelddadig, rule 10.
- krap `ضَيِّق`: exact text of smal, rule 15.
- splitsen `قَسَّمَ`: vowel-only twin of afdeling `قِسْم`, rule 14. Optional from the compare editor only: `قَسَّمَ إِلَى أَجْزَاء` (free).
- losmaken `فَكَّ`: vowel-only twin of kaak `فَكّ`, rule 14; ours equals en "to undo (a knot)" and tr "(düğümü) çözmek".
- uitvallen: the second editor and the blind Dutch writer agree on one defect (the failure sense is missing) but name three texts
  (`تَوَقَّفَ عَنِ الْعَمَل`, `اِنْقَطَعَ`, `تَعَطَّلَ`, all free), and the change leaves en "to be cancelled (lesson, train)": a sense
  decision, so an owner row, not a silent change.

## How the readers were weighed
- Writer vs second editor: both FIT 140, both WEAK 8, writer only 13, second editor only 8.
- Both WEAK (8): uitvallen and omkeren to the owner (each also a blind Dutch mismatch); strikt, gaaf, intens, alledaags, fris,
  inpakken kept as WEAK (a settled rule blocks the readers' text, or the blind writer wrote our text, or ours follows tr under rule 18).
- Second editor only (8): puzzel, privé, heftig, krap, splitsen, neerleggen, omvallen, losmaken kept as WEAK (one reader, a settled
  rule, or ours follows en and tr). Optional free texts in the findings sheet: puzzel `لُعْبَةُ أَلْغَاز`, omvallen `سَقَطَ أَرْضًا`.
- Writer only (13): all OK (fictie, bereikbaar, matig, schattig, tegenhouden, terechtkomen, bijhouden, uitzien, uitpakken, stinken,
  scheren, vastzitten, uitproberen); the second editor and the pivot read them as meant.
- Blind Dutch mismatch with both editors FIT (1): glad, owner row, recommended keep.
- Confusable note (item 5): gaaf `مُذْهِل` and verrassend `مُدْهِش` differ by one dot (ذ/د), both in b1-describing next to spectaculair
  `مُبْهِر`; not a twin under any key, recorded on the gaaf row only.
- Sensitive words: kaal `أَصْلَع`, stinken `نَتُنَ`, verraden `خَانَ` are neutral glosses of neutral words; no owner row.
- realistisch `وَاقِعِيّ` stays linked to the batch 6 tier 1 row nuchter (no answer yet); no new owner row.

## Owner rows (`review/ar-b1-7-owner.csv`, 3 lines; tier in the question)
- **Tier 1, must read (1):** uitvallen (recommended keep "to be cancelled"; or "to break down").
- **Tier 2, accept unless he objects (2):** glad (keep "slippery"), omkeren (keep "to turn upside down").
- **Tier 3, skip:** not listed: the 14 WEAK rows (optional suggestions in the findings sheet) and the rule rows listed under "Rows on
  rules 13 to 18 and rule 10"; settled rules answer them.
- No priority guide here: it is written once per owner-sheet group (G3 = batches 6 and 7) by the business analyst.

## Spot check (ADR-019) and native read
- **Draw:** `npm run spot-check -- draw --lang ar --seed 20261219 --result review/ar-b1-7-result.csv`: pool 166 (`OK` rows),
  0 released, the tally does not force 50.
- **Sheet** `review/ar-b1-7-spot-check.csv`: 20 initial and 30 extension rows with en, our Arabic, the pivot reading and the blind
  Dutch Arabic; DeepL not read. Initial 20: levendig, buitengewoon, begrijpelijk, schouwburg, fotografie, ouderwets, soepel,
  waardevol, vochtig, nuttig, tillen, realistisch, uitproberen, afgelegen, fictie, uitkijken, krap, applaus, scheuren, identiek.
- **Rule:** 0 errors pass; 1 error adds the 30; 2 or more in the 20 fail. The read needs someone who reads Arabic; none is named.

## Notes for later batches (B2)
- Free and named here: `لُعْبَةُ أَلْغَاز`, `سَقَطَ أَرْضًا`, `قَسَّمَ إِلَى أَجْزَاء`, `مُعْتَاد`, `نَقِيّ`, `تَعَطَّلَ`, `اِنْقَطَعَ`,
  `تَوَقَّفَ عَنِ الْعَمَل`, `عَكَسَ`, `حَزَمَ`, `أَمْلَس`, `أَرْبَكَ`, `مُنَاسِب`, `تَحَقَّقَ` (exact and vowel-only; `تَعَطَّلَ` is taken
  only if the owner moves uitvallen to it).
- Taken (checked here): `شَخْصِيّ` (persoonlijk), `حَلَّ` (oplossen), `فَصْل` (seizoen, so plain `فَصَلَ` is blocked), `شَدِيد` (ernstig),
  `طَازَج` (vers).

## Not done here
No import (`import-roundtrip` / `import-review`), no `reviewed` or `review_source` change; `ar.json` unchanged in this step;
`manifest.json`, `release/**`, `scripts/**` and the other translation files untouched; `ar` stays excluded.

## How long the owner needs
3 lines (1 to read, 2 to accept): about 2 minutes. The 20-word native read: about 20 minutes, 30 more only after one error; it
needs someone who reads Arabic.
