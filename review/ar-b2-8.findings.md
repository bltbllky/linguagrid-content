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
