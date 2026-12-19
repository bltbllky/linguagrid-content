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
