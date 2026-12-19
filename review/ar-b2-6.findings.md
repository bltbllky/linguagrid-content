# ar B2 batch 6 (run plan batch 13, 2026-12-19): writer step

**Words:** 157 B2 words, positions 786 to 942 of the B2 words in file order of `data/words-own.json`: `noun-intonatie` ..
`noun-rolmodel`. Slice row `13,B2,157,noun-intonatie,noun-rolmodel` of `review/ar-b1-b2-batches.csv`. 0 of the 157 were already in
`ar.json`; all 157 are `cefr` B2.
**Sheet names:** made with `npm run ar-slice -- --level b2 --batch 6` (the tool counts B2 batches within the level; `--batch 13` would
slice another batch). A first run before writing confirmed the first and last ids (`noun-intonatie`, `noun-rolmodel`); its empty sheets
were deleted and the tool was run again after the texts were written, so the `ar` column is filled from `ar.json`. Every file is
`review/ar-b2-6-*`.
**Mix:** 109 nouns, 13 verbs, 35 adjectives. **Categories:** 11 `b2-education-research` (intonatie .. practicum), 40 `b2-culture-arts`
(nomineren .. talentvol), 60 `b2-housing-city` (ligging .. stadsrand), 40 `b2-travel-mobility` (knooppunt .. remweg), 6
`b2-relationships-behaviour` (ongehuwd .. rolmodel). All Dutch lemmas are at most 12 letters (19 have 12: improviseren, woordspeling,
animatiefilm, tijdverdrijf, waterleiding, onbewoonbaar, huurcontract, grachtenpand, dichtbevolkt, verloedering, bezichtiging,
vluchtstrook, verkeersader, luchtverkeer, overnachting, weggebruiker, touroperator, avontuurlijk, wereldvreemd).
**State:** 157 rows appended after `noun-semester`, all `reviewed: false`, no `review_source`. No earlier row and no category title
changed. No fit check, blind pass, compare step or DeepL yet.

## Writing rule
Rules 1 to 12 of `review/ar-a2-summary.md`, the A2 writing rule of `review/ar-a2-1.findings.md`, and rules 13 to 18 as settled on
2026-12-19 (`review/ar-b1-b2-rules.md`). Settled owner answers: none of the six changed words (doelstelling, zorgvuldig, motivatie,
vergaderen, werkvloer, stadsdeel) and none of the kept rows (moordenaar, bevallen, plicht, ademen) is in the slice; werkvloer
`مَوْقِعُ الْعَمَل` and stadsdeel `قِسْمٌ مِنَ الْمَدِينَة` are neighbours (bouwplaats, stadswijk). No debt word is in the slice and no
text uses `دَيْن`. None of the open sense questions (aarde, attractie, broodje) is in the slice or used by a text here. No text depends
on a pending G2 to G5 owner row. humaan, zwichten, energiek and valsspelen are not in this slice.

Notes from earlier batches applied: **intonatie** `تَنْغِيم`, **meertalig** `مُتَعَدِّدُ اللُّغَات`, **idioom** `تَعْبِيرٌ اِصْطِلَاحِيّ`,
**leesteken** `عَلَامَةُ تَرْقِيم`, **bijzin** `جُمْلَةٌ فَرْعِيَّة`, **dyslexie** `عُسْرُ الْقِرَاءَة`, **tolken** `تَرْجَمَ شَفَهِيًّا` (all planned in
batch 12); **huisbaas** `مُؤَجِّر`, not `مَالِكُ مَنْزِل`; **stadswijk** not `مِنْطَقَةٌ بَلَدِيَّة` (B1 batch 2 notes); **overnachting** apart from
overnachten and logeren, **busbaan** apart from rijstrook and route, **spoorwegnet** and **wegennet** apart from spoorweg and weg (B1
batch 4 notes).

## New rules
None. Choices that lean on an existing precedent:
- **Definite object instead of a pause-form tanwin object:** afleren `تَخَلَّى عَنِ الْعَادَة`, vertolken `أَدَّى الدَّوْر`, omleiden `حَوَّلَ
  الْمَسَار`, versperren `سَدَّ الطَّرِيق`, inchecken `سَجَّلَ الْوُصُول` (mirror of inloggen `سَجَّلَ الدُّخُول` and afmelden `سَجَّلَ الْخُرُوج`).
- **Verb with a preposition phrase** (rule 8): tuinieren `اِعْتَنَى بِالْحَدِيقَة`, afleren.
- **Verb plus adverb (rule 16):** tolken `تَرْجَمَ شَفَهِيًّا`, pendelen `تَنَقَّلَ يَوْمِيًّا`.
- **Adjectives written as adjectives, not verb phrases:** adjective idafa befaamd `ذَائِعُ الصِّيت`, dichtbevolkt `كَثِيفُ السُّكَّان`, sfeervol
  `جَمِيلُ الْأَجْوَاء`, autoluw `قَلِيلُ السَّيَّارَات`, geestig `حَاضِرُ النُّكْتَة` (as meertalig and hoogopgeleid); `صَالِح` + `لِ` for the
  "fit for" family: leefbaar `صَالِحٌ لِلْعَيْش`, begaanbaar `صَالِحٌ لِلْمُرُور`, onbewoonbaar `غَيْرُ صَالِحٍ لِلسَّكَن`; defective adjective
  in tanwin form (rule 6): vermakelijk `مُسَلٍّ`, autovrij `خَالٍ مِنَ السَّيَّارَات`; one adjective with a pronoun suffix (rule 8 practice):
  vrijstaand `قَائِمٌ بِذَاتِهِ`; one coordinated pair: knus `صَغِيرٌ وَدَافِئ` (= tr şirin ve sıcak).
- **Set phrase with a definite second term (rule 3):** meertalig, dyslexie, kunsthandel `تِجَارَةُ الْأَعْمَالِ الْفَنِّيَّة`, waterleiding
  `شَبَكَةُ الْمِيَاه`, inboedel `مُحْتَوَيَاتُ الْمَنْزِل`, thermostaat `مُنَظِّمُ الْحَرَارَة`, stedeling `سَاكِنُ الْمَدِينَة`, wijkbewoner `سَاكِنُ
  الْحَيّ` (as wijkagent `شُرْطِيُّ الْحَيّ`), verloedering `تَدَهْوُرُ الْحَيّ`, stadsrand `أَطْرَافُ الْمَدِينَة`, borgsom `تَأْمِينُ الْإِيجَار`,
  wegennet, spoorwegnet, spitsuur `سَاعَةُ الذُّرْوَة`, hoogseizoen `مَوْسِمُ الذُّرْوَة`, startbaan `مَدْرَجُ الطَّائِرَات`, vluchtstrook `حَارَةُ
  الطَّوَارِئ`, busbaan `حَارَةُ الْحَافِلَات`, luchtverkeer `حَرَكَةُ الطَّيَرَان`, rijschool `مَدْرَسَةُ تَعْلِيمِ الْقِيَادَة`, rijexamen `اِمْتِحَانُ
  الْقِيَادَة`, weggebruiker `مُسْتَخْدِمُ الطَّرِيق`, remweg `مَسَافَةُ الْكَبْح`, stiefvader `زَوْجُ الْأُمّ`.
- **Plural or collective head** where the Arabic term is plural or the Dutch noun is a mass noun (as onderbouw `صُفُوفٌ دُنْيَا`): songtekst
  `كَلِمَاتُ أُغْنِيَة`, inboedel, hoogbouw `مَبَانٍ شَاهِقَة` (defective plural in tanwin form, rule 6), sanitair `أَدَوَاتٌ صِحِّيَّة`, ongedierte
  `آفَات`, stadsrand.
- **Rule 13 (definite start):** none. vraagprijs keeps the indefinite `سِعْرٌ مَطْلُوب` because an indefinite form exists.
- **Maqsur (rule 7):** bewoning `سُكْنَى`, poppodium `قَاعَةُ مُوسِيقَى`, middenberm `جَزِيرَةٌ وُسْطَى` without tanwin at the end; kraakpand
  `مَبْنًى مُحْتَلّ` has the maqsur first word with its case tanwin (non-final word, rule 4).
- **Families worded alike** (check 4): networks `شَبَكَةُ ...` (wegennet, spoorwegnet, waterleiding); lanes `حَارَةُ ...` (vluchtstrook, busbaan,
  as rijstrook `حَارَةُ سَيْر`); peak `الذُّرْوَة` (spitsuur, hoogseizoen); residents `سَاكِنُ ...` (stedeling, wijkbewoner); driving `الْقِيَادَة`
  (rijschool, rijexamen, as rijbewijs `رُخْصَةُ قِيَادَة`); distances `مَسَافَةُ ...` (loopafstand `مَسَافَةُ مَشْي`, remweg); commuting (pendelen
  `تَنَقَّلَ يَوْمِيًّا`, forens `مُتَنَقِّلٌ يَوْمِيّ`); nominations (nomineren `رَشَّحَ`, nominatie `تَرْشِيح`); cancellations (annulering `إِلْغَاء`,
  afgelasting `إِلْغَاءُ فَعَالِيَّة`); "fit for" (leefbaar, begaanbaar, onbewoonbaar); population (dichtbevolkt `كَثِيفُ السُّكَّان`, overbevolkt
  `مُكْتَظٌّ بِالسُّكَّان`); cars (autovrij `خَالٍ مِنَ السَّيَّارَات`, autoluw `قَلِيلُ السَّيَّارَات`); building (bouwplaats `مَوْقِعُ بِنَاء`, bouwput
  `حُفْرَةُ بِنَاء`); house (woningbrand `حَرِيقُ مَنْزِل`, grachtenpand `مَنْزِلٌ عَلَى قَنَاة`, inboedel `مُحْتَوَيَاتُ الْمَنْزِل`).

## Qualifiers
Every qualifier in this batch is required by a rule, is named by the anchors, or is the sense of the Dutch word itself:
- **Rule 15** (an older A1 or A2 row holds the plain gloss), 7 rows: tolken `تَرْجَمَ شَفَهِيًّا` (vertalen `تَرْجَمَ`), ritueel `شَعِيرَة` (weer
  `طَقْس`; another word, not a qualifier), lekkage `تَسَرُّبُ مِيَاه` (lekken is B1, so also rule 14 below), stadswijk `حَيٌّ حَضَرِيّ` (buurt `حَيّ`),
  elektricien `فَنِّيُّ كَهْرَبَاء` (elektrisch `كَهْرَبَائِيّ`, which is also the everyday word for electrician), borgsom `تَأْمِينُ الْإِيجَار`
  (verzekering B1 holds bare `تَأْمِين`; tr depozito (kira) names the rent), vrijstaand `قَائِمٌ بِذَاتِهِ` (zelfstandig `مُسْتَقِلّ`, apart `مُنْفَصِل`).
  lekkage and borgsom rest on B1 rows, so strictly they are rule 10 rows; they are listed here because the plain gloss is taken.
- **Rule 14** (a verb or noun that would be a vowel-only twin of its pair), 2 rows: lekkage (bare `تَسَرُّب` twins lekken `تَسَرَّبَ`; the noun
  takes the qualifier), versperren `سَدَّ الطَّرِيق` (bare `سَدَّ` twins dijk `سَدّ`).
- **Rule 16** (final adverb keeps tanwin), 2 rows: tolken, pendelen.
- **Rule 18** (sense follows tr where en is wider), 2 rows: afleren `تَخَلَّى عَنِ الْعَادَة` (tr huyundan vazgeçmek, uk відвикати (від звички); en
  to unlearn), gladheid `جَلِيدٌ عَلَى الطُّرُق` (tr buzlanma (yol), uk ожеледиця; en slippery roads).
- **Rule 10 only** (the plain choice is held by a B1 row or blocked, another word taken), 4 rows: creatie `عَمَلٌ إِبْدَاعِيّ` (innovatie
  `اِبْتِكَار`, creativiteit `إِبْدَاع`), bewoning `سُكْنَى` (bare `سَكَن` twins wonen `سَكَنَ`), geestig `حَاضِرُ النُّكْتَة` (schattig `ظَرِيف`),
  omhelzen `حَضَنَ` (knuffelen `عَانَقَ`).
- **Named by the anchors, not a rule:** afgelasting `إِلْغَاءُ فَعَالِيَّة` (en, tr, uk (an event)), verloedering `تَدَهْوُرُ الْحَيّ` (en (of an area),
  uk (району)), oponthoud `تَأَخُّرٌ فِي الطَّرِيق` (tr yolda, uk (в дорозі)), omleiden and versperren (road), stalling `مَوْقِفُ دَرَّاجَات` (en bike
  storage), dakterras `شُرْفَةٌ عَلَى السَّطْح`, gladheid.
- **The sense of the Dutch word itself:** woordspeling, animatiefilm, kunsthandel, noodlanding, zeehaven, rondweg, hoogbouw, woonboot.
- No qualifier outside these. Rows where the qualifier narrows the Dutch word (pattern (d)): lekkage only (the water qualifier leaves out a
  gas leak; required by rules 14 and 15), marked WEAK (b).

## Rows on rules 13 to 18 and rule 10 (15 distinct rows)
- Rule 13: none. Rule 17 (titles): none.
- Rule 14, 2 rows: lekkage, versperren.
- Rule 15, 7 rows: tolken, ritueel, lekkage, stadswijk, elektricien, borgsom, vrijstaand.
- Rule 16, 2 rows: tolken, pendelen.
- Rule 18, 2 rows: afleren, gladheid.
- Rule 10 only, 4 rows: creatie, bewoning, geestig, omhelzen.
- Rows under two rules counted once: tolken (15, 16), lekkage (14, 15).
- Synonym choices where an older row holds the first gloss (writer sheet notes, not rule rows): huishouding `تَدْبِيرٌ مَنْزِلِيّ` (huishouden
  `أَعْمَالُ الْبَيْت`), omheining `سُور` (hek `سِيَاج`), dakterras (balkon `شُرْفَة`), opstopping `اِخْتِنَاقٌ مُرُورِيّ` (file `اِزْدِحَامٌ مُرُورِيّ`),
  omleiding `مَسَارٌ بَدِيل` (omweg `طَرِيقٌ اِلْتِفَافِيّ`), oponthoud (vertraging `تَأْخِير`), luchtverkeer (luchtvaart `طَيَرَان`), knus (warm
  `دَافِئ` inside a phrase), krot `مَسْكَنٌ بَائِس` (woning `مَسْكَن` inside a phrase), taxatie `تَثْمِين` (beoordeling `تَقْيِيم`, kalender `تَقْوِيم`).

## Writer marks (`review/ar-b2-6-writer-fit.csv`: 132 FIT, 25 WEAK)
Same columns as the fit sheet (`id,dutch,pos,category,ar,fit,note`); a reason on each WEAK row and a note on every FIT row. The fit check
gets `review/ar-b2-6-fit-in.csv` with `fit` and `note` blank and must not see the writer sheet. WEAK by part of speech: 21 nouns, 0 verbs,
4 adjectives.
WEAK patterns:
- **(a) No short MSA term, a phrase or a loose rendering (17):** brugklas `أَوَّلُ صَفٍّ ثَانَوِيّ`, deelwoord `اِسْمُ مَفْعُول` (the past participle
  only), inzending `عَمَلٌ مُشَارِك`, anekdote `حِكَايَةٌ طَرِيفَة`, filmhuis `سِينَمَا فَنِّيَّة`, kassucces `نَجَاحٌ جَمَاهِيرِيّ`, sfeervol `جَمِيلُ
  الْأَجْوَاء`, dakkapel `نَافِذَةُ سَقْف`, erfpacht `إِيجَارُ أَرْضٍ طَوِيلُ الْأَمَد`, kraakpand `مَبْنًى مُحْتَلّ`, volkstuin `حَدِيقَةٌ مُسْتَأْجَرَة`,
  knus `صَغِيرٌ وَدَافِئ`, woonerf `شَارِعٌ بِأَوْلَوِيَّةٍ لِلْمُشَاة`, knooppunt `عُقْدَةُ مُوَاصَلَات`, forens `مُتَنَقِّلٌ يَوْمِيّ`, tegenligger `مَرْكَبَةٌ
  مِنَ الِاتِّجَاهِ الْمُقَابِل`, snorfiets `دَرَّاجَةٌ نَارِيَّةٌ بَطِيئَة`.
- **(b) Text chosen to stay apart from an older row (5):** ritueel `شَعِيرَة` (leans to religious rites), lekkage `تَسَرُّبُ مِيَاه`, stadswijk
  `حَيٌّ حَضَرِيّ`, vrijstaand `قَائِمٌ بِذَاتِهِ`, verloedering `تَدَهْوُرُ الْحَيّ` (apart from verval `تَدَهْوُر` in this batch).
- **(c) Second reading (3):** bebouwing `عُمْرَان` ("civilisation, urbanism"), bouwkundig `إِنْشَائِيّ` ("rhetorical, essay-like"), ongedierte
  `آفَات` ("calamities").
- **(d) Qualifier the Dutch word does not carry:** none on its own; lekkage (above) is the one row where a rule-required qualifier narrows.
- **Rule 13:** none.
WEAK rate 15.9 per 100 (batch 12: 21.7, batch 11: 15.9). 17 of the 25 are Dutch housing and traffic concepts with no Arabic counterpart
(brugklas, filmhuis, dakkapel, erfpacht, kraakpand, volkstuin, woonerf, snorfiets, knooppunt, forens, tegenligger) or adjectives with no
one-word form (sfeervol, knus). The 13 verbs are all FIT: each has a common MSA verb or a short fixed object.

## Rows the writer is least sure of (UNVERIFIED: no Arabic reader checked any row)
The 25 WEAK rows, most of all deelwoord, brugklas, kraakpand, volkstuin, woonerf, ongedierte and kassucces. Among the FIT rows:
- second readings in the category's favour: regie `إِخْرَاج` (also "taking out, expulsion"), ligging `مَوْقِع` (also "site, website";
  website holds `مَوْقِعٌ إِلِكْتْرُونِيّ`), ontruiming `إِخْلَاء` (also "evacuation", as tr tahliye), leegstaand `شَاغِر` (also a job vacancy;
  vacature holds `وَظِيفَةٌ شَاغِرَة`), startbaan `مَدْرَجُ الطَّائِرَات` (bare `مَدْرَج` is also "stands"), middenberm `جَزِيرَةٌ وُسْطَى` (also "a
  central island"), avontuurlijk `مُغَامِر` (also the noun "adventurer"), bijgeloof `خُرَافَة` (also "myth, fable"), theatraal `مَسْرَحِيّ`;
- the two rule 18 rows afleren and gladheid (the pivot may read "gave up the habit" and "ice on the roads", which are tr, not en);
- practicum `دَرْسٌ عَمَلِيّ` (en names a lab class), poppodium `قَاعَةُ مُوسِيقَى` (pop not carried), corporatie `جَمْعِيَّةُ إِسْكَان` (social
  housing not carried), vraagprijs `سِعْرٌ مَطْلُوب` (the usual phrase is definite), bouwkundig, folklore `فُولْكْلُور` and cliché `كَلِيشِيه`
  (loanwords; the blind writer may write `تُرَاثٌ شَعْبِيّ` and `عِبَارَةٌ مُبْتَذَلَة`), geestig `حَاضِرُ النُّكْتَة`, omhelzen `حَضَنَ` (knuffelen
  holds `عَانَقَ`, which is closer to "embrace").

## Confusables inside the batch and with older rows (check 5; none is a twin under any key)
- verval `تَدَهْوُر` and verloedering `تَدَهْوُرُ الْحَيّ`: one head, the second term keeps them apart.
- annulering `إِلْغَاء` and afgelasting `إِلْغَاءُ فَعَالِيَّة`; annuleren `أَلْغَى` (B1), opzeggen `أَلْغَى الِاشْتِرَاك`, uitvallen `أُلْغِيَ فَجْأَةً`.
- ligging `مَوْقِع`, bouwplaats `مَوْقِعُ بِنَاء`, werkvloer `مَوْقِعُ الْعَمَل` (B1), website `مَوْقِعٌ إِلِكْتْرُونِيّ`.
- pendelen `تَنَقَّلَ يَوْمِيًّا` and forens `مُتَنَقِّلٌ يَوْمِيّ` (verb and noun of one family, different skeletons).
- spitsuur `سَاعَةُ الذُّرْوَة` and hoogseizoen `مَوْسِمُ الذُّرْوَة`.
- leefbaar `صَالِحٌ لِلْعَيْش`, onbewoonbaar `غَيْرُ صَالِحٍ لِلسَّكَن`, begaanbaar `صَالِحٌ لِلْمُرُور`.
- dichtbevolkt `كَثِيفُ السُّكَّان` and overbevolkt `مُكْتَظٌّ بِالسُّكَّان`; druk `مُزْدَحِم`.
- opstopping `اِخْتِنَاقٌ مُرُورِيّ`, file `اِزْدِحَامٌ مُرُورِيّ`, drukte `اِزْدِحَام`.
- omleiding `مَسَارٌ بَدِيل`, omleiden `حَوَّلَ الْمَسَار`, omweg `طَرِيقٌ اِلْتِفَافِيّ`, route `مَسَار`.
- vluchtstrook `حَارَةُ الطَّوَارِئ`, busbaan `حَارَةُ الْحَافِلَات`, rijstrook `حَارَةُ سَيْر`.
- stadswijk `حَيٌّ حَضَرِيّ`, wijkbewoner `سَاكِنُ الْحَيّ`, buurt `حَيّ`, wijk `مِنْطَقَةٌ سَكَنِيَّة`, stadsdeel `قِسْمٌ مِنَ الْمَدِينَة`,
  stadsrand `أَطْرَافُ الْمَدِينَة`, buitenwijk `ضَاحِيَة`.
- creatie `عَمَلٌ إِبْدَاعِيّ`, inzending `عَمَلٌ مُشَارِك`, kunstwerk `عَمَلٌ فَنِّيّ`.
- anekdote `حِكَايَةٌ طَرِيفَة`, sprookje `حِكَايَةٌ خُرَافِيَّة` (B1), bijgeloof `خُرَافَة`, mythe `أُسْطُورَة`.
- animatiefilm `فِيلْمُ رُسُومٍ مُتَحَرِّكَة` and tekenfilm `فِيلْمٌ كَرْتُونِيّ`; filmhuis `سِينَمَا فَنِّيَّة` and bioscoop `سِينَمَا`.
- tolken `تَرْجَمَ شَفَهِيًّا`, vertalen `تَرْجَمَ`, tolk `مُتَرْجِمٌ فَوْرِيّ`.
- inchecken `سَجَّلَ الْوُصُول`, inloggen `سَجَّلَ الدُّخُول`, afmelden `سَجَّلَ الْخُرُوج`.
- omhelzen `حَضَنَ` and knuffelen `عَانَقَ`.
- tijdverdrijf `تَسْلِيَة`, vermakelijk `مُسَلٍّ`, hobby `هِوَايَة`.
- ongehuwd `غَيْرُ مُتَزَوِّج`, getrouwd `مُتَزَوِّج`, gehuwd `مُتَأَهِّل`, vrijgezel `أَعْزَب`, alleenstaand.
- huisbaas `مُؤَجِّر`, huurder `مُسْتَأْجِر`, huiseigenaar `مَالِكُ مَنْزِل`; huurcontract `عَقْدُ إِيجَار`, erfpacht `إِيجَارُ أَرْضٍ طَوِيلُ الْأَمَد`,
  borgsom `تَأْمِينُ الْإِيجَار`.

## Sensitive words (check 6)
kraakpand `مَبْنًى مُحْتَلّ` (`مُحْتَلّ` also carries the military "occupied"; in the housing category it reads as a squatted building),
ongedierte, krot, verloedering, spiritueel, bijgeloof, ritueel: neutral MSA terms for neutral Dutch words. None offensive. No owner row
from the writer.

## Notes for later batches (B2)
- Taken here, so a later word needs another text: `تَنْغِيم`, `رَشَّحَ`, `تَرْشِيح`, `تُرَاث`, `شَعِيرَة`, `إِخْرَاج`, `بَصَرِيّ`, `أُسْطُورَة`,
  `اِرْتَجَلَ`, `فُولْكْلُور`, `مُونُولُوج`, `مُسَلٍّ`, `مَهِيب`, `حَبْكَة`, `هَزْلِيّ`, `مُعَبِّر`, `كَلِيشِيه`, `نَاقِد`, `مَسْرَحِيّ`, `رُوحَانِيّ`,
  `مُتَنَاغِم`, `صَمَّمَ`, `جَمَالِيّ`, `خُرَافَة`, `تَزْيِينِيّ`, `أَيْقُونِيّ`, `اِحْتِفَالِيّ`, `تَسْلِيَة`, `مَوْهُوب`, `مَوْقِع`, `عُمْرَان`, `سُكْنَى`,
  `تَدَهْوُر`, `هَدْم`, `مُجَاوِر`, `سُور`, `إِنْشَائِيّ`, `جَمَّلَ`, `آفَات`, `سَبَّاك`, `فَسِيح`, `تَثْمِين`, `مُؤَجِّر`, `إِخْلَاء`, `مُتَهَالِك`, `شَاغِر`,
  `مُعَايَنَة`, `إِلْغَاء`, `مَبِيت`, `مُغَامِر`, `خَلَّاب`, `حَضَنَ`, `قُدْوَة`.
- Planned neighbours (next batch, relationships): **stiefmoeder** `زَوْجَةُ الْأَب` (free), **stiefzoon** and **stiefdochter** `رَبِيب` / `رَبِيبَة`
  (free); **omarmen** ("to embrace (an idea)"): bare `تَبَنَّى` is the exact text of adopteren, `اِحْتَضَنَ` is free; **rolverdeling** `تَوْزِيعُ
  الْأَدْوَار` is free (vertolken holds `أَدَّى الدَّوْر`); **onnozel** must not take `سَاذَج` (naïef); **misstap** `زَلَّة` is free; **aanzoek**
  `عَرْضُ زَوَاج` is free; **pestkop** `مُتَسَلِّط` is free.
- Free and named here (exact, vowel-only and strict key): `طُرْفَة`, `تُرَاثٌ شَعْبِيّ`, `شَكَّلَ` (first reads "to form (a group)"), `اِحْتَضَنَ`.
- Checked and blocked, for every later word: bare `طَقْس` (weer), `اِبْتِكَار` (innovatie), bare `سَكَن` (twin of wonen `سَكَنَ`), bare `تَسَرُّب`
  (twin of lekken `تَسَرَّبَ`), `مُنْفَصِل` (apart), `كَهْرَبَائِيّ` (elektrisch), bare `تَأْمِين` (verzekering), `ظَرِيف` (schattig), `عَانَقَ`
  (knuffelen), `دَافِئ` (warm), bare `سَدَّ` (twin of dijk `سَدّ`), `تَبَنَّى` (adopteren), `مُسْتَقِلّ` (zelfstandig).

## Files for the next steps (all in `review/`)
- `ar-b2-6-fit-in.csv` (`id,dutch,pos,category,ar,fit,note`, answer columns blank): the second editor's fit check.
- `ar-b2-6-blind-pivot-in.csv` (`id,dutch,pos,ar,en_back`) and `ar-b2-6-blind-nl-in.csv` (`id,dutch,pos,ar_blind_nl,article_guess`):
  the blind sheets, 157 rows each, answer columns blank. Agent wording: as recorded in `review/ar-b1-2.findings.md`. 109 nouns for the
  article check.
- `ar-b2-6-writer-fit.csv`: the writer's marks; never copied into a scratch folder.

## Checks (writer step)
`npm run typecheck` clean; `npm test`: 564 tests, 563 pass, 0 fail, 1 skipped; `npm run validate`: content and audio valid
(`ar B1: 1164 translated, 0 reviewed (0 by round trip) / 1164 words`, `ar B2: 942 translated, 0 reviewed (0 by round trip) / 1572
words`, 5 `ar` vowel-only warnings, the same 5 as on `main`: bakken/brood, werken/werk, les/studeren, helpen/onderarm,
symptoom/breedte; none new). A pre-write script outside the repository compared every new text with all 3,345 earlier `ar` words and
68 titles and with the other new texts (exact, vowel-only, and the stricter key that also folds hamza forms, `ى`/`ي` and `ة`/`ه`). A probe
run on bare candidates before the write ruled out `طَقْس` (weer), `اِبْتِكَار` (innovatie), `سَكَن` (vowel-only, wonen), `تَسَرُّب` (vowel-only,
lekken), `مُنْفَصِل` (apart), `كَهْرَبَائِيّ` (elektrisch), `تَأْمِين` (verzekering), `ظَرِيف` (schattig), `عَانَقَ` (knuffelen), `دَافِئ` (warm),
`سَدَّ` (vowel-only, dijk). The final run on the 157 texts: 0 exact, 0 vowel-only, 0 strict-key pairs. Every new text is NFC, without
tatweel or bidirectional controls, and only Arabic letters, marks and spaces; a second script checked the row order against the slice and
that every letter carries a mark except long vowels, `ة`, `آ`, `ى`, a sun-letter lam after the article (also after `لِ`) and the pausal last
letter, and that every non-final word of a phrase ends in its case vowel or is a particle or ends in a long vowel. Final tanwin only on the
two rule 16 adverbs and one rule 6 defective (`مُسَلٍّ`; the defectives `خَالٍ` and `مَبَانٍ` are non-final). `validate-blind-pass` on the writer sheet
against `fit-in.csv`: valid (157 rows). The ar text in `fit-in`, `writer-fit` and `blind-pivot-in` equals `ar.json` on all 157 rows; none of
the 157 rows has `reviewed: true` or a `review_source`. DeepL: not read (`DEEPL_API_KEY` not set; advisory only).

## Not done here
No import, no `reviewed` or `review_source` change, no earlier `ar` row or title changed; `manifest.json`, `release/**`, `scripts/**`,
`data/words*.json`, `data/annotations.json` and the other translation files untouched; `ar` stays excluded. Bookkeeping: the batch 12
row (PR #223) and the batch 12 owner rows of group G5 (3 + 3 so far) added to `review/ar-b1-b2-summary.md`.

## Agent instructions used and validation of the three outputs (PM)
Same wording and layout as batch 2 (recorded under "Agent instructions used" in `review/ar-b1-2.findings.md`), with the file prefix `ar-b2-6`; scratch folders `/tmp/ar-b2-6/{fit,blind-pivot,blind-nl}/` outside the repository, one input sheet each. The three agents were told to write their output once, complete; every output was validated only after its agent had handed back. The blind Dutch agent was told to leave `article_guess` empty for verbs and adjectives (48 empty, 77 de, 32 het). `validate-blind-pass`: blind pivot valid (157 rows); blind Dutch valid (157 rows); fit check valid (157 rows) on a copy with the `note` column emptied (`--answers fit`). Fit check: 148 FIT, 9 WEAK (deelwoord, inzending, poppodium, bijgeloof, omheining, dakkapel, kraakpand, knus, gladheid), 0 WRONG; only the 9 WEAK rows have a note. The fit reader saw no other file, so its suggested texts (for example سِيَاج for omheining) must be checked against ar.json in the compare step. Outputs copied unchanged into `review/` before any comparison.

# Compare step (batch 13 = ar B2 batch 6, 2026-12-19)

**Inputs** (committed in b257274 before any comparison; validated by the PM step, see above): `review/ar-b2-6-blind-pivot-out.csv`
(sonnet), `review/ar-b2-6-blind-nl-out.csv` (sonnet, with `article_guess`; empty for the 48 verbs and adjectives),
`review/ar-b2-6-fit-out.csv` (second editor, strongest model, writer marks blanked: 148 FIT, 9 WEAK, 0 WRONG), writer marks
`review/ar-b2-6-writer-fit.csv` (132 FIT, 25 WEAK). Compare editor: a new agent that wrote neither the batch nor the fit check.
**Outputs:** result sheet `review/ar-b2-6-result.csv`, `review/ar-b2-6.findings.csv` (one row per word, `verdict` OK / WEAK / WRONG /
UNSURE; `severity` `unsure` for UNSURE, `style` for WEAK, blank for OK), owner sheet `review/ar-b2-6-owner.csv`, spot check
`review/ar-b2-6-spot-check.csv`. `precheck` in the result sheet is the second editor's fit mark.
**DeepL: not run** (`DEEPL_API_KEY` not set); `deepl` / `deepl_same` are blank, so every finding row goes to the owner.
**Collision check:** every suggested text and every blind Dutch text was compared with all 3,502 `ar` rows and 68 titles (exact,
vowel-only, and the stricter key that also folds hamza forms, `ى`/`ي` and `ة`/`ه`) by a scratch script outside the repository. Later words
were searched in the word list (lemma and en) before any sense call: no dakraam, evacuatie, concertzaal, voltooid deelwoord or
participium, and no later B2 word for cosy, pop, venue, junction, fence, squat or superstition.

## Counts
- **Pivot pass** (our Arabic back to English, against en and tr): 156 match, 1 close, 0 mismatch. Close: knooppunt ("transport hub";
  en interchange (junction), tr otoyol kavşağı). A reading that equals tr counts as match: afleren and gladheid (rule 18 rows),
  ontruiming ("evacuation"; tr tahliye also names eviction), omleiding, vluchtstrook, stalling, omhelzen ("to hug" = kucaklamak).
  knus: the pivot read the old text ("small and cosy").
- **Blind Dutch pass** (the blind writer's Arabic against ours): 86 match, 71 close, 0 mismatch. Match includes a missing hamzat
  al-wasl vowel (6), a spelling variant (tolken `شَفَوِيًّا`), a definite form (nachtleven, loopafstand, middenberm, and vraagprijs, whose
  indefinite stays under rule 13) and `لِ` for the idafa (stalling). Close: **18 rows where the blind text is held by another row**: exact
  text of afwennen (afleren), stage (practicum), weer (ritueel), creativiteit (creatie), beroemd (befaamd), hek (omheining), beoordeling
  (taxatie), apart (vrijstaand), elektrisch (elektricien), verzekering (borgsom), annulering (afgelasting), vertraging (oponthoud),
  schattig (geestig), knuffelen (omhelzen); a vowel-only twin of wonen (bewoning `سَكَن`), lekken (lekkage `تَسَرُّب`), dijk (versperren
  `سَدَّ`), drukte (opstopping `اِزْدِحَام`). 1 other kind of the same word (deelwoord: the active participle `اسْمُ الْفَاعِل`); 1 the
  applied text (knus, without the conjunction); 1 that carries pop (poppodium); 50 synonyms, bare heads or near phrases.
- **Article check** (109 nouns, 109 guesses: 77 de, 32 het): every stored article was looked up in the Woordenlijst (Taalunie,
  `woordenlijst.org`, one query per word): all 109 are accepted there, and **all 109 guesses equal the stored article: 0
  disagreements**, so no article owner row. **Two accepted articles** in the Woordenlijst: plot (m/o for the story sense
  "verwikkeling"; stored de = guess). krot has two lemmas there (m/v "mud", o "hovel"); the hovel sense is het only, stored het. No
  other noun of the batch has two articles there.
- **Close/close rows (1):** knooppunt, with a finding (owner row, below). No close/close row was decided as OK here.
- **Verdicts (findings sheet):** 149 OK, 5 WEAK (deelwoord, inzending, dakkapel, kraakpand, bijgeloof), 0 WRONG, 3 UNSURE (knus,
  poppodium, knooppunt). Result sheet: 154 `OK`, 3 `owner`.
- **Three readers (ADR-019):** `npm run three-readers -- --lang ar --result review/ar-b2-6-result.csv --findings
  review/ar-b2-6.findings.csv --deepl <header-only file id,lang,dutch,mt> --dry-run`: 0 with a reading, 0 eligible, **0 released**, 3 held
  (class: poppodium, knus, knooppunt). Released ids: none.

## Fixes applied to `data/translations/ar.json` (1 row, `reviewed` left `false`)
| id | was | now | the two readers |
|---|---|---|---|
| adj-knus | صَغِيرٌ وَدَافِئ | دَافِئٌ وَمُرِيح | second editor (WEAK: "small" is not in knus; suggests دَافِئٌ وَمُرِيح) and the blind Dutch writer (wrote دَافِئٌ مُرِيح, the same two words without the conjunction); the writer marked ours WEAK too |

The text: no other ar row or title shares its letters under any key (warm `دَافِئ` and comfortabel `مُرِيح` are single-word rows,
gezellig is `حَمِيمِيّ`, gezelligheid `أُلْفَة`); NFC, fully vowelled, case tanwin on the non-final word (rule 4), pause form on the last
(rule 2); adjective, category unchanged. en snug and tr şirin ve sıcak ("lovely and warm") do not name "small", so rule 18 does not hold
the old text. `npm run validate` after the change: same 5 vowel-only warnings. It stays an owner row ("accept the fix"): the pivot read
the old text, as afraden in batch 6.

Considered and **not applied** although two readers agree:
- **omheining** `سُور` (second editor and blind Dutch both name `سِيَاج`): exact text of noun-hek (A2); uniqueness. Pivot "fence" (= en). OK.
- **gladheid** `جَلِيدٌ عَلَى الطُّرُق` (second editor WEAK, over-narrow; the blind Dutch writer wrote `انْزِلَاقِيَّةُ الطَّرِيق`, "slipperiness"):
  the two texts differ, tr buzlanma (yol) and uk ожеледиця name ice (rule 18, as opdoen in batch 12), and glad (B1) holds `زَلِق`. OK.
- **poppodium** `قَاعَةُ مُوسِيقَى` (second editor `قَاعَةُ حَفَلَاتِ الْبُوب`, blind Dutch `مَسْرَحُ حَفَلَاتِ الْبُوب`): one second term, two head words,
  so no shared text (as opvang in B1 batch 3). tr konser salonu (pop) names pop (rule 18). Owner row, recommended change to the editor's
  text (free under every key; popmuziek is `مُوسِيقَى الْبُوب`, zaal bare `قَاعَة`).
- **deelwoord** `اِسْمُ مَفْعُول` (writer and second editor agree: past participle only): the editor names `صِيغَةُ الْفَاعِلِ أَوِ الْمَفْعُول`,
  the blind writer the other participle `اسْمُ الْفَاعِل`; no shared text, and the pivot read "participle" (= en), as nakijken in B1 batch 3.
  WEAK, optional `اِسْمُ الْفَاعِلِ أَوِ الْمَفْعُول` (the dictionary gloss, free).
- **dakkapel**, **kraakpand**, **inzending** (writer and second editor WEAK each): no second reader names the editor's text (the blind
  writer wrote a roof window, ours exactly, and bare `مُشَارَكَة`), and the pivot read each as en ("dormer window", "squatted building",
  "entry (submitted work)"). WEAK, optional.
- **knooppunt** (pivot and blind Dutch agree that ours reads as a hub, not a road junction): no shared text (blind `مُلْتَقًى`). Owner row,
  recommended keep.

## The second editor's claims, checked
The fit reader saw no other file; its notes were checked against `ar.json`, the word list and the anchors:
- Suggested texts free under every key: `صِيغَةُ الْفَاعِلِ أَوِ الْمَفْعُول`, `عَمَلٌ مُقَدَّمٌ لِلْمُسَابَقَة`, `مُشَارَكَةٌ مُقَدَّمَة`, `قَاعَةُ حَفَلَاتِ
  الْبُوب`, `اِعْتِقَادٌ خُرَافِيّ`, `تَطَيُّر`, `نَافِذَةٌ بَارِزَةٌ مِنَ السَّقْف`, `مَبْنًى يَسْكُنُهُ وَاضِعُو الْيَد`, `دَافِئٌ وَمُرِيح` (applied),
  `اِنْزِلَاقُ الطُّرُق`, `طُرُقٌ زَلِقَة`. **Blocked:** `سِيَاج` (omheining) is the exact text of noun-hek.
- omheining "سُور is mainly a wall": the pivot read "fence"; tr çevre çiti and en fence (enclosure) name an enclosure, which `سُور` is. OK.
- gladheid "over-narrow": the narrow sense is the one tr and uk name (rule 18); `طُرُقٌ زَلِقَة` would also echo glad `زَلِق`. OK.
- bijgeloof "close to mythe": `خُرَافَة` and `أُسْطُورَة` are different words; the pivot read "superstition" and the blind writer wrote ours. WEAK,
  optional.
- kraakpand "military occupation": true of `مُحْتَلّ` (the writer said the same, check 6); the editor's text is a relative clause in legal
  wording, and the other two readers read or wrote ours. WEAK, optional.
- deelwoord "or keep if the level means only the past participle": en and tr are generic; no later word needs the other participle. WEAK.

## How the readers were weighed
- Writer vs second editor: both FIT 128, both WEAK 5 (deelwoord, inzending, dakkapel, kraakpand, knus), writer only 20, second editor only 4.
- Both WEAK (5): knus fixed (UNSURE, owner "accept the fix"); the other 4 WEAK (above).
- Second editor only (4): poppodium UNSURE (owner), bijgeloof WEAK, omheining and gladheid OK (above).
- Writer only (20): knooppunt UNSURE (owner row, close/close). The other 19 OK (brugklas, ritueel, anekdote, filmhuis, kassucces,
  bebouwing, lekkage, bouwkundig, ongedierte, sfeervol, stadswijk, vrijstaand, verloedering, erfpacht, volkstuin, woonerf, forens,
  tegenligger, snorfiets): the second editor marked them FIT and the pivot read each as en or tr; where the blind writer wrote another
  text it is held by another row (ritueel, lekkage, vrijstaand) or no second reader names it.
- Writer's least-sure FIT rows: regie, ligging, leegstaand, startbaan, middenberm, avontuurlijk, theatraal, afleren, practicum,
  corporatie, vraagprijs, folklore, cliché, geestig and omhelzen were read as en or tr by the pivot; ontruiming read "evacuation" (= tr
  tahliye; evacueren holds the verb `أَخْلَى`, not a twin, and the blind writer wrote `إِخْلَاء` too). OK.
- Confusables (check 5): knus `دَافِئٌ وَمُرِيح` next to warm `دَافِئ`, comfortabel `مُرِيح` and gezellig `حَمِيمِيّ` (different levels; no twin);
  the rest as listed in the writer step. None is a twin under any key.
- Sensitive words (check 6): kraakpand (`مُحْتَلّ`, WEAK above); ongedierte, krot, verloedering, spiritueel, bijgeloof, ritueel neutral.

## Owner rows (`review/ar-b2-6-owner.csv`, 3 lines; tier in the question)
- **Tier 1, must read (1):** poppodium (suggested, not applied: "music hall" -> "pop concert hall").
- **Tier 2, accept unless he objects (2):** knus (applied fix "warm and comfortable"), knooppunt (keep "transport hub").
- **Tier 3, skip:** not listed: the 5 WEAK rows (optional suggestions in the findings sheet) and the rule rows of the writer step.
- No priority guide here: it is written once per owner-sheet group (G5 = batches 11 to 13) by the business analyst.

## Spot check (ADR-019) and native read
- **Draw:** `npm run spot-check -- draw --lang ar --seed 20261219 --result review/ar-b2-6-result.csv`: pool 154 (`OK` rows), 0 released,
  the tally does not force 50. Seed form copied from batch 12 (the date; batch 13 runs on 2026-12-19, so the same seed).
- **Sheet** `review/ar-b2-6-spot-check.csv`: 20 initial and 30 extension rows with en, our Arabic, the pivot reading and the blind Dutch
  Arabic; DeepL not read. Initial 20: pendelen, stadsrand, corporatie, verval, bebouwing, bouwput, bewoning, wegennet, weggebruiker,
  befaamd, noodlanding, nachtleven, ontruiming, pittoresk, ceremonieel, verkeersader, leefbaar, nominatie, talentvol, tijdverdrijf.
- **Rule:** 0 errors pass; 1 error adds the 30; 2 or more in the 20 fail. The read needs someone who reads Arabic; none is named.

## Notes for later batches (B2)
- Free and named here (exact, vowel-only and strict key): `قَاعَةُ حَفَلَاتِ الْبُوب`, `اِسْمُ الْفَاعِلِ أَوِ الْمَفْعُول`, `مُشَارَكَةٌ مُقَدَّمَة`,
  `نَافِذَةٌ بَارِزَةٌ مِنَ السَّقْف`, `اِعْتِقَادٌ خُرَافِيّ`, `تَطَيُّر`, `عُقْدَةُ طُرُق`, `مُلْتَقًى`, `تَوْرِيَة`, `نَادِرَة`, `تَعْبِيرِيّ`, `رَمْزِيّ`,
  `زُخْرُفِيّ`, `مُكْتَظّ`, bare `حَوَّلَ`, `إِخْلَاءُ الْمَسْكَن`.
- Taken or blocked (checked here): `دَافِئٌ وَمُرِيح` (knus), `سِيَاج` (hek), `أَقْلَعَ عَنْ عَادَة` (afwennen), `تَدْرِيبٌ عَمَلِيّ` (stage), `إِبْدَاع`
  (creativiteit), `مَشْهُور` (beroemd), `تَقْيِيم` (beoordeling), `تَأْخِير` (vertraging), `اِزْدِحَام` (drukte), `زَلِق` (glad).

## Not done here
No import (`import-roundtrip` / `import-review`), no `reviewed` or `review_source` change; in `ar.json` only the knus text changed;
`manifest.json`, `release/**`, `scripts/**`, `data/words*.json`, `data/annotations.json` and the other translation files untouched; `ar`
stays excluded.

## How long the owner needs
3 lines (1 to read, 2 to accept): about 3 minutes. The 20-word native read: about 20 minutes, 30 more only after one error; it needs
someone who reads Arabic.
