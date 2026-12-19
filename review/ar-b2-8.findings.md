# ar B2 batch 8 (run plan batch 15, 2026-12-19): writer step

**Words:** 157 B2 words, positions 1100 to 1256 of the B2 words in file order of `data/words-own.json`: `adj-akelig` .. `noun-bezinning`.
Slice row `15,B2,157,adj-akelig,noun-bezinning` of `review/ar-b1-b2-batches.csv`. 0 of the 157 were already in `ar.json`; all 157 are
`cefr` B2.
**Sheet names:** made with `npm run ar-slice -- --level b2 --batch 8` (the tool counts B2 batches within the level; `--batch 15` would
slice another batch). A first run before writing confirmed the first and last ids (`adj-akelig`, `noun-bezinning`); its empty sheets were
deleted and the tool was run again after the texts were written, so the `ar` column is filled from `ar.json`. Every file is
`review/ar-b2-8-*`. No `--add-language` and no `--allow-partial`.
**Mix:** 59 nouns (42 de, 17 het), 31 verbs, 67 adjectives. **Categories:** 97 `b2-feelings-attitudes` (akelig .. ontzag), 60
`b2-thinking-arguing` (vernemen .. bezinning). All Dutch lemmas are at most 12 letters (14 have 12: verleidelijk, verafschuwen,
verlegenheid, sentimenteel, veerkrachtig, gevoelsmatig, negativiteit, aanstekelijk, overschatten, onverstandig, verwerpelijk, hypothetisch,
argumenteren, weloverwogen).
**State:** 157 rows appended after `verb-wanhopen`, all `reviewed: false`, no `review_source`. No earlier row and no category title
changed. No fit check, blind pass, compare step or DeepL yet.

## Writing rule
Rules 1 to 12 of `review/ar-a2-summary.md`, the A2 writing rule of `review/ar-a2-1.findings.md`, and rules 13 to 18 as settled on
2026-12-19 (`review/ar-b1-b2-rules.md`). Settled owner answers: none of the six changed words and none of the kept rows (moordenaar,
bevallen, plicht, ademen) is in the slice. No debt word is in the slice and no text uses `دَيْن`. None of the open sense questions
(aarde, attractie, broodje) is in the slice or used by a text here. No text depends on a pending G2 to G6 owner row: no text uses
`جَرِيء` (stoer), `رَزِين` (nuchter) or a huisman wording.

Notes from earlier batches applied (texts kept free for these words in batch 14, each still free before the write):
- **humeur** `مِزَاج`; **chagrijnig** `سَيِّئُ الْمِزَاج` (the humeur family; `نَكِد` and `مُتَجَهِّم`, named in batch 14, stay free; stug holds
  `عَابِس`, labiel `مُتَقَلِّبُ الْمِزَاج`, no twin).
- **kwellen** `عَذَّبَ`; **huiverig** `مُتَرَدِّد`; **mededogen** `رَأْفَة` (`شَفَقَة` is medelijden); **wrevel** `اِمْتِعَاض`; **hulpeloos** `عَاجِز`.
- **afschuw** `اِشْمِئْزَاز` and **walgen** the verb `اِشْمَأَزَّ` (no twin under any key); **verafschuwen** `مَقَتَ` (haten holds `كَرِهَ`).
- **optimist** is not plain `مُتَفَائِل` (B1 batch 6 note): `شَخْصٌ مُتَفَائِل`. **aanstekelijk** is not `مُعْدٍ` (besmettelijk; B1 batch 2 note).
- **veerkrachtig** does not take `صُمُود` (weerbaarheid; B2 batch 4 note): `صَامِد` (no twin).

Later B2 words were searched in the word list (lemma and en) before each sense call, and the texts here leave their first gloss free:
intuïtief (`حَدْسِيّ`; gevoelsmatig takes `قَائِمٌ عَلَى الشُّعُور`), beweegreden (`دَافِع`; opwelling takes `رَغْبَةٌ مُفَاجِئَة`), kansrijk
(`مُبَشِّر`; hoopgevend takes `بَاعِثٌ عَلَى الْأَمَل`), pluspunt (`نُقْطَةٌ إِيجَابِيَّة`, the mirror of minpunt), discutabel (`مَحَلُّ جَدَل`; betwist
takes `مُتَنَازَعٌ عَلَيْهِ`), lauw (`فَاتِر`; lusteloos takes the idafa `فَاتِرُ الْهِمَّة`, apathisch `بَلِيدُ الْحِسّ`), ijkpunt (`مِعْيَار`, `مُؤَشِّر`;
graadmeter takes `مِقْيَاس`), overdenken, mijmeren, doorgronden, denkfout, misvatting, tekenend, veelzeggend, schromen, standhouden.

## New rules
None. Choices that lean on an existing precedent:
- **Definite object instead of a pause-form tanwin object:** intrigeren `أَثَارَ الْفُضُول`, ontroeren `حَرَّكَ الْمَشَاعِر` (as kwetsen `جَرَحَ
  الْمَشَاعِر`), bezielen `أَلْهَبَ الْحَمَاس`, inleiden `مَهَّدَ لِلْمَوْضُوع`, opsommen `عَدَّدَ النِّقَاط`, afbakenen `رَسَمَ الْحُدُود`, ontcijferen `فَكَّ
  الرُّمُوز`, argumenteren `قَدَّمَ الْحُجَج`, ontrafelen `حَلَّ اللُّغْز`, piekeren `أَفْرَطَ فِي التَّفْكِير`, overschatten `بَالَغَ فِي التَّقْدِير`,
  idealiseren `أَضْفَى الْمِثَالِيَّةَ عَلَى`. Pause-form object (rule 5) where the object is indefinite by sense: doormaken `مَرَّ بِمِحْنَة`.
- **Verb with its governed preposition (rule 8):** hunkeren `تَاقَ إِلَى`, vernemen `عَلِمَ بِ`, ontlenen `اِسْتَمَدَّ مِنْ`, samenhangen
  `اِرْتَبَطَ بِ`, stroken `تَطَابَقَ مَعَ`, verifiëren `تَثَبَّتَ مِنْ`; object with a pronoun suffix: blozen `اِحْمَرَّ وَجْهُهُ`, doorzien `كَشَفَ
  حَقِيقَتَهُ`.
- **Verb or adjective plus adverb (rule 16):** gehecht `مُتَعَلِّقٌ عَاطِفِيًّا`, overstuur `مُضْطَرِبٌ نَفْسِيًّا`, doordenken `فَكَّرَ مَلِيًّا`.
- **Adjectives written as adjectives:** adjective idafa zorgeloos `خَالِي الْبَال`, chagrijnig `سَيِّئُ الْمِزَاج`, apathisch `بَلِيدُ الْحِسّ`,
  lusteloos `فَاتِرُ الْهِمَّة`, doelloos `عَدِيمُ الْهَدَف` (as schaamteloos `عَدِيمُ الْحَيَاء`), aanstekelijk `سَرِيعُ الْعَدْوَى`; participle plus
  preposition phrase (as interessant `مُثِيرٌ لِلِاهْتِمَام`, energiek `مُفْعَمٌ بِالطَّاقَة`, verliefd `وَاقِعٌ فِي الْحُبّ`, bespreekbaar `قَابِلٌ
  لِلنِّقَاش`): nostalgisch `مُفْعَمٌ بِالْحَنِين`, griezelig `مُثِيرٌ لِلْقُشَعْرِيرَة`, ergerlijk `مُثِيرٌ لِلْأَعْصَاب`, stressvol `مَلِيءٌ بِالتَّوَتُّر`,
  gestrest `وَاقِعٌ تَحْتَ الضَّغْط`, hoopgevend `بَاعِثٌ عَلَى الْأَمَل`, gevoelsmatig `قَائِمٌ عَلَى الشُّعُور`, uitvoerbaar `قَابِلٌ لِلتَّنْفِيذ`,
  toepasbaar `صَالِحٌ لِلتَّطْبِيق`, opgetogen `طَائِرٌ مِنَ الْفَرَح`; with a pronoun suffix (as eigenwijs): onbegrepen `مُسَاءٌ فَهْمُهُ`,
  onomstreden `مُسَلَّمٌ بِهِ`, betwist `مُتَنَازَعٌ عَلَيْهِ`; with a final governed preposition: typerend `مُمَيِّزٌ لِ` ("typerend voor");
  negation with `غَيْرُ`: onwerkelijk, onprettig, onredelijk, onverstandig, onlogisch, irrationeel, onwennig, onwaar; defective in tanwin
  form (rule 6): verleidelijk `مُغْرٍ`, relaxed `مُسْتَرْخٍ`.
- **One adjective written with a verb form:** ondragelijk `لَا يُطَاق`, the set Arabic adjective expression for unbearable (as nonchalant
  `لَا مُبَالٍ` uses `لَا`); the adjective alternatives read otherwise (`غَيْرُ مُحْتَمَل` first reads "unlikely"). WEAK, for the fit check.
- **Set phrase with a definite second term (rule 3):** ongeloof `عَدَمُ التَّصْدِيق` (as onwil), eigenwaarde `تَقْدِيرُ الذَّات`, zelfbeeld
  `صُورَةُ الذَّات`, wilskracht `قُوَّةُ الْإِرَادَة`, wroeging `تَأْنِيبُ الضَّمِير`.
- **Rule 13 (definite start):** none. **Plural head:** narigheid `مَتَاعِب` (uk негаразди is plural too; as temperament `طِبَاع`).
- **Loanword:** pragmatisch `بَرَاغْمَاتِيّ` (as charisma `كَارِيزْمَا`); handig holds `عَمَلِيّ`, praktisch `ذُو طَابَعٍ عَمَلِيّ`.
- **Families worded alike** (check 4): shock (choqueren `صَدَمَ`, ontdaan `مَصْدُوم`, schokkend `صَادِم`); disgust (afschuw `اِشْمِئْزَاز`, walgen
  `اِشْمَأَزَّ`); self (eigenwaarde `تَقْدِيرُ الذَّات`, zelfbeeld `صُورَةُ الذَّات`); mood (humeur `مِزَاج`, chagrijnig `سَيِّئُ الْمِزَاج`); powerless
  (onmacht `عَجْز`, hulpeloos `عَاجِز`); feelings stirred (ontroeren `حَرَّكَ الْمَشَاعِر`, kwetsen `جَرَحَ الْمَشَاعِر`); nostalgia (nostalgie `حَنِينٌ
  إِلَى الْمَاضِي`, nostalgisch `مُفْعَمٌ بِالْحَنِين`); stress (stressvol `مَلِيءٌ بِالتَّوَتُّر`, stress `تَوَتُّر`); "capable of" (uitvoerbaar `قَابِلٌ
  لِلتَّنْفِيذ`, toepasbaar `صَالِحٌ لِلتَّطْبِيق`, werkbaar `قَابِلٌ لِلتَّطْبِيق`); negative (negativiteit `سَلْبِيَّة`, minpunt `نُقْطَةٌ سَلْبِيَّة`); side
  (bijzaak `أَمْرٌ ثَانَوِيّ`, neveneffect `نَتِيجَةٌ جَانِبِيَّة`, bijwerking `أَثَرٌ جَانِبِيّ`); negations of A2 adjectives (onwaar `غَيْرُ صَحِيح`
  / waar, onwerkelijk `غَيْرُ حَقِيقِيّ` / echt, onredelijk `غَيْرُ مَعْقُول` / redelijk, onlogisch `غَيْرُ مَنْطِقِيّ` / logisch).

## Compounds and culture-bound words: the sense read (en AND tr checked before the Arabic)
Batch 14's WRONG (huisman) came from a compound read too fast, so every compound and culture-bound word here names the en and tr
sense in its writer note. The readings:
- leedvermaak = en schadenfreude, tr joy at another's pain: `شَمَاتَة` (the exact word). uitlaatklep = figurative outlet for feelings or
  stress (en outlet (for feelings), tr stres atma yolu), not an exhaust valve: `مُتَنَفَّس`. kopzorg = a worry, a "headache" in the figurative
  sense (en worry (headache), tr baş ağrıtan dert), not `صُدَاع`: `مَصْدَرُ قَلَق`. meevaller = a stroke of luck, something that turns out better
  (en, tr beklenmedik şans): `ضَرْبَةُ حَظّ`. dooddoener = a trite remark that ends a discussion (en conversation stopper (cliché), tr lafı kesen
  klişe): `رَدٌّ مُبْتَذَل`, WEAK, the "stopper" part is not carried.
- eigenwaarde (self-esteem; tr öz değer), zelfbeeld (self-image), wilskracht (willpower), tweestrijd (inner conflict; tr iç çatışma),
  bijzaak (side issue), neveneffect (side effect in general, tr yan sonuç; not medical, which is bijwerking), minpunt (drawback, tr eksi
  yön), reikwijdte (scope, tr kapsam), valkuil (pitfall, tr gizli tuzak), graadmeter (yardstick, tr ölçüt), tegenwicht (counterbalance),
  raamwerk (framework, tr çerçeve), drogreden (fallacy, tr safsata), middenweg (middle way, tr orta yol, uk golden mean), blauwdruk
  (en blueprint, tr taslak plan: the figurative plan, not the technical drawing).
- Culture-bound or register: ongeloof is disbelief (en, tr inanmazlık), not religious unbelief `كُفْر`; dogma takes tr katı inanç `عَقِيدَةٌ
  جَامِدَة` (the word `عَقِيدَة` has a religious tone, as Dutch dogma); bezeten is "obsessed" (en, tr), not demon-possessed; zalig takes en
  blissful (`هَانِئ`), not the Flemish "delicious" of tr enfes.

## Qualifiers
Every qualifier in this batch is required by a rule, is named by the anchors, or is the sense of the Dutch word itself:
- **Named by tr (and en):** gehecht ("emotionally", tr bağlı (duygusal)), berouw ("deep", tr derin pişmanlık), optimist ("person", tr
  iyimser (kişi)), blozen ("face", tr kızarmak (yüz)), doormaken ("ordeal", en and tr "a hard time"), valkuil ("hidden", tr gizli tuzak),
  blauwdruk ("preliminary", tr taslak plan), inleiden ("the topic", en and tr), stressvol and gevoelsmatig (tr word for word).
- **Rule 15 / rule 10 qualifiers:** typerend `مُمَيِّزٌ لِ` (bare twin of bijzonder `مُمَيَّز`), aarzeling `شُعُورٌ بِالتَّرَدُّد` (bare twin of aarzelen
  `تَرَدَّدَ`), opsommen `عَدَّدَ النِّقَاط` (bare twin of getal `عَدَد`), doordenken `فَكَّرَ مَلِيًّا` (denken holds `فَكَّرَ`), overstuur `مُضْطَرِبٌ
  نَفْسِيًّا` (onrustig holds `مُضْطَرِب`), aanstekelijk `سَرِيعُ الْعَدْوَى` (besmettelijk holds `مُعْدٍ`).
- **Qualifier narrower than the Dutch word (pattern (d)):** aarzeling ("a feeling of") and aanstekelijk ("quickly"), both required by
  rule 10 or 14; marked WEAK.

## Rows on rules 13 to 18 and rule 10 (31 distinct rows)
- Rule 13: none. Rule 17 (titles): none (the 16 B2 titles are untouched).
- Rule 14 (form; the bare text is a vowel-only or strict twin), 3 rows: blozen (rood `أَحْمَر`), opsommen (getal `عَدَد`), aarzeling (aarzelen
  `تَرَدَّدَ`, the noun takes the complement).
- Rule 15 (an A1 or A2 row holds the plain gloss), 11 rows: gestrest (nerveus `مُتَوَتِّر`), typerend (bijzonder), verifiëren (controleren
  `تَحَقَّقَ مِنْ`), doordenken (denken; also rule 16), bezinning (nadenken `تَأَمَّلَ`, so `تَأَمُّل` is a twin; `تَفَكُّر` = tr tefekkür),
  vertekenen (letter `حَرْف`, so `حَرَّفَ` is a twin), griezelig (eng `مُخِيف`), onjuist (verkeerd `خَاطِئ`), ergerlijk (vervelend `مُزْعِج`),
  verhullen (verbergen `أَخْفَى`), gissen (raden `خَمَّنَ`).
- Rule 16, 2 rows: gehecht, overstuur (overstuur also rule 10). doordenken is counted under rule 15.
- Rule 18 (sense follows tr where en is wider), 2 rows: blauwdruk `مُخَطَّطٌ أَوَّلِيّ` (tr taslak plan; en blueprint also the technical
  drawing), ontrafelen `حَلَّ اللُّغْز` (tr (sırrı) çözmek; en unravel also threads).
- Rule 10 only (the plain choice is held by a B1 or B2 row), 13 rows: verlegenheid (schaamte `خَجَل`; `حَيَاء` is a strict twin of groeten
  `حَيَّا`), berouw (spijt `نَدَم`), verhit (heftig `مُحْتَدِم`), rusteloos (onrustig), optimist (optimistisch), aanstekelijk (besmettelijk),
  apathisch (nonchalant `لَا مُبَالٍ`), opheldering (toelichting `تَوْضِيح`), middenweg (compromis `حَلٌّ وَسَط`), toepasbaar (werkbaar `قَابِلٌ
  لِلتَّطْبِيق`), stellig (`قَاطِع` twins onderbreken `قَاطَعَ`), vredig (vreedzaam `سِلْمِيّ`), fascinerend (boeiend `شَيِّق`).
- Each row is counted once. Every one of the 31 names its rule in the writer sheet note.

## Writer marks (`review/ar-b2-8-writer-fit.csv`: 128 FIT, 29 WEAK)
Same columns as the fit sheet (`id,dutch,pos,category,ar,fit,note`); a reason on each WEAK row and a note on every FIT row. The fit check
gets `review/ar-b2-8-fit-in.csv` with `fit` and `note` blank and must not see the writer sheet. WEAK by part of speech: 7 nouns, 2 verbs,
20 adjectives.
WEAK patterns:
- **(a) No short MSA term, a phrase or a loose rendering (12):** nostalgisch `مُفْعَمٌ بِالْحَنِين`, opgetogen `طَائِرٌ مِنَ الْفَرَح`, affiniteit
  `اِنْجِذَابٌ طَبِيعِيّ`, uitgelaten `مُبْتَهِج` (the boisterous side of exuberant lost), ondragelijk `لَا يُطَاق` (verb form), idealiseren `أَضْفَى
  الْمِثَالِيَّةَ عَلَى`, zalig `هَانِئ` (tr enfes not carried), gevoelsmatig `قَائِمٌ عَلَى الشُّعُور`, onbegrepen `مُسَاءٌ فَهْمُهُ`, griezelig `مُثِيرٌ
  لِلْقُشَعْرِيرَة`, onwennig `غَيْرُ مُتَأَقْلِم`, dooddoener `رَدٌّ مُبْتَذَل`.
- **(b) Text chosen to stay apart from an older row (13):** verlegenheid `اِسْتِحْيَاء`, verhit `مُتَأَجِّج`, overstuur, aarzeling (also (d)),
  optimist, aanstekelijk (also (d)), gestrest, apathisch, opheldering `إِيضَاح`, typerend, middenweg `طَرِيقٌ وَسَط`, toepasbaar, verifiëren
  `تَثَبَّتَ مِنْ`.
- **(c) Second reading (4):** fascinerend `آسِر` (also a noun "captor"), aangrijpend `مُفْجِع` (reads "tragic"; the moving side is weaker), geremd
  `مَكْبُوت` (reads "repressed", with a sexual connotation in colloquial use), onredelijk `غَيْرُ مَعْقُول` (also the everyday "unbelievable!").
- **(d) Qualifier the Dutch word does not carry:** aarzeling, aanstekelijk (counted under (b); required by rules 10 and 14).
- **Rule 13:** none.
WEAK rate 18.5 per 100 (batch 14: 17.8, batch 13: 15.9). The feelings category is dense in near-synonyms already held by A2 and B1 rows
(shame, stress, restless, contagious, optimistic, annoying, scary), so 13 of the 29 are (b).

## Rows the writer is least sure of (UNVERIFIED: no Arabic reader checked any row)
The 29 WEAK rows, most of all ondragelijk (verb form against the adjective rule), dooddoener, geremd, aangrijpend, zalig, affiniteit,
onwennig and typerend (a final bare preposition on an adjective, a first). Among the FIT rows:
- second readings: leegte `فَرَاغ` (also "free space, free time"), onmacht `عَجْز` (also "deficit"), opwinding `إِثَارَة` (also "stirring up"),
  euforie `نَشْوَة` (also "intoxication"), ontroerend `مُؤَثِّر` (also "influential"), sentimenteel `عَاطِفِيّ` (also "emotional"), hiaat
  `ثَغْرَة` (also "loophole"), vredig `وَادِع` (literary; a blind writer may not know it), obsessief `وَسْوَاسِيّ` (clinical tone);
- loose fits: beroerd `مُتَوَعِّك` (the "unwell" side only; en and tr say feeling), opgewonden `مُتَحَمِّس` (the agitated side of uk is lost),
  afschuw `اِشْمِئْزَاز` (disgust; the horror side of en and tr is weaker), doormaken `مَرَّ بِمِحْنَة` ("ordeal" may read stronger than a hard time),
  onjuist `مَغْلُوط` next to onwaar `غَيْرُ صَحِيح` (the two "not correct" words may swap in a blind pass);
- the rule 18 rows blauwdruk and ontrafelen (the pivot may read "preliminary plan" and "solve the riddle", which are tr, not en).

## Confusables inside the batch and with older rows (check 5; none is a twin under any key)
- akelig `كَرِيه`, onprettig `غَيْرُ سَارّ`, griezelig `مُثِيرٌ لِلْقُشَعْرِيرَة`, vervelend `مُزْعِج`, eng `مُخِيف`.
- ontdaan `مَصْدُوم`, verbijsterd `مَذْهُول`, overstuur `مُضْطَرِبٌ نَفْسِيًّا`, verbaasd `مُنْدَهِش`, onrustig `مُضْطَرِب`.
- blijdschap `فَرَح`, opgetogen `طَائِرٌ مِنَ الْفَرَح`, uitgelaten `مُبْتَهِج`, euforie `نَشْوَة`, vrolijk `مَرِح`.
- opwinding `إِثَارَة`, opgewonden `مُتَحَمِّس`, enthousiasme `حَمَاس`, bezielen `أَلْهَبَ الْحَمَاس`, vurig `مُتَّقِد`, bevlogen `شَغُوف`, passie `شَغَف`.
- verlegenheid `اِسْتِحْيَاء`, beschaamd `خَجْلَان`, gênant `مُحْرِج`, schaamte `خَجَل`, verlegen `خَجُول`.
- berouw `نَدَمٌ عَمِيق`, wroeging `تَأْنِيبُ الضَّمِير`, spijt `نَدَم`, schuldgevoel `شُعُورٌ بِالذَّنْب`.
- afschuw `اِشْمِئْزَاز`, walgen `اِشْمَأَزَّ`, verafschuwen `مَقَتَ`, haten `كَرِهَ`; wrok `ضَغِينَة`, wrevel `اِمْتِعَاض`, ergernis `اِنْزِعَاج`, geïrriteerd
  `مُنْزَعِج`, ergerlijk `مُثِيرٌ لِلْأَعْصَاب`.
- gestrest `وَاقِعٌ تَحْتَ الضَّغْط`, stressvol `مَلِيءٌ بِالتَّوَتُّر`, nerveus `مُتَوَتِّر`; relaxed `مُسْتَرْخٍ`, ontspannen `اِسْتَرْخَى`; kalmte `هُدُوء`,
  rustig `هَادِئ`; vredig `وَادِع`, vreedzaam `سِلْمِيّ`.
- rusteloos `مُتَمَلْمِل`, onrustig `مُضْطَرِب`; apathisch `بَلِيدُ الْحِسّ`, lusteloos `فَاتِرُ الْهِمَّة`, moedeloos `مُحْبَط`, nonchalant `لَا مُبَالٍ`.
- onmacht `عَجْز`, hulpeloos `عَاجِز`; ontroeren `حَرَّكَ الْمَشَاعِر`, ontroerend `مُؤَثِّر`, aangrijpend `مُفْجِع`.
- aarzeling `شُعُورٌ بِالتَّرَدُّد`, huiverig `مُتَرَدِّد`, aarzelen `تَرَدَّدَ`.
- fascinatie `اِفْتِتَان`, fascinerend `آسِر`, intrigeren `أَثَارَ الْفُضُول`, boeiend `شَيِّق`.
- onjuist `مَغْلُوط`, onwaar `غَيْرُ صَحِيح`, verkeerd `خَاطِئ`, waar `صَحِيح`; onredelijk `غَيْرُ مَعْقُول`, onlogisch `غَيْرُ مَنْطِقِيّ`, irrationeel
  `غَيْرُ عَقْلَانِيّ`, onverstandig `غَيْرُ حَكِيم`, zinnig `سَدِيد`.
- onomstreden `مُسَلَّمٌ بِهِ`, betwist `مُتَنَازَعٌ عَلَيْهِ`, stellig `جَازِم`.
- ontcijferen `فَكَّ الرُّمُوز`, ontrafelen `حَلَّ اللُّغْز`, doorzien `كَشَفَ حَقِيقَتَهُ`.
- verhullen `سَتَرَ`, verbergen `أَخْفَى`, verzwijgen `كَتَمَ`; vertekenen `شَوَّهَ`.
- doordenken `فَكَّرَ مَلِيًّا`, piekeren `أَفْرَطَ فِي التَّفْكِير`, bezinning `تَفَكُّر`, nadenken `تَأَمَّلَ`, redeneren `فَكَّرَ بِمَنْطِق`.
- opheldering `إِيضَاح`, toelichting `تَوْضِيح`; verifiëren `تَثَبَّتَ مِنْ`, controleren `تَحَقَّقَ مِنْ`; gissen `تَكَهَّنَ`, raden `خَمَّنَ`.
- negativiteit `سَلْبِيَّة`, minpunt `نُقْطَةٌ سَلْبِيَّة`; bijzaak `أَمْرٌ ثَانَوِيّ`, neveneffect `نَتِيجَةٌ جَانِبِيَّة`, bijwerking `أَثَرٌ جَانِبِيّ`.
- middenweg `طَرِيقٌ وَسَط`, compromis `حَلٌّ وَسَط`; uitvoerbaar `قَابِلٌ لِلتَّنْفِيذ`, toepasbaar `صَالِحٌ لِلتَّطْبِيق`, werkbaar `قَابِلٌ لِلتَّطْبِيق`.
- relevantie `صِلَةٌ بِالْمَوْضُوع`, relevant `ذُو صِلَة`; inleiden `مَهَّدَ لِلْمَوْضُوع`.
- hypothetisch `فَرَضِيّ`, virtueel `اِفْتِرَاضِيّ`.

## Sensitive words (check 6)
leedvermaak `شَمَاتَة`, hebzucht `جَشَع`, geremd `مَكْبُوت` (a colloquial sexual-repression reading, WEAK (c)), bezeten `مَهْوُوس` (the
demon-possessed sense of Dutch is not carried), ongeloof `عَدَمُ التَّصْدِيق` (not the religious `كُفْر`), dogma `عَقِيدَةٌ جَامِدَة` (a religious
tone, as Dutch dogma), rouw `حِدَاد`: neutral MSA terms for words of the same tone in Dutch. No slur and no swear word. No owner row from
the writer.

## Notes for later batches (B2)
- Taken here, so a later word needs another text: `كَرِيه`, `فَرَاغ`, `مَصْدُوم`, `اِفْتِتَان`, `مُحْرِج`, `صَدَمَ`, `جَشَع`, `غَرِيزَة`, `آسِر`,
  `مُتَّقِد`, `فَرَح`, `اِشْمِئْزَاز`, `عَذَّبَ`, `ضَغِينَة`, `إِثَارَة`, `مُغْرٍ`, `مُسْتَرْخٍ`, `مُتَنَفَّس`, `وَادِع`, `حِدَاد`, `عَجْز`, `نَشْوَة`, `مَقَتَ`,
  `مُبْتَهِج`, `اِسْتِحْيَاء`, `اِشْمَأَزَّ`, `مُتَوَعِّك`, `هُدُوء`, `مَتَاعِب`, `مُتَحَمِّس`, `خَجْلَان`, `مِزَاج`, `مَهْوُوس`, `وَسْوَاسِيّ`, `مُؤَثِّر`,
  `مُنْزَعِج`, `مُتَرَدِّد`, `رَأْفَة`, `مُتَأَجِّج`, `مَذْهُول`, `عَاطِفِيّ`, `صَامِد`, `مُفْجِع`, `اِمْتِعَاض`, `هَانِئ`, `مُحْبَط`, `مُتَمَلْمِل`, `شَمَاتَة`,
  `سَلْبِيَّة`, `مَكْبُوت`, `عَاجِز`, `شَغُوف`, `ضَجِر`, `رَهْبَة`, `مَغْلُوط`, `سَتَرَ`, `جَازِم`, `سَدِيد`, `شَوَّهَ`, `إِيضَاح`, `اِسْتِهْجَان`, `اِسْتَبَقَ`,
  `نِطَاق`, `مِقْيَاس`, `مُفَارَقَة`, `ذَرِيعَة`, `صِيَاغَة`, `مَذْمُوم`, `تَكَهَّنَ`, `فَرَضِيّ`, `ثَغْرَة`, `مُغَالَطَة`, `بَرَاغْمَاتِيّ`, `سَرْدِيَّة`, `مَدْرُوس`,
  `تَبَايَنَ`, `تَفَكُّر`.
- Kept free for later B2 words (exact, vowel-only and strict key, checked after the write against all 3,816 `ar` rows and the titles):
  `حَدْسِيّ` (intuïtief), `دَافِع` (beweegreden), `مُبَشِّر` (kansrijk), `نُقْطَةٌ إِيجَابِيَّة` (pluspunt), `مَحَلُّ جَدَل` (discutabel), `فَاتِر`
  (lauw), `مِعْيَار` and `مُؤَشِّر` (ijkpunt), `فَجْوَة`, `مُتَهَيِّب` (schromen; bare `تَرَدَّدَ` is aarzelen), `تَدَبَّرَ` (overdenken), `تَأَقْلَمَ`
  (gewennen; no twin with onwennig `غَيْرُ مُتَأَقْلِم`), `سَاخِن`, `نَكِد`, `مُتَجَهِّم`, `عَطُوف`, `حَرَج`, `مُصِرّ`, `مُنْطَبِق`, `هَمّ`, `مَهْزُوز`,
  `خَوَاء`, `حَائِر`, `مُتَضَايِق`, `اِنْفِعَال`, `حِقْد`, `مَزْلَق`, `مَحَكّ`, `مُرْعِب`, `مُوحِش`, `سَرَدَ`.
- Checked and blocked, for every later word: `تَأَمُّل` and bare `تَأَمَّلَ` (nadenken; overdenken needs another verb), bare `تَرَدُّد` (twin of
  aarzelen), `قَاطِع` (twin of onderbreken `قَاطَعَ`), `حَرَّفَ` (twin of letter `حَرْف`), bare `عَدَّدَ` (twin of getal `عَدَد`), bare `اِحْمَرَّ` (strict
  twin of rood `أَحْمَر`), bare `مُمَيِّز` (twin of bijzonder `مُمَيَّز`), `حَيَاء` (strict twin of groeten `حَيَّا`), `اِفْتِرَاضِيّ` (virtueel), `مُحْتَدِم`
  (heftig), `تَوْضِيح` (toelichting), `تَحَقَّقَ مِنْ` (controleren), `حَلٌّ وَسَط` (compromis), `قَابِلٌ لِلتَّطْبِيق` (werkbaar), `صَحِيح` (waar),
  `خَاطِئ` (verkeerd), `عَاقِل` (verstandig), `مُعْدٍ` (besmettelijk), `مُتَفَائِل` (optimistisch), `يَائِس` (wanhopig), `مُتَوَتِّر` (nerveus),
  `وَاقِعِيّ` (realistisch; realist needs another text), `حَقِيقِيّ` (echt), bare `مُخَطَّط` (free, but also reads "striped").

## Files for the next steps (all in `review/`)
- `ar-b2-8-fit-in.csv` (`id,dutch,pos,category,ar,fit,note`, answer columns blank): the second editor's fit check.
- `ar-b2-8-blind-pivot-in.csv` (`id,dutch,pos,ar,en_back`) and `ar-b2-8-blind-nl-in.csv` (`id,dutch,pos,ar_blind_nl,article_guess`):
  the blind sheets, 157 rows each, answer columns blank. Agent wording: as recorded in `review/ar-b1-2.findings.md`. 59 nouns for the
  article check (42 de, 17 het stored).
- `ar-b2-8-writer-fit.csv`: the writer's marks; never copied into a scratch folder.

## Checks (writer step)
`npm run typecheck` clean; `npm test`: 564 tests, 563 pass, 0 fail, 1 skipped; `npm run validate`: content and audio valid
(`ar B1: 1164 translated, 0 reviewed (0 by round trip) / 1164 words`, `ar B2: 1256 translated, 0 reviewed (0 by round trip) / 1572
words`, 5 `ar` vowel-only warnings, the same 5 as on `main`: bakken/brood, werken/werk, les/studeren, helpen/onderarm, symptoom/breedte;
none new). A pre-write script outside the repository compared every candidate with all 3,659 earlier `ar` words and the 68 category
titles and with the other new texts (exact, vowel-only, and the stricter key that also folds hamza forms, `ى`/`ي` and `ة`/`ه`). Probe runs
on about 200 candidates before the write ruled out the blocked texts listed above (among them `حَيَاء`, `مُحْتَدِم`, `قَاطِع`, `عَدَّدَ`, `حَرَّفَ`,
`مُمَيِّز`, `تَأَمُّل`, `تَرَدُّد`). The final run on the 157 texts: 0 exact, 0 vowel-only, 0 strict-key pairs. Every new text is NFC, without
tatweel or bidirectional controls, and only Arabic letters, marks and spaces; the same script checked that every letter carries a mark
except long vowels, `ة`, `آ`, `ى`, the article lam and the pausal last letter, and that every non-final word of a phrase ends in its case
vowel or a long vowel. Final tanwin only on the three rule 16 adverbs (`عَاطِفِيًّا`, `نَفْسِيًّا`, `مَلِيًّا`) and the two rule 6 defectives
(`مُغْرٍ`, `مُسْتَرْخٍ`). The row order of the four sheets equals the slice; `validate-blind-pass --answers fit,note` on the writer sheet
against `fit-in.csv`: valid (157 rows). The ar text in `fit-in`, `writer-fit` and `blind-pivot-in` equals `ar.json` on all 157 rows; the
`ar.json` diff adds 785 lines and removes none; none of the 157 rows has `reviewed: true` or a `review_source`. DeepL: not read
(`DEEPL_API_KEY` not set; advisory only).

## Not done here
No import, no `reviewed` or `review_source` change, no earlier `ar` row or title changed; `manifest.json`, `release/**`, `scripts/**`,
`data/words*.json`, `data/annotations.json` and the other translation files untouched; `ar` stays excluded. Bookkeeping: the batch 14
row (PR #226) added to `review/ar-b1-b2-summary.md`; group G6 (batches 14 to 17) has 1 owner row so far (huisman).

## Agent instructions used and validation of the three outputs (PM)
Same wording and layout as batch 2 (recorded under "Agent instructions used" in `review/ar-b1-2.findings.md`), with the file prefix `ar-b2-8`; scratch folders `/tmp/ar-b2-8/{fit,blind-pivot,blind-nl}/` outside the repository, one input sheet each. The three agents were told to write their output once, complete (the two blind agents with Python's csv module); every output was validated only after its agent had handed back. The blind Dutch agent left `article_guess` empty for verbs and adjectives (98 empty, 42 de, 17 het). `validate-blind-pass`: blind pivot valid (157 rows); blind Dutch valid (157 rows); fit check valid (157 rows) on a copy with the `note` column emptied (`--answers fit`). Fit check: 149 FIT, 8 WEAK (akelig, doormaken, huiverig, overstuur, sentimenteel, aangrijpend, zalig, aarzeling), 0 WRONG; only the 8 WEAK rows have a note. The fit reader saw no other file, so its suggested texts must be checked against ar.json in the compare step. Outputs copied unchanged into `review/` before any comparison.

# Compare step (batch 15 = ar B2 batch 8, 2026-12-19)

**Inputs** (committed in cf643c5 before any comparison; validated by the PM step, see above): `review/ar-b2-8-blind-pivot-out.csv`
(sonnet), `review/ar-b2-8-blind-nl-out.csv` (sonnet, with `article_guess`; empty for the 98 verbs and adjectives),
`review/ar-b2-8-fit-out.csv` (second editor, strongest model, writer marks blanked: 149 FIT, 8 WEAK, 0 WRONG), writer marks
`review/ar-b2-8-writer-fit.csv` (128 FIT, 29 WEAK). Compare editor: a new agent that wrote neither the batch nor the fit check.
**Outputs:** result sheet `review/ar-b2-8-result.csv`, `review/ar-b2-8.findings.csv` (one row per word, `verdict` OK / WEAK / WRONG /
UNSURE; `severity` `unsure` for UNSURE, `style` for WEAK, blank for OK), owner sheet `review/ar-b2-8-owner.csv`, spot check
`review/ar-b2-8-spot-check.csv`. `precheck` in the result sheet is the second editor's fit mark.
**DeepL: not run** (`DEEPL_API_KEY` not set); `deepl` / `deepl_same` are blank, so every finding row goes to the owner.
**Collision check:** every suggested text and every blind Dutch text was compared with all 3,816 `ar` rows and 68 titles (exact,
vowel-only, and the stricter key that also folds hamza forms, `ى`/`ي` and `ة`/`ه`) by a scratch script outside the repository. The later
B2 words (positions 1257 to 1572) were read in the word list (lemma and en) before any sense call: tekenend (characteristic (telling)),
doorstaan (to endure), kansrijk, lauw, overdenken and fraai, grandioos, verbluffend are later words; none needs a text of this batch.

## Counts
- **Pivot pass** (our Arabic back to English, against en and tr): 154 match, 3 close, 0 mismatch. Close: doormaken ("to go through an
  ordeal": stronger than "a hard time"), piekeren ("to overthink": the rumination of tr kara kara düşünmek, the worry of en implied),
  dooddoener ("hackneyed reply, platitude": the cliché, not the "stopper"). A reading that equals tr counts as match: berouw ("deep
  regret" = tr derin pişmanlık), blauwdruk ("preliminary draft, blueprint" = tr taslak plan, rule 18), gevoelsmatig ("based on feeling" = tr
  hisse dayalı). aangrijpend "heartbreaking" counts as match with en harrowing and tr sarsıcı; zalig "blissful" matches en, not tr enfes
  (below).
- **Blind Dutch pass** (the blind writer's Arabic against ours): 69 match, 88 close, 0 mismatch. Match: 58 identical texts and 11 small
  form differences (an indefinite second term in ongeloof and wroeging, an indefinite object in intrigeren, a final case vowel in
  zorgeloos, a dropped preposition in hunkeren, vernemen, ontlenen and samenhangen, a dropped pronoun vowel in onomstreden and betwist,
  a vowel slip in tegenwicht). Close: **36 rows where the blind text is held by another row**: exact text of gezelligheid (affiniteit),
  stug (chagrijnig), vrolijk (uitgelaten), schaamte (verlegenheid), spijt (berouw), onrustig (overstuur), flexibel (veerkrachtig), bezorgd
  (rusteloos), optimistisch (optimist), besmettelijk (aanstekelijk), terughoudend (geremd), nerveus (gestrest), eng (griezelig), vervelend
  (ergerlijk), verkeerd (onjuist), verbergen (verhullen), redelijk (zinnig), toelichting (opheldering), verwachten (anticiperen), raden
  (gissen), virtueel (hypothetisch), idee (benul), compromis (middenweg), handig (pragmatisch), oplossen (ontrafelen), werkbaar
  (toepasbaar), bijwerking (neveneffect), controleren (verifiëren); nonchalant `لَا مُبَالٍ` written as one word (apathisch); a vowel-only
  twin of bezorgd (piekeren `قَلِقَ`), aarzelen (aarzeling `تَرَدُّد`), getal (opsommen `عَدَّدَ`), bijzonder (typerend `مُمَيِّز`), kaak
  (ontcijferen `فَكَّ`), nadenken (bezinning `تَأَمُّل`); a strict-key twin of rood (blozen `اِحْمَرَّ`). 4 texts kept for a later word
  (hoopgevend `مُبَشِّر` for kansrijk, kopzorg `هَمّ`, lusteloos `فَاتِر` for lauw, doordenken `تَدَبَّرَ` for overdenken). 1 the other sense of
  the Dutch word (bezeten `مَسْكُون` "possessed, haunted"; en obsessed and tr name ours). 47 synonyms, bare heads, neighbour senses or
  phrases, among them doormaken `مَرَّ بِتَجْرِبَة`, aangrijpend `مُؤَثِّرٌ جِدًّا` and zalig `هَنِيء` (below).
- **Article check** (59 nouns, 59 guesses: 42 de, 17 het): every stored article was looked up in the Woordenlijst (Taalunie lexicon
  service behind `woordenlijst.org`, one query per word): all 59 are accepted there, and **all 59 guesses equal the stored article: 0
  disagreements**, so no article owner row. **Two accepted articles:** hiaat (m/o there; stored het = guess). valkuil has two lemmas
  there, both m (de only). No other noun of the batch has two articles there.
- **Close/close rows (3):** doormaken (WEAK, optional text, below), piekeren and dooddoener (decided OK: see the findings sheet).
- **Fit verdicts (findings sheet):** 152 OK, 4 WEAK (doormaken, overstuur, aangrijpend, aarzeling), 0 WRONG, 1 UNSURE (zalig). Result
  sheet: 156 `OK`, 1 `owner`.
- **Three readers (ADR-019):** `npm run three-readers -- --lang ar --result review/ar-b2-8-result.csv --findings
  review/ar-b2-8.findings.csv --deepl <header-only file id,lang,dutch,mt> --dry-run`: 0 with a reading, 0 eligible, **0 released**, 1 held
  (class: zalig). Released ids: none.

## Fixes applied to `data/translations/ar.json`
**None.** No row meets the fix rule: where two readers agree, a rule blocks the text or the defect runs against en and tr.
Considered and **not applied**:
- **aarzeling** `شُعُورٌ بِالتَّرَدُّد` (second editor and blind Dutch both write `تَرَدُّد`): vowel-only twin of aarzelen `تَرَدَّدَ` (rule 10; rule
  14 puts the complement on the noun). WEAK.
- **doormaken** `مَرَّ بِمِحْنَة` (second editor "over-narrow, ordeal bakes in the object"; blind Dutch `مَرَّ بِتَجْرِبَة`, same head): the two
  readers want a wider sense, but en "(a hard time)" and tr "(zor dönemden) geçmek" both name the hardship; the editor's `عَاشَ تَجْرِبَة` is
  the exact text of meemaken and the blind text drops the hard time. The editor's other text `مَرَّ بِتَجْرِبَةٍ صَعْبَة` (free under every
  key, keeps the hard time, softer than "ordeal") is an optional suggestion. WEAK.
- **aangrijpend** `مُفْجِع` (writer WEAK (c) and second editor: reads "tragic", the "deeply moving" side weak; blind Dutch `مُؤَثِّرٌ جِدًّا`):
  one defect, but en harrowing and tr sarsıcı lead with the distressing side, which ours carries (pivot "heartbreaking"); the texts
  differ: `مُؤَثِّرٌ جِدًّا` is ontroerend `مُؤَثِّر` plus "very", and the editor's `مُهِزٌّ لِلْمَشَاعِر` uses `مُهِزّ`, not a standard form. WEAK.
- **overstuur** `مُضْطَرِبٌ نَفْسِيًّا` (writer WEAK (b), second editor WEAK for a clinical "mentally disturbed" reading): two different defects,
  and the pivot read "upset, emotionally distressed"; the blind text `مُضْطَرِب` is onrustig's. Optional `مُنْهَار` (free). WEAK.
- **zalig** `هَانِئ` (writer WEAK (a), second editor WEAK: "lovely, delicious" of tr enfes missing): no shared text (`رَائِعٌ جِدًّا`, `مُبْهِج`,
  blind `هَنِيء`, all free); en blissful and tr enfes name different senses, so the sense is the owner's call. UNSURE, owner row.

## The writer's two edge cases
- **ondragelijk** `لَا يُطَاق` (a verb form for an adjective): **kept, OK.** The pivot read "unbearable" (= en, tr dayanılmaz), the second
  editor marked it FIT; it is the set Arabic expression for "unbearable", masculine (`يُطَاق`, rule 9), as nonchalant `لَا مُبَالٍ`. The blind
  Dutch writer's adjective `غَيْرُ مُحْتَمَل` (free) also reads "improbable".
- **typerend** `مُمَيِّزٌ لِ` (adjective ending in a bare preposition): **kept, OK.** The pivot read "characteristic of" (= en typical
  (characteristic), tr karakteristik), the second editor marked it FIT; the bare `مُمَيِّز` (the blind Dutch text) is a vowel-only twin of
  bijzonder `مُمَيَّز`, so the head needs its complement; `لِ` is the "voor" of typerend voor, the governed-preposition form of rule 8, as
  the verbs with a final `بِ` / `لِ` and betwist `مُتَنَازَعٌ عَلَيْهِ`. Later B2 tekenend (characteristic (telling)) needs another text.

## The second editor's claims, checked
The fit reader saw no other file; its notes were checked against `ar.json`, the word list and the anchors:
- Suggested texts free under every key: `مُزْعِجٌ وَمُنَفِّر`, `مَرَّ بِتَجْرِبَةٍ صَعْبَة`, `مُتَوَجِّس`, `مُنْهَار`, `مُضْطَرِبٌ وَمُنْفَعِل`,
  `مُفْرِطُ الْعَاطِفَة`, `مُهِزٌّ لِلْمَشَاعِر`, `رَائِعٌ جِدًّا`, `مُبْهِج`. **Blocked:** `عَاشَ تَجْرِبَة` (exact text of meemaken), `تَرَدُّد` (vowel-only
  twin of aarzelen), `مُوحِش` (kept free in the writer step for a later word).
- akelig "too strong, repulsive": the blind writer wrote ours, the pivot read "nasty" first (en nasty, tr nahoş). OK.
- huiverig "only hesitant, near aarzeling": the blind writer wrote ours, the pivot read "hesitant, wary" (= en wary (hesitant)); kept for
  huiverig in batch 14; not a twin of aarzeling. OK.
- sentimenteel "over-broad, emotional": the blind writer wrote ours, the pivot read "sentimental". OK.
- doormaken, overstuur, aangrijpend, zalig, aarzeling: above.

## The writer's compound and culture-bound sense reads, checked
Every reading named in the writer step was set against en and tr and the pivot: leedvermaak "schadenfreude", uitlaatklep "outlet",
kopzorg "source of worry", meevaller "stroke of luck, windfall", eigenwaarde, zelfbeeld, wilskracht, tweestrijd, bijzaak, neveneffect,
minpunt, reikwijdte, valkuil "hidden trap" (tr gizli tuzak), graadmeter "gauge, yardstick", tegenwicht "counterweight", raamwerk,
drogreden, middenweg "middle path", blauwdruk "preliminary draft, blueprint", ongeloof "disbelief" (not `كُفْر`), dogma "rigid doctrine"
(tr katı inanç), bezeten "obsessed": all read as en or tr. dooddoener reads "hackneyed reply" (the cliché of tr; close/close, OK).
zalig is the one sense read that en and tr do not share (owner row).

## How the readers were weighed
- Writer vs second editor: both FIT 124, both non-FIT 4 (overstuur, aangrijpend, zalig, aarzeling), second editor only 4 (akelig,
  doormaken, huiverig, sentimenteel), writer only 25.
- Both non-FIT (4): 3 WEAK, 1 UNSURE (zalig, owner); none fixed (above).
- Second editor only (4): doormaken WEAK (pivot and blind writer lean the same way); akelig, huiverig, sentimenteel OK (the blind writer
  wrote ours each time).
- Writer only (25): all OK (nostalgisch, fascinerend, opgetogen, affiniteit, uitgelaten, verlegenheid, ondragelijk, verhit, idealiseren,
  gevoelsmatig, onbegrepen, optimist, aanstekelijk, geremd, gestrest, griezelig, apathisch, onwennig, onredelijk, opheldering, typerend,
  dooddoener, middenweg, toepasbaar, verifiëren): the second editor marked them FIT and the pivot read each as en or tr; where the blind
  writer wrote another text it is held by another row (14 of them) or no second reader names the defect.
- Writer's least-sure FIT rows: leegte, onmacht, opwinding, euforie, ontroerend, hiaat, vredig, obsessief, beroerd ("unwell, under the
  weather"), opgewonden and the pair onjuist / onwaar were read as en by the pivot (no swap); afschuw reads "disgust" (en horror
  (disgust); tr dehşet leans to horror; the blind writer wrote ours). OK.
- Confusables (check 5): as listed in the writer step; none is a twin under any key.
- Sensitive words (check 6): as the writer step; geremd `مَكْبُوت` read "inhibited, repressed", bezeten `مَهْوُوس` "obsessed" (the blind
  writer's `مَسْكُون` is the possessed sense). Nothing new.

## Owner rows (`review/ar-b2-8-owner.csv`, 1 line; tier in the question)
- **Tier 1:** none. **Tier 2, accept unless he objects (1):** zalig (en blissful vs tr enfes; recommended keep).
- **Tier 3, skip:** not listed: the 4 WEAK rows (optional suggestions in the findings sheet) and the rule rows of the writer step.
- No priority guide here: it is written once per owner-sheet group (G6 = batches 14 to 17) by the business analyst.

## Spot check (ADR-019) and native read
- **Draw:** `npm run spot-check -- draw --lang ar --seed 20261219 --result review/ar-b2-8-result.csv`: pool 156 (`OK` rows), 0 released,
  the tally does not force 50. Seed form copied from batch 14 (the date; batch 15 runs on 2026-12-19, so the same seed).
- **Sheet** `review/ar-b2-8-spot-check.csv`: 20 initial and 30 extension rows with en, our Arabic, the pivot reading and the blind Dutch
  Arabic; DeepL not read. Initial 20: dooddoener, doorzien, blauwdruk, relevantie, verwerpelijk, bezielen, huiverig, stressvol, humeur,
  fascinatie, kwellen, vredig, inleiden, toepasbaar, hiaat, wilskracht, gissen, ontroerend, tweestrijd, opwelling.
- **Rule:** 0 errors pass; 1 error adds the 30; 2 or more in the 20 fail. The read needs someone who reads Arabic; none is named.

## Notes for later batches (B2)
- Free and named here (exact, vowel-only and strict key): `مَرَّ بِتَجْرِبَةٍ صَعْبَة`, `مُتَوَجِّس`, `مُنْهَار`, `مُضْطَرِبٌ وَمُنْفَعِل`, `مُفْرِطُ
  الْعَاطِفَة`, `رَائِعٌ جِدًّا`, `مُبْهِج`, `هَنِيء`, `مَكْرُوب`, `مُتَعَلِّق`, `فَرْحَة`, `مَسْرُور`, `قِيمَةٌ ذَاتِيَّة`, `أَثَّرَ فِي`, `حَنِين`, `بُؤْس`,
  `غَيْرُ مُحْتَمَل`, `أَلْهَمَ`, `مُجْهِد`, `مُحْتَدّ`, `عَزِيمَة`, `سُخْط`, `وِجْدَانِيّ`, `مُثَبَّط`, `غَيْرُ وَاقِعِيّ`, `مُفَاجَأَةٌ سَارَّة`, `عَبَثِيّ`,
  `غَيْرُ مُرِيح`, `نَزْوَة`, `مَلُول`, `حَدَّدَ`, `عَقِيدَة`, `صِلَة`, `اِسْتِنْكَار`, `فَخّ`, `كَشَفَ`, `مَرْفُوض`, `عِبَارَةٌ مُبْتَذَلَة`, `تَوَافَقَ`,
  `حَاجَّ`, `كَاذِب`, `سَرْد`, `إِطَار`, `عَيْب`.
- tekenend (characteristic (telling), later B2) cannot take `مُمَيِّزٌ لِ` (typerend) or bare `مُمَيِّز` (twin of bijzonder); doorstaan (to
  endure) sits next to doormaken `مَرَّ بِمِحْنَة`.
- Taken or blocked (checked here): `عَاشَ تَجْرِبَة` (meemaken), `أُلْفَة` (gezelligheid), `مَرِن` (flexibel), `قَلِق` (bezorgd; bare `قَلِقَ` is
  its vowel-only twin), `تَوَقَّعَ` (verwachten), `فِكْرَة` (idee), `حَلَّ` (oplossen), bare `فَكَّ` (twin of kaak), `مُخِيف` (eng), `مُزْعِج`
  (vervelend), `مَعْقُول` (redelijk), `عَمَلِيّ` (handig).

## Not done here
No import (`import-roundtrip` / `import-review`), no `reviewed` or `review_source` change; no text in `ar.json` changed in this step;
`manifest.json`, `release/**`, `scripts/**`, `data/words*.json`, `data/annotations.json` and the other translation files untouched; `ar`
stays excluded. The batch 15 row of `review/ar-b1-b2-summary.md` is left to the PM after the merge.

## How long the owner needs
1 line (tier 2): about 1 minute. The 20-word native read: about 20 minutes, 30 more only after one error; it needs someone who reads
Arabic.
