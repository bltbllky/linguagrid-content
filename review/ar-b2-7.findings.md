# ar B2 batch 7 (run plan batch 14, 2026-12-19): writer step

**Words:** 157 B2 words, positions 943 to 1099 of the B2 words in file order of `data/words-own.json`: `noun-bewonderaar` ..
`verb-wanhopen`. Slice row `14,B2,157,noun-bewonderaar,verb-wanhopen` of `review/ar-b1-b2-batches.csv`. 0 of the 157 were already in
`ar.json`; all 157 are `cefr` B2.
**Sheet names:** made with `npm run ar-slice -- --level b2 --batch 7` (the tool counts B2 batches within the level; `--batch 14` would
slice another batch). A first run before writing confirmed the first and last ids (`noun-bewonderaar`, `verb-wanhopen`); its empty sheets
were deleted and the tool was run again after the texts were written, so the `ar` column is filled from `ar.json`. Every file is
`review/ar-b2-7-*`. No `--add-language` and no `--allow-partial`.
**Mix:** 60 nouns, 33 verbs, 64 adjectives. **Categories:** 144 `b2-relationships-behaviour` (bewonderaar .. ophemelen), 13
`b2-feelings-attitudes` (hechten .. wanhopen). All Dutch lemmas are at most 12 letters (16 have 12: bespreekbaar, schaamteloos,
kinderachtig, afstandelijk, meedogenloos, oppervlakkig, grootbrengen, gastvrijheid, aanmoediging, lastigvallen, vijandigheid,
schijnheilig, karaktertrek, stiefdochter, lichaamstaal, rolverdeling).
**State:** 157 rows appended after `noun-rolmodel`, all `reviewed: false`, no `review_source`. No earlier row and no category title
changed. No fit check, blind pass, compare step or DeepL yet.

## Writing rule
Rules 1 to 12 of `review/ar-a2-summary.md`, the A2 writing rule of `review/ar-a2-1.findings.md`, and rules 13 to 18 as settled on
2026-12-19 (`review/ar-b1-b2-rules.md`). Settled owner answers: none of the six changed words and none of the kept rows (moordenaar,
bevallen, plicht, ademen) is in the slice. No debt word is in the slice and no text uses `دَيْن`. None of the open sense questions
(aarde, attractie, broodje) is in the slice or used by a text here. No text depends on a pending G2 to G5 owner row: nuchterheid
`رَجَاحَةُ الْعَقْل` does not lean on the open nuchter row (B1 batch 6, `رَزِين`), and no text uses `جَرِيء` (stoer, open B1 batch 5 row).

Notes from earlier batches applied:
- **humaan** does not take `إِنْسَانِيّ` (humanitair, batch 10 note): `رَحِيم`.
- **onnozel** does not take `سَاذَج` (naïef): `مُغَفَّل`.
- **valsspelen** takes bare `غَشَّ` (kept free in batch 12); **vreemdgaan** takes another verb: `خَانَ شَرِيكَهُ`.
- **energiek** `مُفْعَمٌ بِالطَّاقَة` (planned in batch 11).
- Planned in batch 13 and used: **stiefmoeder** `زَوْجَةُ الْأَب`, **stiefzoon** `رَبِيب`, **stiefdochter** `رَبِيبَة`, **misstap** `زَلَّة`,
  **aanzoek** `عَرْضُ زَوَاج`, **rolverdeling** `تَوْزِيعُ الْأَدْوَار`.
- **pestkop**: batch 13 named `مُتَسَلِّط` as free; this batch takes `مُتَنَمِّر` instead (the agent noun of pesten `تَنَمَّرَ عَلَى`, "bully";
  `مُتَسَلِّط` reads "domineering"). Both are free under every key; `مُتَسَلِّط` stays free.
- **omarmen** and **zwichten** are not in this slice; `اِحْتَضَنَ` and `اِسْتَسْلَمَ` stay free (berusten takes `تَقَبَّلَ الْوَاقِع`, not `اِسْتَسْلَمَ`).
- **schoonzus** sits next to zwager `أَخُو الزَّوْجِ أَوِ الزَّوْجَة` (B1 batch 5 note): mirror `أُخْتُ الزَّوْجِ أَوِ الزَّوْجَة`.
- **schaamteloos** sits next to schaamte `خَجَل` and verlegen `خَجُول` (B1 batch 6 note): `عَدِيمُ الْحَيَاء`.

Later B2 words were searched in the word list (lemma and en) before each sense call: ongekend (unprecedented), humeur (mood), kwellen (to
torment), chagrijnig (grumpy), huiverig (wary), mededogen (compassion), zorgeloos (carefree), blijdschap (joy), afschuw (horror), wrevel
(resentment), mompelen (to mumble), discutabel (debatable), dwarsbomen (to thwart), hulpeloos (helpless), zwichten, omarmen. Texts were
chosen so that each of these keeps its first gloss free (below, notes for later batches).

## New rules
None. Choices that lean on an existing precedent:
- **Definite object instead of a pause-form tanwin object:** bemoedigen `رَفَعَ الْمَعْنَوِيَّات`, sussen `هَدَّأَ الْخَوَاطِر`, goedmaken `أَصْلَحَ
  الْخَطَأ`, beschamen `خَيَّبَ الظَّنّ`, berusten `تَقَبَّلَ الْوَاقِع`. Pause-form object (rule 5) where the object is indefinite by sense:
  bevoordelen `مَنَحَ أَفْضَلِيَّة`, hechten `أَوْلَى أَهَمِّيَّة`.
- **Verb with its governed preposition (rule 8):** bespotten `اِسْتَهْزَأَ بِ`, opofferen `ضَحَّى بِ`, voorliegen `كَذَبَ عَلَى`, openstaan
  `اِنْفَتَحَ عَلَى`, toewensen `تَمَنَّى لِ`, ontraden `ثَنَى عَنْ`, betreuren `أَسِفَ لِ`; with a preposition phrase: uitpraten `حَلَّ بِالْحِوَار`,
  napraten `رَدَّدَ كَالْبَبَّغَاء`, ophemelen `بَالَغَ فِي الْمَدْح`; object with a pronoun suffix: vreemdgaan `خَانَ شَرِيكَهُ`.
- **Verb plus adverb (rule 16):** treiteren `ضَايَقَ عَمْدًا`.
- **Adjectives written as adjectives, not verb phrases:** adjective idafa schaamteloos `عَدِيمُ الْحَيَاء`, meedogenloos `عَدِيمُ الرَّحْمَة`,
  ongevoelig `عَدِيمُ الْإِحْسَاس`, bekrompen `ضَيِّقُ الْأُفُق`, gemoedelijk `طَيِّبُ الْمَعْشَر`, welwillend `حَسَنُ النِّيَّة`, argeloos `سَلِيمُ
  النِّيَّة`, ongeduldig `نَافِدُ الصَّبْر`, driftig `حَادُّ الطَّبْع`, opvliegend `سَرِيعُ الْغَضَب`, standvastig `ثَابِتُ الْعَزْم`, laconiek `رَابِطُ
  الْجَأْش`, afstandelijk `بَارِدُ الْمُعَامَلَة`, behoedzaam `شَدِيدُ الْحَذَر`, schijnheilig `ذُو وَجْهَيْن`; negation with `غَيْرُ` (as ongehuwd):
  ontrouw, onwaardig, onmenselijk, respectloos, onaardig, achteloos, afzijdig, belangeloos; with a pronoun suffix (as vrijstaand): eigenwijs
  `مُعْتَدٌّ بِرَأْيِهِ`, ijdel `مُعْجَبٌ بِنَفْسِهِ`; "fit for" (as leefbaar): bespreekbaar `قَابِلٌ لِلنِّقَاش`; defective in tanwin form (rule 6):
  nonchalant `لَا مُبَالٍ` (final), attent `مُرَاعٍ لِلْآخَرِين` (non-final).
- **Set phrase with a definite second term (rule 3):** stiefmoeder, onwil `عَدَمُ الرَّغْبَة`, gastvrijheid `كَرَمُ الضِّيَافَة`, levensloop
  `مَسِيرَةُ الْحَيَاة`, lichaamstaal `لُغَةُ الْجَسَد`, rolverdeling, schoonzus (mirror of zwager).
- **Rule 13 (definite start):** none.
- **Plural head:** temperament `طِبَاع` (bare `طَبْع` is blocked, below).
- **Loanword:** charisma `كَارِيزْمَا` (as folklore `فُولْكْلُور`).
- **Families worded alike** (check 4): step-family (stiefmoeder `زَوْجَةُ الْأَب` as stiefvader `زَوْجُ الْأُمّ`; stiefzoon `رَبِيب`,
  stiefdochter `رَبِيبَة`); in-laws (schoonzus as zwager); -schap nouns (moederschap `أُمُومَة`, vaderschap `أُبُوَّة`, ouderschap `وَالِدِيَّة`);
  "without" adjectives `عَدِيمُ ...` (schaamteloos, meedogenloos, ongevoelig); intention `... النِّيَّة` (welwillend `حَسَنُ`, argeloos `سَلِيمُ`);
  temper `... الطَّبْع` / `الْغَضَب` (driftig, opvliegend); respect (respectvol `مُحْتَرِم`, respectloos `غَيْرُ مُحْتَرِم`); cheating (valsspelen
  `غَشَّ`, vreemdgaan `خَانَ شَرِيكَهُ`, overspel `خِيَانَةٌ زَوْجِيَّة`, ontrouw `غَيْرُ وَفِيّ`); hypocrisy (huichelaar `مُنَافِق`, schijnheilig
  `ذُو وَجْهَيْن`); favouring (bevoordelen `مَنَحَ أَفْضَلِيَّة`, voortrekken `حَابَى`); bothering (lastigvallen `ضَايَقَ`, treiteren `ضَايَقَ عَمْدًا`,
  pestkop `مُتَنَمِّر`).

## Qualifiers
Every qualifier in this batch is required by a rule, is named by the anchors, or is the sense of the Dutch word itself:
- **Rule 15** (an A1 or A2 row holds the plain gloss), 6 rows: voorliegen `كَذَبَ عَلَى` (liegen `كَذَبَ`), toewensen `تَمَنَّى لِ` (wensen
  `تَمَنَّى`), verkering `عَلَاقَةٌ عَاطِفِيَّة` (relatie `عَلَاقَة`), behoedzaam `شَدِيدُ الْحَذَر` (bare `حَذِر` is a vowel-only twin of waarschuwen
  `حَذَّرَ`; voorzichtig holds `مُحْتَاط`), temperament `طِبَاع` (bare `طَبْع` twins printen `طَبَعَ`; another form, not a qualifier), afkeer `بُغْض`
  (bare `كُرْه` twins haten `كَرِهَ`; another word). In voorliegen and toewensen the preposition is the "to someone" of en and tr.
- **Rule 14 form** (the verb takes a complement where the bare verb is a vowel-only twin), 1 row: sussen `هَدَّأَ الْخَوَاطِر` (bare `هَدَّأَ` twins
  kalmeren `هَدَأَ`, a B1 verb, so strictly rule 10 with the rule 14 form).
- **Rule 16** (final adverb keeps tanwin), 1 row: treiteren.
- **Rule 18** (sense follows tr where en is wider or names another side), 4 rows: stug `عَابِس` (tr asık suratlı, uk похмурий), kordaat `جَسُور`
  (tr yürekli, uk сміливий (рішучий)), laconiek `رَابِطُ الْجَأْش` (tr istifini bozmayan, uk незворушний; en laconic), sentiment `مِزَاجٌ عَامّ` (tr
  duygu durumu (kamuoyu), uk настрої (суспільні)).
- **Rule 10 only** (the plain choice is held by a B1 or B2 row, another word taken), 10 rows: bemoedigen (aanmoedigen `شَجَّعَ`), resoluut
  `عَازِم` (daadkrachtig `حَازِم`, cruciaal `حَاسِم`), afstandelijk (terughoudend `مُتَحَفِّظ`), mopperen `تَبَرَّمَ` (zeuren `تَذَمَّرَ`), humaan
  `رَحِيم` (humanitair `إِنْسَانِيّ`), goedmaken (vergoeden `عَوَّضَ`), achteloos `غَيْرُ مُكْتَرِث` (slordig `مُهْمِل`), doortastend `مُبَادِر`
  (voortvarend `مِقْدَام`, stoer `جَرِيء`, daadkrachtig `حَازِم`), nederig `خَاشِع` (bescheiden `مُتَوَاضِع`), illusie `تَوَهُّم` (waanidee `وَهْم`).
- **The sense of the Dutch word itself:** overspel (marital), halfzus `أُخْتٌ غَيْرُ شَقِيقَة`, kinderwens `رَغْبَةٌ فِي الْإِنْجَاب`, zelfspot, napraten
  (like a parrot), ophemelen (over-praise), vreemdgaan (partner), treiteren (deliberately).
- **Qualifier narrower than the Dutch word (pattern (d)):** behoedzaam only ("very cautious"; required by rules 10 and 15), marked WEAK (d).

## Rows on rules 13 to 18 and rule 10 (22 distinct rows)
- Rule 13: none. Rule 17 (titles): none (the 16 B2 titles are untouched).
- Rule 14 (form), 1 row: sussen.
- Rule 15, 6 rows: voorliegen, toewensen, verkering, behoedzaam, temperament, afkeer.
- Rule 16, 1 row: treiteren.
- Rule 18, 4 rows: stug, kordaat, laconiek, sentiment.
- Rule 10 only, 10 rows: bemoedigen, resoluut, afstandelijk, mopperen, humaan, goedmaken, achteloos, doortastend, nederig, illusie.
- Each row is counted once. Every one of the 22 names its rule in the writer sheet note.

## Writer marks (`review/ar-b2-7-writer-fit.csv`: 129 FIT, 28 WEAK)
Same columns as the fit sheet (`id,dutch,pos,category,ar,fit,note`); a reason on each WEAK row and a note on every FIT row. The fit check
gets `review/ar-b2-7-fit-in.csv` with `fit` and `note` blank and must not see the writer sheet. WEAK by part of speech: 9 nouns, 4 verbs,
15 adjectives.
WEAK patterns:
- **(a) No short MSA term, a phrase or a loose rendering (12):** bevoordelen `مَنَحَ أَفْضَلِيَّة`, eigenwijs `مُعْتَدٌّ بِرَأْيِهِ`, twintiger `شَخْصٌ فِي
  الْعِشْرِينَات`, schoonzus `أُخْتُ الزَّوْجِ أَوِ الزَّوْجَة`, afzijdig `غَيْرُ مُنْخَرِط`, lotgenoot `شَرِيكٌ فِي الْمُعَانَاة`, zorgzaam `مُهْتَمٌّ
  بِالْآخَرِين`, attent `مُرَاعٍ لِلْآخَرِين`, ouderschap `وَالِدِيَّة`, betweter `مُتَحَذْلِق`, belangeloos `غَيْرُ أَنَانِيّ` ("unpaid" not carried),
  ongehoord `مُسْتَنْكَر` ("unheard-of" not carried; `غَيْرُ مَسْبُوق` left for ongekend).
- **(b) Text chosen to stay apart from an older row (12):** resoluut, afstandelijk, mopperen, temperament, humaan, goedmaken, achteloos,
  doortastend, treiteren, nederig (also (c)), illusie, afkeer.
- **(c) Second reading (3):** respectvol `مُحْتَرِم` ("respected, respectable"), huisman `رَبُّ مَنْزِل` ("head of the household"), weerloos `أَعْزَل`
  ("unarmed").
- **(d) Qualifier the Dutch word does not carry (1):** behoedzaam `شَدِيدُ الْحَذَر` (rule 15 required).
- **Rule 13:** none.
WEAK rate 17.8 per 100 (batch 13: 15.9, batch 12: 21.7). The relationships category is dense in near-synonyms (four words for resolute or
bold, three for caring or loving, three for cheating, three for favouring or bothering), so 12 of the 28 are (b): the first gloss is held by
an older B1 or B2 row or kept for a later B2 word.

## Rows the writer is least sure of (UNVERIFIED: no Arabic reader checked any row)
The 28 WEAK rows, most of all ouderschap, betweter, afkeer, ongehoord, temperament, doortastend and huisman. Among the FIT rows:
- second readings: meeloper `إِمَّعَة` (classical; a blind writer may not know it), roddel `نَمِيمَة` (also "tale-bearing"), voorbeeldig
  `مِثَالِيّ` (also "ideal"), stilzwijgen `سُكُوت` (next to stilte `صَمْت`), steunpilaar `سَنَد` (also "deed, document" in law), nonchalant `لَا
  مُبَالٍ` (reads "indifferent"), opbiechten `اِعْتَرَفَ` (toegeven holds `اِعْتَرَفَ بِ`; confusable, not a twin), intimiteit `حَمِيمِيَّة` (gezellig
  `حَمِيمِيّ`);
- the four rule 18 rows stug, kordaat, laconiek and sentiment (the pivot may read "frowning", "bold", "composed" and "public mood", which are
  tr and uk, not en);
- overspel `خِيَانَةٌ زَوْجِيَّة` (tr zina; the blind writer may write `زِنًى`), charisma (loanword), ondeugend `مُشَاغِب` (also "rowdy"),
  respectvol and respectloos as a pair.

## Confusables inside the batch and with older rows (check 5; none is a twin under any key)
- bewonderaar `مُعْجَب`, ijdel `مُعْجَبٌ بِنَفْسِهِ`, bewonderen `أُعْجِبَ بِ`, fan `مُشَجِّع`.
- respectvol `مُحْتَرِم`, respectloos `غَيْرُ مُحْتَرِم`.
- resoluut `عَازِم`, kordaat `جَسُور`, doortastend `مُبَادِر`, standvastig `ثَابِتُ الْعَزْم`, daadkrachtig `حَازِم`, voortvarend `مِقْدَام`.
- lastigvallen `ضَايَقَ`, treiteren `ضَايَقَ عَمْدًا`, pesten `تَنَمَّرَ عَلَى`, pestkop `مُتَنَمِّر`, storen `أَزْعَجَ`.
- bevoordelen `مَنَحَ أَفْضَلِيَّة`, voortrekken `حَابَى`.
- valsspelen `غَشَّ`, vreemdgaan `خَانَ شَرِيكَهُ`, overspel `خِيَانَةٌ زَوْجِيَّة`, ontrouw `غَيْرُ وَفِيّ`, loyaal `وَفِيّ`.
- huichelaar `مُنَافِق`, schijnheilig `ذُو وَجْهَيْن`, veinzen `تَظَاهَرَ`, aansteller `مُتَصَنِّع`.
- welwillend `حَسَنُ النِّيَّة`, argeloos `سَلِيمُ النِّيَّة`, onnozel `مُغَفَّل`, naïef `سَاذَج`.
- driftig `حَادُّ الطَّبْع`, opvliegend `سَرِيعُ الْغَضَب`, temperament `طِبَاع`.
- liefdevol `مُحِبّ`, teder `حَنُون`, zorgzaam `مُهْتَمٌّ بِالْآخَرِين`, attent `مُرَاعٍ لِلْآخَرِين`, behulpzaam `خَدُوم`.
- achteloos `غَيْرُ مُكْتَرِث`, nonchalant `لَا مُبَالٍ`, afzijdig `غَيْرُ مُنْخَرِط`, afstandelijk `بَارِدُ الْمُعَامَلَة`, stug `عَابِس`.
- volgzaam `طَيِّع`, onderdanig `خَاضِع`, braaf `مُطِيع`, meeloper `إِمَّعَة`.
- bemoedigen `رَفَعَ الْمَعْنَوِيَّات`, aanmoediging `تَشْجِيع`, aanmoedigen `شَجَّعَ`.
- voorliegen `كَذَبَ عَلَى`, liegen `كَذَبَ`; toewensen `تَمَنَّى لِ`, wensen `تَمَنَّى`; opbiechten `اِعْتَرَفَ`, toegeven `اِعْتَرَفَ بِ`.
- verzwijgen `كَتَمَ`, discreet `كَتُوم`, stilzwijgen `سُكُوت`, verbergen `أَخْفَى`.
- sussen `هَدَّأَ الْخَوَاطِر`, kalmeren `هَدَأَ`.
- ontraden `ثَنَى عَنْ`, afraden `نَصَحَ بِعَدَم`; overreden `أَقْنَعَ`.
- huisman `رَبُّ مَنْزِل`, huisvrouw `رَبَّةُ مَنْزِل`.
- moederschap, vaderschap, ouderschap (three different words); stiefzoon `رَبِيب`, stiefdochter `رَبِيبَة`.
- genoegen `سُرُور`, plezier `مُتْعَة`, opluchting `اِرْتِيَاح`; afkeer `بُغْض`, hekel `نُفُور`, haat `كَرَاهِيَة`; illusie `تَوَهُّم`, waanidee `وَهْم`.
- onmenselijk `غَيْرُ إِنْسَانِيّ`, humanitair `إِنْسَانِيّ`, humaan `رَحِيم`.

## Sensitive words (check 6)
overspel, vreemdgaan, scheldwoord `شَتِيمَة`, vulgair `سُوقِيّ`, zondebok, lafaard, huichelaar, meeloper `إِمَّعَة` (mildly contemptuous, as the
Dutch word), pestkop, onnozel `مُغَفَّل`: neutral or mildly negative MSA terms for words of the same tone in Dutch. overspel takes the
everyday `خِيَانَةٌ زَوْجِيَّة`, not the legal-religious `زِنًى`. No slur and no swear word is written out. No owner row from the writer.

## Notes for later batches (B2)
- Taken here, so a later word needs another text: `مُعْجَب`, `عَازِم`, `شَتِيمَة`, `أَرْمَل`, `بُطُولِيّ`, `لَائِق`, `جَبَان`, `إِجْلَال`, `زَلَّة`,
  `أَلَحَّ`, `عَابِس`, `عَنِيد`, `مَاكِر`, `صِبْيَانِيّ`, `كَارِيزْمَا`, `إِمَّعَة`, `تَبَرَّمَ`, `تَهَكُّم`, `مُغَفَّل`, `سَطْحِيّ`, `تَبَاهَى`, `خَدُوم`,
  `رَبَّى`, `تَسَكَّعَ`, `نَمِيمَة`, `حَمِيمِيَّة`, `مُتَهَوِّر`, `سَنَد`, `أُمُومَة`, `تَشْجِيع`, `أَبْهَرَ`, `طِبَاع`, `ضَايَقَ`, `رَحِيم`, `مُحِبّ`,
  `عَدَاوَة`, `مِثَالِيّ`, `كَتُوم`, `أَنَانِيَّة`, `نَرْجِسِيَّة`, `مُشَاغِب`, `تَظَاهَرَ`, `بَخِيل`, `ثَنَى عَنْ`, `مُتَّزِن`, `مُنَافِق`, `جَسُور`, `كَتَمَ`,
  `خَاضِع`, `خَامِل`, `مُبَادِر`, `مَوَدَّة`, `سُكُوت`, `غَشَّ`, `سُوقِيّ`, `مُعَرْقِل`, `مُتَصَلِّب`, `خَاشِع`, `مُتَمَرِّد`, `مُتَعَاطِف`, `اِنْدِفَاعِيّ`,
  `وَالِدِيَّة`, `مُتَنَمِّر`, `رَبِيب`, `طَيِّع`, `مُتَحَذْلِق`, `حَنُون`, `أُبُوَّة`, `أَقْنَعَ`, `تَعْزِيَة`, `اِعْتَرَفَ`, `حَابَى`, `أَعْزَل`, `لَبَاقَة`,
  `مُتَصَنِّع`, `لَاذِع`, `سُرُور`, `مَيْل`, `تَوَهُّم`, `نَكْسَة`, `مُعَايَشَة`, `بُغْض`, `مُسْتَنْكَر`, `يَئِسَ`.
- Kept free for later B2 words (exact, vowel-only and strict key, checked here): `غَيْرُ مَسْبُوق` (ongekend), `مِزَاج` (humeur; labiel holds
  `مُتَقَلِّبُ الْمِزَاج`, no twin), `عَذَّبَ` (kwellen), `اِسْتَسْلَمَ` (zwichten), `اِحْتَضَنَ` (omarmen), `مُتَجَهِّم` and `نَكِد` (chagrijnig),
  `مُتَرَدِّد` (huiverig), `رَأْفَة` (mededogen; `شَفَقَة` is blocked, medelijden), `اِشْمِئْزَاز` (afschuw, walgen), `اِمْتِعَاض` (wrevel),
  `تَمْتَمَ` (mompelen), `عَرْقَلَ` (dwarsbomen; no twin with `مُعَرْقِل`), `عَاجِز` (hulpeloos), `سُخْرِيَة`, `شَقِيّ`, `عَطُوف`, `جَاذِبِيَّة`,
  `مُتَسَلِّط`, `سَرَاب`, `رَبُّ أُسْرَة`. All of these were run through the checker after the write (against all 3,659 `ar` rows and the titles).
- Checked and blocked, for every later word: `حَازِم` (daadkrachtig), `حَاسِم` (cruciaal), `مُصَمِّم` (ontwerper), `جَرِيء` (stoer), `وَفِيّ`
  (loyaal), `مُتَحَفِّظ` (terughoudend), bare `طَبْع` (vowel-only twin of printen `طَبَعَ`), bare `هَدَّأَ` (twin of kalmeren `هَدَأَ`), bare `سَكَّنَ`
  (twin of wonen `سَكَنَ`), `عَوَّضَ` (vergoeden), `مِقْدَام` (voortvarend), bare `حَذِر` (twin of waarschuwen `حَذَّرَ`), `اِرْتِيَاح` (opluchting),
  `نُفُور` (hekel), bare `كُرْه` (twin of haten `كَرِهَ`), `تَذَمَّرَ` (zeuren), `مُهْمِل` (slordig), `مُتَوَاضِع` (bescheiden), `وَهْم` (waanidee), `شَفَقَة` (medelijden).

## Files for the next steps (all in `review/`)
- `ar-b2-7-fit-in.csv` (`id,dutch,pos,category,ar,fit,note`, answer columns blank): the second editor's fit check.
- `ar-b2-7-blind-pivot-in.csv` (`id,dutch,pos,ar,en_back`) and `ar-b2-7-blind-nl-in.csv` (`id,dutch,pos,ar_blind_nl,article_guess`):
  the blind sheets, 157 rows each, answer columns blank. Agent wording: as recorded in `review/ar-b1-2.findings.md`. 60 nouns for the
  article check.
- `ar-b2-7-writer-fit.csv`: the writer's marks; never copied into a scratch folder.

## Checks (writer step)
`npm run typecheck` clean; `npm test`: 564 tests, 563 pass, 0 fail, 1 skipped; `npm run validate`: content and audio valid
(`ar B1: 1164 translated, 0 reviewed (0 by round trip) / 1164 words`, `ar B2: 1099 translated, 0 reviewed (0 by round trip) / 1572
words`, 5 `ar` vowel-only warnings, the same 5 as on `main`: bakken/brood, werken/werk, les/studeren, helpen/onderarm, symptoom/breedte;
none new). A pre-write script outside the repository compared every candidate with all 3,502 earlier `ar` words and the category titles
and with the other new texts (exact, vowel-only, and the stricter key that also folds hamza forms, `ى`/`ي` and `ة`/`ه`). Probe runs on
about 200 candidates before the write ruled out the blocked texts listed above. The final run on the 157 texts: 0 exact, 0 vowel-only,
0 strict-key pairs. Every new text is NFC, without tatweel or bidirectional controls, and only Arabic letters, marks and spaces; a second
script checked that every letter carries a mark except long vowels, `ة`, `آ`, `ى`, a sun-letter lam after the article (also after `لِ`)
and the pausal last letter, and that every non-final word of a phrase ends in its case vowel or a long vowel. Final tanwin only on the
rule 16 adverb (`عَمْدًا`) and the rule 6 defective (`مُبَالٍ`). The row order of the four sheets equals the slice; `validate-blind-pass` on the
writer sheet against `fit-in.csv`: valid (157 rows). The ar text in `fit-in`, `writer-fit` and `blind-pivot-in` equals `ar.json` on all 157
rows; none of the 157 rows has `reviewed: true` or a `review_source`. DeepL: not read (`DEEPL_API_KEY` not set; advisory only).

## Not done here
No import, no `reviewed` or `review_source` change, no earlier `ar` row or title changed; `manifest.json`, `release/**`, `scripts/**`,
`data/words*.json`, `data/annotations.json` and the other translation files untouched; `ar` stays excluded. Bookkeeping: the batch 13
row (PR #224) added to `review/ar-b1-b2-summary.md`; group G5 closed there (9 owner rows = 3 + 3 + 3; its owner priority guide is a separate
PR by the business analyst, not written here); group G6 (batches 14 to 17) opened with no rows.

## Agent instructions used and validation of the three outputs (PM)
Same wording and layout as batch 2 (recorded under "Agent instructions used" in `review/ar-b1-2.findings.md`), with the file prefix `ar-b2-7`; scratch folders `/tmp/ar-b2-7/{fit,blind-pivot,blind-nl}/` outside the repository, one input sheet each. The three agents were told to write their output once, complete; every output was validated only after its agent had handed back. The blind pivot agent wrote its file twice: the first write left six rows with an unquoted comma in `en_back`, and it rewrote the file once with Python to quote those fields; the PM checked that the first four columns equal the input row for row and that every row has 5 columns. The blind Dutch agent left `article_guess` empty for verbs and adjectives (97 empty, 43 de, 17 het). `validate-blind-pass`: blind pivot valid (157 rows); blind Dutch valid (157 rows); fit check valid (157 rows) on a copy with the `note` column emptied (`--answers fit`). Fit check: 142 FIT, 14 WEAK (respectvol, stug, schoonzus, temperament, humaan, voorbeeldig, welwillend, kordaat, treiteren, nederig, ouderschap, illusie, afkeer, sentiment) and 1 WRONG (huisman: رَبُّ مَنْزِل reads as "head of the household", not "stay-at-home husband"; suggested رَجُلٌ مُتَفَرِّغٌ لِشُؤُونِ الْبَيْت); only the 15 non-FIT rows have a note. This is the first WRONG verdict since B1 batch 1. The fit reader saw no other file, so its suggested texts must be checked against ar.json in the compare step. Outputs copied unchanged into `review/` before any comparison.

# Compare step (batch 14 = ar B2 batch 7, 2026-12-19)

**Inputs** (committed in 12ab6d7 before any comparison; validated by the PM step, see above): `review/ar-b2-7-blind-pivot-out.csv`
(sonnet), `review/ar-b2-7-blind-nl-out.csv` (sonnet, with `article_guess`; empty for the 97 verbs and adjectives),
`review/ar-b2-7-fit-out.csv` (second editor, strongest model, writer marks blanked: 142 FIT, 14 WEAK, 1 WRONG), writer marks
`review/ar-b2-7-writer-fit.csv` (129 FIT, 28 WEAK). Compare editor: a new agent that wrote neither the batch nor the fit check.
**Outputs:** result sheet `review/ar-b2-7-result.csv`, `review/ar-b2-7.findings.csv` (one row per word, `verdict` OK / WEAK / WRONG /
UNSURE; `severity` `unsure` for UNSURE, `style` for WEAK, blank for OK), owner sheet `review/ar-b2-7-owner.csv`, spot check
`review/ar-b2-7-spot-check.csv`. `precheck` in the result sheet is the second editor's fit mark.
**DeepL: not run** (`DEEPL_API_KEY` not set); `deepl` / `deepl_same` are blank, so every finding row goes to the owner.
**Collision check:** every suggested text and every blind Dutch text was compared with all 3,659 `ar` rows and 68 titles (exact,
vowel-only, and the stricter key that also folds hamza forms, `ى`/`ي` and `ة`/`ه`) by a scratch script outside the repository. Later words
were searched in the word list (lemma and en) before any sense call: humeur (mood), afschuw, verafschuwen, walgen and kwellen are later
B2 words; no later word for house husband, head of household, sister-in-law, parenthood or illusion.

## Counts
- **Pivot pass** (our Arabic back to English, against en and tr): 156 match, 1 close, 0 mismatch. Close: huisman ("househusband (man of
  the house)"; the parenthesis is the head-of-household reading of the old text). A reading that equals tr counts as match: stug
  ("sullen"), kordaat ("bold"), laconiek ("composed"), sentiment ("general mood"), all rule 18 rows; doortastend ("proactive
  (enterprising)" = tr atılgan); onnozel, argeloos.
- **Blind Dutch pass** (the blind writer's Arabic against ours): 79 match, 78 close, 0 mismatch. Match includes 8 small form differences
  (a vowel slip in heldhaftig, missing final or wasl vowels in eigenwijs, vreemdgaan, opbiechten, a dropped preposition in opofferen and
  betreuren, an indefinite second term in onwil, a tatweel in toewensen). Close: **31 rows where the blind text is held by another row**:
  exact text of daadkrachtig (resoluut), voortrekken (bevoordelen), brutaal (schaamteloos), droog (stug), terughoudend (afstandelijk),
  zeuren (mopperen), aanmoedigen (bemoedigen), aardig (gemoedelijk), humanitair (humaan), teder (zorgzaam), vergoeden (goedmaken), afraden
  (ontraden), slordig (achteloos), stoer (kordaat), actief (energiek), langzaam (sloom), cruciaal (doortastend), stilte (stilzwijgen),
  opvliegend (driftig), streng (rigide), bescheiden (nederig), braaf (volgzaam), driftig (opvliegend), achteloos (nonchalant), waanidee
  (illusie), hekel (afkeer), gevoel (sentiment); a vowel-only twin of meten (meedogenloos `قَاسٍ`), naïef (onnozel `سَاذِج`), kalmeren
  (sussen `هَدَّأَ`), waarschuwen (behoedzaam `حَذِر`). 3 the other sense of the Dutch word (uitpraten "finish speaking", beschamen "to put to
  shame", hechten "to be attached"; en and tr name ours). 2 texts kept for a later word (temperament `مِزَاج` for humeur, ongehoord
  `غَيْرُ مَسْبُوق` for ongekend). 42 synonyms, bare heads or phrases, among them huisman (below) and overspel `زِنًا` (tr zina; ours is
  the everyday word, check 6).
- **Article check** (60 nouns, 60 guesses: 43 de, 17 het): every stored article was looked up in the Woordenlijst (Taalunie lexicon
  service behind `woordenlijst.org`, one query per word): all 60 are accepted there, and **all 60 guesses equal the stored article: 0
  disagreements**, so no article owner row. **Two accepted articles:** none; no noun of the batch is listed m/o there (condoleance and
  lichaamstaal are m/v, de only).
- **Close/close rows (1):** huisman, with an applied fix (owner row, below). No close/close row was decided as OK here.
- **Fit verdicts (findings sheet):** 147 OK, 9 WEAK (respectvol, schoonzus, temperament, humaan, treiteren, nederig, ouderschap, illusie,
  afkeer), 0 WRONG (huisman was WRONG; fixed, now UNSURE for the owner), 1 UNSURE (huisman). Result sheet: 156 `OK`, 1 `owner`.
- **Three readers (ADR-019):** `npm run three-readers -- --lang ar --result review/ar-b2-7-result.csv --findings
  review/ar-b2-7.findings.csv --deepl <header-only file id,lang,dutch,mt> --dry-run`: 0 with a reading, 0 eligible, **0 released**, 1 held
  (class: huisman). Released ids: none.

## Fixes applied to `data/translations/ar.json` (1 row, `reviewed` left `false`)
| id | was | now | the two readers |
|---|---|---|---|
| noun-huisman | رَبُّ مَنْزِل | رَجُلٌ مُتَفَرِّغٌ لِشُؤُونِ الْبَيْت | second editor (WRONG: `رَبُّ مَنْزِل` reads "head of the household, householder"; suggests this text, "man devoted to the household") and the blind Dutch writer (wrote `رَجُلٌ يَقُومُ بِأَعْمَالِ الْبَيْت`, "a man who does the housework": the same defect, same head `رَجُلٌ`); the writer marked ours WEAK (c) for the same second reading, and the pivot's "(man of the house)" is that reading |

Is the old text really wrong? Yes against both anchors: en house husband and tr ev erkeği (uk домогосподар) name a man who runs the
home instead of working outside. `رَبَّةُ مَنْزِل` is the standard word for housewife, but its masculine `رَبُّ مَنْزِل` / `رَبُّ الْبَيْت` is
used for the master or head of the house, so the mirror reads as another word (a WRONG verdict by two independent readers, the first since
B1 batch 1). The two readers name the same defect with different predicates; the second editor's text was taken because it is a noun
phrase (no verb clause, as kraakpand in batch 13) and says "full-time", the stay-at-home part. Rules: free under the exact, vowel-only and
strict keys against all `ar` rows and titles; NFC, fully vowelled; case tanwin on the two non-final words of the noun-adjective phrase
(rule 4), genitive on `لِشُؤُونِ`, pause form on the last word (rule 2); `شُؤُونُ الْبَيْت` is a set phrase ("household affairs"), the definite
second term rule 3 allows (as huishouden `أَعْمَالُ الْبَيْت`, not a twin). Noun, category unchanged; huisvrouw keeps `رَبَّةُ مَنْزِل`; no later
word in the list needs this text. `npm run validate` after the change: same 5 vowel-only warnings. It stays an owner row (tier 1): the text
was chosen between two readers' wordings and the pivot read the old text.

Considered and **not applied** although two readers agree:
- **temperament** `طِبَاع` (second editor and blind Dutch both name `مِزَاج`, free today): `مِزَاج` is the first gloss of humeur (mood, later
  B2), so the change clashes with a later word; bare `طَبْع` twins printen `طَبَعَ`. Pivot "temperament (disposition)" (= en). WEAK.
- **humaan** `رَحِيم` (both name `إِنْسَانِيّ`): exact text of humanitair; uniqueness. Pivot "humane (merciful)". WEAK.
- **nederig** `خَاشِع` (both name `مُتَوَاضِع`): exact text of bescheiden; uniqueness. Pivot "humble". WEAK.
- **illusie** `تَوَهُّم` (both name `وَهْم`): exact text of waanidee; uniqueness. Pivot "illusion (delusion)". WEAK.
- **afkeer** `بُغْض` (both name `نُفُور`; the pivot's "(hatred)" shows the same lean): exact text of hekel; bare `كُرْه` twins haten, `كَرَاهِيَة`
  is haat, `اِشْمِئْزَاز` is kept for afschuw. WEAK.
- **stug** `عَابِس` (second editor `جَافُّ الطَّبْع`, blind Dutch bare `جَافّ`, exact text of droog): one head word, two texts; and the change would
  leave tr asık suratlı and uk похмурий, which rule 18 follows (pivot "sullen" = tr). OK.

## The second editor's claims, checked
The fit reader saw no other file; its notes were checked against `ar.json`, the word list and the anchors:
- Suggested texts free under every key: `رَجُلٌ مُتَفَرِّغٌ لِشُؤُونِ الْبَيْت` (applied), `مُحْتَرِمٌ لِلْآخَرِين`, `جَافُّ الطَّبْع`, `مِزَاج` (but see
  humeur), `يُحْتَذَى بِهِ`, `مُتَعَاوِن`, `خَيِّر`, `أَغَاظَ عَمْدًا`, `الْأُبُوَّةُ وَالْأُمُومَة`, `زَوْجَةُ الْأَخ`. **Blocked by uniqueness:** `إِنْسَانِيّ`
  (humanitair), `نَمُوذَجِيّ` (typisch), `حَازِم` (daadkrachtig), `مُتَوَاضِع` (bescheiden), `وَهْم` (waanidee), `نُفُور` (hekel), `عَاطِفَة` (emotie).
- respectvol "mostly respectable": a fair second reading (the writer said the same); the blind writer wrote ours and the pivot read
  "respectful". `مُحْتَرِمٌ لِلْآخَرِين` would break the pair with respectloos `غَيْرُ مُحْتَرِم`. WEAK, optional.
- schoonzus "over-narrow, also a brother's wife": true of Dutch; en sister-in-law is wide, but tr görümce, baldız and uk name the spouse's
  sister only (rule 18), and zwager has the same mirror. WEAK, no change.
- voorbeeldig "mostly ideal": `مِثَالِيّ` is the usual word for exemplary (a model pupil, model behaviour); the blind writer wrote ours and
  the pivot read "exemplary"; the editor's adjective `نَمُوذَجِيّ` is typisch. OK.
- welwillend "close to argeloos": `حَسَنُ النِّيَّة` is tr iyi niyetli word for word, the blind writer wrote it too; not a twin of `سَلِيمُ النِّيَّة`. OK.
- kordaat "bold, not firm" and sentiment "public mood is narrow": both follow tr (rule 18), and the editor's texts are taken. OK.
- treiteren "too close to lastigvallen": fair, but `أَغَاظَ` is irriteren (B1), so the editor's text only moves the closeness. WEAK.
- ouderschap "rare coinage": fair; the editor's text starts with `الْ` although an indefinite form exists (rule 13). WEAK, optional
  `أُبُوَّةٌ وَأُمُومَة` (free).
- huisman WRONG: confirmed (above), fixed.

## How the readers were weighed
- Writer vs second editor: both FIT 124, both non-FIT 10 (respectvol, huisman, schoonzus, temperament, humaan, treiteren, nederig,
  ouderschap, illusie, afkeer), second editor only 5 (stug, voorbeeldig, welwillend, kordaat, sentiment), writer only 18.
- Both non-FIT (10): huisman fixed (UNSURE, owner); the other 9 WEAK (above).
- Second editor only (5): all OK (above).
- Writer only (18): all OK (resoluut, bevoordelen, eigenwijs, twintiger, afstandelijk, mopperen, afzijdig, lotgenoot, zorgzaam, goedmaken,
  achteloos, attent, doortastend, betweter, belangeloos, weerloos, behoedzaam, ongehoord): the second editor marked them FIT and the pivot
  read each as en or tr; where the blind writer wrote another text it is held by another row (9 of them), kept for a later word (ongehoord) or no second reader names it.
- Writer's least-sure FIT rows: meeloper, roddel, voorbeeldig, stilzwijgen, steunpilaar, nonchalant, opbiechten, intimiteit, charisma,
  ondeugend and respectloos were read as en by the pivot; the four rule 18 rows were read as tr (above); overspel read "marital infidelity
  (adultery)". OK.
- Confusables (check 5): huisman `رَجُلٌ مُتَفَرِّغٌ لِشُؤُونِ الْبَيْت` next to huisvrouw `رَبَّةُ مَنْزِل`, huishouden `أَعْمَالُ الْبَيْت` and
  thuisblijven `بَقِيَ فِي الْبَيْت` (no twin); the rest as listed in the writer step. None is a twin under any key.
- Sensitive words (check 6): as the writer step; overspel keeps the everyday `خِيَانَةٌ زَوْجِيَّة` (the blind writer's `زِنًا` is the legal-religious
  word). Nothing new.

## Owner rows (`review/ar-b2-7-owner.csv`, 1 line; tier in the question)
- **Tier 1, must read (1):** huisman (applied fix "head of the household" -> "man devoted to the household").
- **Tier 2:** none. **Tier 3, skip:** not listed: the 9 WEAK rows (optional suggestions in the findings sheet) and the rule rows of the
  writer step.
- No priority guide here: it is written once per owner-sheet group (G6 = batches 14 to 17) by the business analyst.

## Spot check (ADR-019) and native read
- **Draw:** `npm run spot-check -- draw --lang ar --seed 20261219 --result review/ar-b2-7-result.csv`: pool 156 (`OK` rows), 0 released,
  the tally does not force 50. Seed form copied from batch 13 (the date; batch 14 runs on 2026-12-19, so the same seed).
- **Sheet** `review/ar-b2-7-spot-check.csv`: 20 initial and 30 extension rows with en, our Arabic, the pivot reading and the blind Dutch
  Arabic; DeepL not read. Initial 20: behoedzaam, kinderwens, aansteller, impulsief, lichaamstaal, zondebok, imponeren, lastigvallen,
  toewensen, scheldwoord, bespreekbaar, charisma, aanzoek, berusten, argeloos, levensloop, voortrekken, steunpilaar, moederschap,
  achteloos.
- **Rule:** 0 errors pass; 1 error adds the 30; 2 or more in the 20 fail. The read needs someone who reads Arabic; none is named.

## Notes for later batches (B2)
- Free and named here (exact, vowel-only and strict key): `مُحْتَرِمٌ لِلْآخَرِين`, `جَافُّ الطَّبْع`, `مُتَعَاوِن`, `خَيِّر`, `زَوْجَةُ الْأَخ`,
  `أُبُوَّةٌ وَأُمُومَة`, `رَجُلٌ يَقُومُ بِأَعْمَالِ الْبَيْت`, `اِسْتَفَزَّ`, `زِنًا`, `سَخِرَ`, `خَائِن`, `رَزَانَة`, `مُقْتَضَب`, `بَاطِن`, `أَخْجَلَ`,
  `تَعَلَّقَ`, `أَطْرَى`, `مَغْرُور`, `عَدَاء`, `رَقِيق`, `مُنْعَزِل`, `شَقِيّ`, `مُبْتَذَل`, `فَظّ`, `نَزِيه`, `مُنْدَفِع`, `مُرَاءٍ`, `رَبُّ أُسْرَة`.
- `مِزَاج` stays free for humeur (two readers wanted it for temperament here). `رَبُّ مَنْزِل` is free again after the huisman fix; it reads
  "head of the household", so no later word should take it for a house husband.
- Taken or blocked (checked here): `رَجُلٌ مُتَفَرِّغٌ لِشُؤُونِ الْبَيْت` (huisman), `جَافّ` (droog), `وَدُود` (aardig), `نَشِيط` (actief), `صَارِم`
  (streng), `مُطِيع` (braaf), `وَقِح` (brutaal), `نَمُوذَجِيّ` (typisch), `عَاطِفَة` (emotie), `شُعُور` (gevoel), `صَمْت` (stilte), `بَطِيء`
  (langzaam), bare `قَاسٍ` (twin of meten `قَاسَ`), `سَاذِج` (twin of naïef).

## Not done here
No import (`import-roundtrip` / `import-review`), no `reviewed` or `review_source` change; in `ar.json` only the huisman text changed;
`manifest.json`, `release/**`, `scripts/**`, `data/words*.json`, `data/annotations.json` and the other translation files untouched; `ar`
stays excluded. The batch 14 row of `review/ar-b1-b2-summary.md` is left to the PM after the merge.

## How long the owner needs
1 line (tier 1): about 1 minute. The 20-word native read: about 20 minutes, 30 more only after one error; it needs someone who reads
Arabic.
