# ar B2 batch 4 (run plan batch 11, 2026-12-19): writer step

**Words:** 157 B2 words, positions 472 to 628 of the B2 words in file order of `data/words-own.json`: `adj-organisch` ..
`noun-blauwalg`. Slice row `11,B2,157,adj-organisch,noun-blauwalg` of `review/ar-b1-b2-batches.csv`. 0 of the 157 were already in
`ar.json`; all 157 are `cefr` B2.
**Sheet names:** made with `npm run ar-slice -- --level b2 --batch 4` (the tool counts B2 batches within the level; `--batch 11` would
slice another batch), after the texts were written, so every file is `review/ar-b2-4-*`. First and last ids checked against the slice
row before writing and again in the generated sheets: `adj-organisch`, `noun-blauwalg`.
**Mix:** 115 nouns, 12 verbs, 30 adjectives. **Categories:** 119 `b2-science-health` (organisch .. cognitief), 38
`b2-environment-energy` (agrarisch .. blauwalg). All Dutch lemmas are at most 12 letters (paniekaanval, risicofactor, schizofrenie,
veganistisch, voedselketen, wisselvallig, wondermiddel, zenuwstelsel are the longest).
**State:** 157 rows appended after `verb-toedienen`, all `reviewed: false`, no `review_source`. No earlier row and no category title
changed (the 16 B2 titles were written in batch 8). No fit check, blind pass, compare step or DeepL yet.

## Writing rule
Rules 1 to 12 of `review/ar-a2-summary.md`, the A2 writing rule of `review/ar-a2-1.findings.md`, and rules 13 to 18 as settled on
2026-12-19 (`review/ar-b1-b2-rules.md`). Settled owner answers: none of the six changed words (doelstelling, zorgvuldig, motivatie,
vergaderen, werkvloer, stadsdeel) is in the slice; of the kept rows, ademen `تَنَفَّسَ الْهَوَاء` is the neighbour of inademen
`اِسْتَنْشَقَ` and bevallen `أَنْجَبَ` stays apart from miskraam and borstvoeding; moordenaar and plicht are not touched. No debt word is
in the slice and no text uses `دَيْن`. None of the open sense questions (aarde, attractie, broodje) is in the slice or used by a text
here. No text depends on a pending G2, G3 or G4 owner row. humaan is not in this slice (it must still not take `إِنْسَانِيّ`).

Notes from earlier batches applied: psyche not `نَفْس` (B1 batch 2 note: twin of adem `نَفَس`); verslaafde not `مُدْمِن` (B1 batch 2);
mantelzorg against mantelzorger `مُقَدِّمُ رِعَايَةٍ أُسَرِيَّة` (worded alike, `رِعَايَةٌ أُسَرِيَّة`); polikliniek against kliniek `عِيَادَة`;
reuk against geur `رَائِحَة`; inzameling not `جَمْعُ النُّفَايَات` (twin of inzamelen); verspilling `إِهْدَار` (named free in B1 batch 4);
natuurramp `كَارِثَةٌ طَبِيعِيَّة` leaves bare `كَارِثَة` free for a later ramp; faculteit/nier: nierfalen takes `كُلَوِيّ` (another
skeleton than `كُلْيَة` and `كُلِّيَّة`).

## New rules
None. Choices that lean on an existing precedent:
- **Definite object instead of a pause-form tanwin object:** reanimeren `أَجْرَى الْإِنْعَاش`, doseren `حَدَّدَ الْجُرْعَة`, mediteren
  `مَارَسَ التَّأَمُّل`. One indefinite object after a preposition where "a habit" reads right: afwennen `أَقْلَعَ عَنْ عَادَة`.
- **Verb with its governed preposition** (rule 8): revalideren `خَضَعَ لِلتَّأْهِيل`, afkicken `تَخَلَّصَ مِنَ الْإِدْمَان`.
- **Adjective written as an adjective, not a verb phrase:** dement `مُصَابٌ بِالْخَرَف`, alcoholvrij `خَالٍ مِنَ الْكُحُول`, rookvrij
  `خَالٍ مِنَ التَّدْخِين`; adjective idafa as `مُعْتَدِلُ الْآرَاء`: labiel `مُتَقَلِّبُ الْمِزَاج`, plantaardig `نَبَاتِيُّ الْأَصْل`;
  adjective plus adverb (rule 16): hygiënisch `نَظِيفٌ صِحِّيًّا`, traumatisch `صَادِمٌ نَفْسِيًّا`. One-word adjectives elsewhere.
- **Defective forms (rule 6):** alcoholvrij and rookvrij `خَالٍ`, voedzaam `مُغَذٍّ`, heilzaam `شَافٍ`.
- **Set phrase with a definite second term (rule 3):** sterfte `مُعَدَّلُ الْوَفَيَات`, inname `تَنَاوُلُ الدَّوَاء`, bloedgroep
  `فَصِيلَةُ الدَّم`, ondervoeding `سُوءُ التَّغْذِيَة`, triage `فَرْزُ الْمَرْضَى`, eetstoornis `اِضْطِرَابُ الْأَكْل`, reuk `حَاسَّةُ الشَّمّ`,
  hooikoorts `حُمَّى الْقَشّ`, menopauze `اِنْقِطَاعُ الطَّمْث`, the three sciences, windenergie, veehouderij, afvalwater, opwekking,
  uitlaatgas, akkerbouw, gaswinning, inzameling, recycling, hergebruik, waterbeheer, natuurbeheer, ouderenzorg, nachtrust. No text
  starts with `ال` (rule 13 not used).
- **Families worded alike** (check 4): doctors `طَبِيبُ ...` (gynaecoloog `طَبِيبُ نِسَاء`, oogarts `طَبِيبُ عُيُون`, kinderarts `طَبِيبُ
  أَطْفَال`, as huisarts); sciences `عِلْمُ ...` (genetica, virologie, ecologie, as psychologie `عِلْمُ النَّفْس`); organ failure
  hartfalen `قُصُورٌ قَلْبِيّ` / nierfalen `قُصُورٌ كُلَوِيّ`; muscle kramp `تَشَنُّجٌ عَضَلِيّ` / spierpijn `أَلَمٌ عَضَلِيّ`; persons
  vegetariër `شَخْصٌ نَبَاتِيّ` / verslaafde `شَخْصٌ مُدْمِن`; nervous overspanning `إِرْهَاقٌ عَصَبِيّ`, inzinking `اِنْهِيَارٌ عَصَبِيّ`,
  zenuwstelsel `جِهَازٌ عَصَبِيّ`; anaesthesia verdoving `تَخْدِير` / narcose `تَخْدِيرٌ عَامّ`; build lichaamsbouw `بِنْيَةٌ جَسَدِيَّة` /
  psyche `بِنْيَةٌ نَفْسِيَّة`; cells stamcel `خَلِيَّةٌ جِذْعِيَّة` / zonnecel `خَلِيَّةٌ شَمْسِيَّة`; "-free" alcoholvrij / rookvrij `خَالٍ مِنَ`;
  rubbish afval `قُمَامَة` (A1) with huisvuil `قُمَامَةٌ مَنْزِلِيَّة` and zwerfvuil `قُمَامَةٌ مُتَنَاثِرَة`; waste inzamelen `النُّفَايَات` with
  inzameling `تَجْمِيعُ النُّفَايَات`; mirror pair vitaal `حَيَوِيّ` / vitaliteit `حَيَوِيَّة` (as diplomatiek / diplomatie).

## Plant, animal and material names (the brief's nature words)
Common Arabic names: koolhydraat `كَرْبُوهِيدْرَات` (usual loanword, plural form), cholesterol `كُولِسْتِرُول`, insuline `إِنْسُولِين`,
biomassa `كُتْلَةٌ حَيَوِيَّة`, blauwalg `طَحَالِبُ زَرْقَاء`, proefdier `حَيَوَانُ تَجَارِب`, reuma `رُومَاتِيزْم`. Least sure: **blauwalg** (the
everyday name is plural "blue algae"; the exact البكتيريا الزرقاء starts with `ال`), **koolhydraat** (plural loanword; no singular in
use), afvalstof `مُخَلَّفَات` (plural).

## Qualifiers (batches 9 and 10: compare steps removed qualifiers that no rule needed)
Every qualifier in this batch is required by a rule or is the sense of the Dutch word itself:
- Rule 15 (an older row holds the plain gloss), 9 rows: medicatie `عِلَاجٌ دَوَائِيّ` (behandeling `عِلَاج`), vegetariër `شَخْصٌ نَبَاتِيّ`
  (vegetarisch `نَبَاتِيّ`), uitdroging `جَفَافُ الْجِسْم` (droogte `جَفَاف`), veganistisch `نَبَاتِيٌّ صِرْف`, verslaafde `شَخْصٌ مُدْمِن`
  (verslaafd `مُدْمِن`), polikliniek `عِيَادَةٌ خَارِجِيَّة` (kliniek `عِيَادَة`), hygiënisch `نَظِيفٌ صِحِّيًّا` (gezond `صِحِّيّ`, schoon `نَظِيف`),
  plantaardig `نَبَاتِيُّ الْأَصْل`, traumatisch `صَادِمٌ نَفْسِيًّا` (schokkend `صَادِم`).
- Rule 18 (sense follows tr where en is wider or narrower), 8 rows: medicatie (ilaç tedavisi), inname (`(ilaç) alımı`), overspanning
  `إِرْهَاقٌ عَصَبِيّ` (sinir yorgunluğu), psyche (ruhsal yapı), kramp `تَشَنُّجٌ عَضَلِيّ` (kas kasılması), uitdroging (vücudun susuz
  kalması), natuurbrand `حَرِيقُ غَابَات` (orman yangını), voetafdruk `بَصْمَةٌ كَرْبُونِيَّة` (karbon ayak izi).
- Rule 14 (verb complement against a twin), 2 rows: inenten `طَعَّمَ ضِدَّ الْمَرَض` (bare `طَعَّمَ` twins smaak `طَعْم`), mediteren
  `مَارَسَ التَّأَمُّل` (nadenken holds bare `تَأَمَّلَ`).
- Rule 10 only (the phrase avoids a twin), 4 rows: pijnstiller `مُسَكِّنُ أَلَم` (bare `مُسَكِّن` twins woning `مَسْكَن`), reuk (bare `شَمّ`
  twins ruiken `شَمَّ`), inzameling, dement (`خَرِف` twins dementie `خَرَف`); psyche also rule 10 (adem `نَفَس`).
- The sense of the Dutch word itself, not a qualifier: miskraam `إِجْهَاضٌ تِلْقَائِيّ` (bare `إِجْهَاض` is also abortion), sterfte (rate,
  = tr ölüm oranı), nachtrust `نَوْمُ اللَّيْل`, narcose `تَخْدِيرٌ عَامّ` (general), opwekking `تَوْلِيدُ الطَّاقَة` (en "of power", tr enerji
  üretimi), spierpijn, hersenletsel, the doctors and sciences.
- **One qualifier outside rules 14, 15, 16, 18:** bezwijken `مَاتَ مُتَأَثِّرًا بِالْمَرَض` carries "of the illness" from uk помирати (від
  хвороби) and the category; plain `مَاتَ` alone loses "succumb". WEAK (a), below; the fit check should look at it.
- Dropped while writing: specialisme first had `تَخَصُّصٌ طِبِّيّ` (en and uk say "medical"); no rule needs the qualifier and no row
  holds bare `تَخَصُّص`, so the row is bare `تَخَصُّص` (tr uzmanlık dalı). resistent stays bare `مُقَاوِم` for the same reason (WEAK, below).

## Rows on rules 13 to 18 and rule 10 (21 distinct rows)
- Rule 13 (definite start), rule 17 (titles): none.
- Rule 14, 2 rows: inenten, mediteren.
- Rule 15, 9 rows: medicatie, vegetariër, uitdroging, veganistisch, verslaafde, polikliniek, hygiënisch, plantaardig, traumatisch.
- Rule 16, 2 rows: hygiënisch, traumatisch (also rule 15).
- Rule 18, 8 rows: medicatie, uitdroging (both also rule 15), inname, overspanning, psyche, kramp, natuurbrand, voetafdruk.
- Rule 10 only, 4 rows: pijnstiller, reuk, inzameling, dement.
- Synonym choices where an older row holds the first gloss (writer sheet notes, not rule rows): bezwijken (overlijden `تُوُفِّيَ`, omkomen
  `لَقِيَ حَتْفَهُ`), vitaal `حَيَوِيّ` (levendig `مُفْعَمٌ بِالْحَيَوِيَّة`, actief `نَشِيط`), laaggelegen `وَاطِئ` (laag `مُنْخَفِض`), welbevinden
  `عَافِيَة` (welvaart `رَخَاء`), uitputting `إِنْهَاك` (vermoeidheid `تَعَب`), inademen `اِسْتَنْشَقَ` (ademen), heilzaam `شَافٍ` (nuttig
  `مُفِيد`), hartinfarct `جَلْطَةٌ قَلْبِيَّة` (hartaanval `نَوْبَةٌ قَلْبِيَّة`).

## Writer marks (`review/ar-b2-4-writer-fit.csv`: 132 FIT, 25 WEAK)
Same columns as the fit sheet (`id,dutch,pos,category,ar,fit,note`); a reason on each WEAK row and a note on every FIT row. The fit check
gets `review/ar-b2-4-fit-in.csv` with `fit` and `note` blank and must not see the writer sheet. WEAK by part of speech: 12 nouns, 2
verbs, 11 adjectives.
WEAK patterns:
- **(a) No short MSA term, a phrase or a loose rendering (12):** bezwijken `مَاتَ مُتَأَثِّرًا بِالْمَرَض`, revalideren `خَضَعَ لِلتَّأْهِيل`,
  infuus `مَحْلُولٌ وَرِيدِيّ` (the solution, not the device), koolhydraat `كَرْبُوهِيدْرَات`, dagbesteding `أَنْشِطَةٌ نَهَارِيَّة`,
  ongeneeslijk `عُضَال` (literary set adjective), hygiënisch `نَظِيفٌ صِحِّيًّا`, afvalstof `مُخَلَّفَات`, milieustraat `مَرْكَزُ إِعَادَةِ
  التَّدْوِير`, zwerfvuil `قُمَامَةٌ مُتَنَاثِرَة`, statiegeld `تَأْمِينُ الْعُبُوَّات` (also reads "insurance"), blauwalg `طَحَالِبُ زَرْقَاء`.
- **(b) Text chosen to stay apart from an older row (4):** hartinfarct `جَلْطَةٌ قَلْبِيَّة`, plantaardig `نَبَاتِيُّ الْأَصْل`, traumatisch
  `صَادِمٌ نَفْسِيًّا`, laaggelegen `وَاطِئ`.
- **(c) Second reading (9):** immuun `مَنِيع` ("impregnable"), vitaal `حَيَوِيّ` ("essential"), allergisch `تَحَسُّسِيّ` (clinical, not of a
  person), paranoïde `اِرْتِيَابِيّ` ("suspicious"), complicatie `مُضَاعَفَة` ("doubling"), resistent `مُقَاوِم` ("resistance fighter"),
  welbevinden `عَافِيَة` ("good health"), circulair `دَائِرِيّ` ("round"), vergroening `تَخْضِير` (planting green only).
- **(d) Qualifier the Dutch word does not carry:** none beyond bezwijken (counted under (a)); see "Qualifiers".
WEAK rate 15.9 per 100, between batch 10 (14.6) and batch 8 (17.2). The medical words mostly have fixed MSA terms (`ذُهَان`, `فُصَام`,
`صَرَع`, `شِرْيَان`, `فَصِيلَةُ الدَّم`, `عَمُودٌ فِقْرِيّ`); the weak rows are Dutch policy concepts (dagbesteding, milieustraat, statiegeld,
zwerfvuil), adjectives with no one-word form, and medical adjectives with a second reading.

## Rows the writer is least sure of (UNVERIFIED: no Arabic reader checked any row)
The 25 WEAK rows, most of all bezwijken, statiegeld, blauwalg, welbevinden, vergroening, laaggelegen and ongeneeslijk. Among the FIT rows:
heilzaam `شَافٍ` (also "satisfying, sufficient" of an answer), inheems `مَحَلِّيّ` ("local"; native species read `أَصْلِيّ` too, free),
behandelaar `مُعَالِج` (also "processor"), voorzorg `اِحْتِيَاط` (also "reserve"), veroudering `شَيْخُوخَة` (also "old age"), waanidee `وَهْم`
("illusion" as much as "delusion"), wisselvallig `مُتَقَلِّب` (en changeable; tr names the weather), natuurbeheer `صَوْنُ الطَّبِيعَة` (en
management, uk protection), menopauze `اِنْقِطَاعُ الطَّمْث` (blind writers may write `سِنُّ الْيَأْس`, free), autistisch `تَوَحُّدِيّ`,
mantelzorg `رِعَايَةٌ أُسَرِيَّة` (tr gönüllü not carried), organisch `عُضْوِيّ` (also "organic" food).

## Confusables inside the batch (check 5; none is a twin under any key)
- verdoving `تَخْدِير` and narcose `تَخْدِيرٌ عَامّ`; stoornis `اِضْطِرَاب` and eetstoornis `اِضْطِرَابُ الْأَكْل` (and onrust `اِضْطِرَابَات`).
- onvruchtbaar `عَقِيم` and steriel `مُعَقَّم`: one root, two words on purpose (infertile / sterilised).
- vitaal `حَيَوِيّ`, vitaliteit `حَيَوِيَّة`, biomassa `كُتْلَةٌ حَيَوِيَّة`, and levendig `مُفْعَمٌ بِالْحَيَوِيَّة` (B1).
- labiel `مُتَقَلِّبُ الْمِزَاج` and wisselvallig `مُتَقَلِّب`.
- allergie `حَسَاسِيَّة` and allergisch `تَحَسُّسِيّ` (next to gevoelig `حَسَّاس`).
- recycling `إِعَادَةُ التَّدْوِير`, milieustraat `مَرْكَزُ إِعَادَةِ التَّدْوِير`, hergebruik `إِعَادَةُ الِاسْتِخْدَام`, recyclen `أَعَادَ تَدْوِير` (B1).
- inname `تَنَاوُلُ الدَّوَاء` (noun) next to innemen `تَنَاوَلَ دَوَاء` (verb) and toedienen `أَعْطَى الدَّوَاء`.
- afwennen `أَقْلَعَ عَنْ عَادَة` and afkicken `تَخَلَّصَ مِنَ الْإِدْمَان`; verslaafde `شَخْصٌ مُدْمِن`, alcoholisme `إِدْمَانُ الْكُحُول`.
- uitputting `إِنْهَاك` and overspanning `إِرْهَاقٌ عَصَبِيّ`; inzinking `اِنْهِيَارٌ عَصَبِيّ`.
- psyche `بِنْيَةٌ نَفْسِيَّة` and lichaamsbouw `بِنْيَةٌ جَسَدِيَّة` (one head, two senses).
- organisch `عُضْوِيّ` next to lid `عُضْو` and lidmaatschap `عُضْوِيَّة`.

## Sensitive words (check 6)
miskraam, menstruatie, menopauze, ontlasting, onvruchtbaar, borstvoeding, dement, autistisch, paranoïde, schizofrenie, psychose,
verslaafde, alcoholisme, eetstoornis, proefdier: neutral MSA or medical terms for neutral Dutch words (menopauze takes the medical
`اِنْقِطَاعُ الطَّمْث`, not `سِنُّ الْيَأْس` "age of despair"; dement avoids the pejorative `خَرِف`). None offensive. No owner row from the
writer.

## Notes for later batches (B2)
- Taken here, so a later word needs another text: `عُضْوِيّ`, `طَفْرَة`, `اِنْتِظَام`, `اِحْتِيَاط`, `مَنِيع`, `اِضْطِرَاب`, `اِنْتِكَاسَة`, `بُرَاز`,
  `اِسْتَنْسَخَ`, `ذُهَان`, `حَيَوِيّ`, `حَيَوِيَّة`, `حَسَاسِيَّة`, `تَوَحُّدِيّ`, `بُلُوغ`, `إِنْهَاك`, `إِخْصَاب`, `اِرْتِيَابِيّ`, `شَيْخُوخَة`, `تَحَسُّسِيّ`,
  `بَكْتِيرِيّ`, `اِسْتَنْشَقَ`, `مُضَاعَفَة`, `رُهَاب`, `شَلَل`, `عَقِيم`, `صَرَع`, `فُصَام`, `شِرْيَان`, `مُعَالِج`, `مُقَاوِم`, `مُعَقَّم`, `عَلِيل`, `عُضَال`,
  `تَأْتَأَ`, `عَافِيَة`, `تَخَصُّص`, `تَخْدِير`, `وَهْم`, `حَرَكِيّ`, `شَهِيَّة`, `مُغَذٍّ`, `شَافٍ`, `مَعْرِفِيّ`, `زِرَاعِيّ`, `حِفَاظ`, `نَوَوِيّ`, `مَحَلِّيّ`,
  `اِنْبَعَثَ`, `إِهْدَار`, `مُتَقَلِّب`, `وَاطِئ`, `دَائِرِيّ`, `مُخَلَّفَات`, `تَخْضِير`, `صَادِمٌ نَفْسِيًّا`.
- Planned neighbours: **energiek** (later B2) next to vitaal `حَيَوِيّ`, levendig and actief: `مُفْعَمٌ بِالطَّاقَة` is free; **genereren**
  (later B2) next to opwekking `تَوْلِيدُ الطَّاقَة`: bare `وَلَّدَ` is blocked (vowel-only twin of jongen `وَلَد`), so it needs a complement
  (rule 14); **veerkrachtig** (later B2): `صُمُود` is taken (weerbaarheid); **waterleiding** (later B2) next to waterbeheer and drinkwater.
- Free and named here (exact, vowel-only and strict key): `مُرَاهَقَة`, `سِنُّ الْيَأْس`, `غَيْرُ قَابِلٍ لِلشِّفَاء`, `اِحْتِشَاءُ عَضَلَةِ الْقَلْب`,
  `مُصَابٌ بِالْحَسَاسِيَّة`, `اِقْتِصَادٌ دَائِرِيّ`, `رَفَاه`, `مُقَاوِمٌ لِلْأَدْوِيَة`, bare `تَشَنُّج`, `أَنْعَشَ`, bare `إِجْهَاض`, `حَيْض`, `مُسْتَوْطِن`,
  `أَصْلِيّ`, `تَعَافَى`, bare `نُفَايَات`, `فَضَلَات`, `مُفْعَمٌ بِالطَّاقَة`.
- Checked and blocked, for every later word: bare `طَعَّمَ` (smaak `طَعْم`), bare `تَأَمَّلَ` (nadenken), bare `مُسَكِّن` (woning `مَسْكَن`),
  bare `شَمّ` (ruiken `شَمَّ`), `خَرِف` (dementie `خَرَف`), bare `وَلَّدَ` (jongen `وَلَد`), bare `جَفَاف` (droogte), bare `مُنْخَفِض` (laag),
  `صَادِم` (schokkend), `لَقِيَ حَتْفَهُ` (omkomen), `تُوُفِّيَ` (overlijden), `مُفْعَمٌ بِالْحَيَوِيَّة` (levendig).

## Files for the next steps (all in `review/`)
- `ar-b2-4-fit-in.csv` (`id,dutch,pos,category,ar,fit,note`, answer columns blank): the second editor's fit check.
- `ar-b2-4-blind-pivot-in.csv` (`id,dutch,pos,ar,en_back`) and `ar-b2-4-blind-nl-in.csv` (`id,dutch,pos,ar_blind_nl,article_guess`):
  the blind sheets, 157 rows each, answer columns blank. Agent wording: as recorded in `review/ar-b1-2.findings.md`. 115 nouns for the
  article check.
- `ar-b2-4-writer-fit.csv`: the writer's marks; never copied into a scratch folder.

## Checks (writer step)
`npm run typecheck` clean; `npm test`: 564 tests, 563 pass, 0 fail, 1 skipped; `npm run validate`: content and audio valid
(`ar B1: 1164 translated, 0 reviewed (0 by round trip) / 1164 words`, `ar B2: 628 translated, 0 reviewed (0 by round trip) / 1572
words`, 5 `ar` vowel-only warnings, the same 5 as on `main`: bakken/brood, werken/werk, les/studeren, helpen/onderarm,
symptoom/breedte; none new). A pre-write script outside the repository compared every new text with all 3,031 earlier `ar` words and
68 titles and with the other new texts (exact, vowel-only, and the stricter key that also folds hamza forms, `ى`/`ي` and `ة`/`ه`). The
first run found 2 exact clashes, both fixed before the write: bezwijken `لَقِيَ حَتْفَهُ` (held by omkomen) and traumatisch `صَادِم` (held by
schokkend). The final run: 0 exact, 0 vowel-only, 0 strict-key pairs. Every new text is NFC, without tatweel or bidirectional controls;
a second script checked that every letter carries a mark except long vowels, `ة`, a sun-letter lam after the article (also after `لِ`) and
the pausal last letter, and that every non-final word of a phrase ends in its case vowel or is a particle or ends in a long vowel (`عَنْ`,
`مِنَ`, `أَجْرَى`, `حُمَّى`). `validate-blind-pass` on the writer sheet against `fit-in.csv`: valid (157 rows). The ar text in
`fit-in`, `writer-fit` and `blind-pivot-in` equals `ar.json` on all 157 rows. DeepL: not read (`DEEPL_API_KEY` not set; advisory only).

## Not done here
No import, no `reviewed` or `review_source` change, no earlier `ar` row or title changed; `manifest.json`, `release/**`, `scripts/**`,
`data/words*.json`, `data/annotations.json` and the other translation files untouched; `ar` stays excluded. Bookkeeping: the batch 10
row (PR #220) and the close of owner-sheet group G4 (batches 8 to 10: 2 + 6 + 2 = 10 rows) added to `review/ar-b1-b2-summary.md`.

## Agent instructions used and validation of the three outputs (PM)
Same wording and layout as batch 2 (recorded under "Agent instructions used" in `review/ar-b1-2.findings.md`), with the file prefix `ar-b2-4`; scratch folders `/tmp/ar-b2-4/{fit,blind-pivot,blind-nl}/` outside the repository, one input sheet each. The three agents were told to write their output once, complete; every output was validated only after its agent had handed back. `validate-blind-pass`: blind pivot valid (157 rows); blind Dutch valid (157 rows); fit check valid (157 rows) on a copy with the `note` column emptied (`--answers fit`). Fit check: 147 FIT, 10 WEAK (bezwijken, inname, psyche, ziekelijk, hygiënisch, waanidee, heilzaam, inheems, voetafdruk, inzameling), 0 WRONG; only the 10 WEAK rows have a note. Blind Dutch: the agent wrote "-" (not empty) in `article_guess` for the 42 verbs and adjectives (88 de, 27 het for the 115 nouns); the validator accepts it and the compare step must treat "-" as "no article". Outputs copied unchanged into `review/` before any comparison.

# Compare step (batch 11 = ar B2 batch 4, 2026-12-19)

**Inputs** (committed in dd04347 before any comparison; validated by the PM step, see above): `review/ar-b2-4-blind-pivot-out.csv`
(sonnet), `review/ar-b2-4-blind-nl-out.csv` (sonnet, with `article_guess`; "-" for the 42 verbs and adjectives, read as "no article"
and written blank in the result sheet), `review/ar-b2-4-fit-out.csv` (second editor, strongest model, writer marks blanked: 147 FIT,
10 WEAK, 0 WRONG), writer marks `review/ar-b2-4-writer-fit.csv` (132 FIT, 25 WEAK). Compare editor: a new agent that wrote neither the
batch nor the fit check.
**Outputs:** result sheet `review/ar-b2-4-result.csv`, `review/ar-b2-4.findings.csv` (one row per word, `verdict` OK / WEAK / WRONG /
UNSURE; `severity` `unsure` for UNSURE, `style` for WEAK, blank for OK; the two article rows have `field` `article`), owner sheet
`review/ar-b2-4-owner.csv`, spot check `review/ar-b2-4-spot-check.csv`. `precheck` in the result sheet is the second editor's fit mark.
**DeepL: not run** (`DEEPL_API_KEY` not set); `deepl` / `deepl_same` are blank, so every finding row goes to the owner.
**Collision check:** every suggested text and every blind Dutch text was compared with all `ar` rows and titles (exact, vowel-only,
and the stricter key that also folds hamza forms, `ى`/`ي` and `ة`/`ه`) by a scratch script outside the repository.

## Counts
- **Pivot pass** (our Arabic back to English, against en and tr): 154 match, 3 close, 0 mismatch. Close: bezwijken ("to die from an
  illness", narrower than en to succumb), labiel ("moody", a shade weaker than unstable (mentally)), natuurbeheer ("nature
  conservation"; en and tr say management). A reading that equals tr counts as match (sterfte, inname, overspanning, natuurbrand,
  voetafdruk); menstruatie "menstrual cycle" is match (`دَوْرَةٌ شَهْرِيَّة` is the everyday word for the period).
- **Blind Dutch pass** (the blind writer's Arabic against ours): 101 match, 56 close, 0 mismatch. Match includes case endings, a missing
  hamzat al-wasl vowel, an indefinite second term (bloedgroep, afvalwater, hergebruik) and spelling, vowel or number variants
  (ontlasting `بِرَاز`, wervelkolom `فَقْرِيّ`, diëtist, cholesterol, veehouderij `الْمَوَاشِي`). Close: 12 rows where the blind text is held
  by another row (exact text of vaccineren, vegetarisch (twice), droogte, verslaafd, nadenken, gezond, schokkend, laag; a vowel-only twin
  of adem (psyche `نَفْس`), ruiken (reuk `شَمّ`), verzamelen (inzameling `جَمْع`)); 43 synonyms, bare heads, singulars, loanwords or the
  colloquial term (menopauze `سِنُّ الْيَأْس`); 1 other reading of a two-sense word (bezwijken "to give in", `اسْتَسْلَمَ`).
- **Article check** (115 nouns, 115 guesses): every stored article was looked up in the Woordenlijst (Taalunie, `woordenlijst.org`, one
  query per word): all 115 are accepted there. 113 guesses equal the stored article. **2 disagreements:** cholesterol (stored de, guess
  het) and reuma (stored de, guess het); the Woordenlijst lists **both articles** for each (cholesterol m/o, reuma v/o), so both readings are
  correct; owner rows (ADR-012: every article disagreement goes to the owner), recommended keep de. **waanidee** also has two accepted
  articles (Woordenlijst v/o); stored het = the guess. No other noun of the batch has two articles in the Woordenlijst.
- **Close/close rows (2), decided here:** labiel (blind `مُتَقَلْقِل` "unsteady") kept, OK: `مُتَقَلِّبُ الْمِزَاج` is the usual Arabic for
  emotionally labile; natuurbeheer (blind `إِدَارَة الطَّبِيعَة`) kept, OK: `صَوْنُ الطَّبِيعَة` is what natuurbeheer does (uk охорона
  природи); the free `إِدَارَةُ الطَّبِيعَة` would follow en and tr word for word. bezwijken is close/close too but has a finding (owner row).
- **Verdicts (findings sheet):** 150 OK, 4 WEAK (hygiënisch, heilzaam, inheems, waanidee), 0 WRONG, 3 UNSURE (bezwijken; the articles of
  cholesterol and reuma). Result sheet: 154 `OK`, 3 `owner`.
- **Three readers (ADR-019):** `npm run three-readers -- --lang ar --result review/ar-b2-4-result.csv --findings
  review/ar-b2-4.findings.csv --deepl <header-only file id,lang,dutch,mt> --dry-run`: 0 with a reading, 0 eligible, **0 released**, 3 held
  (class: bezwijken; not-text: cholesterol, reuma). Released ids: none.

## Fixes applied to `data/translations/ar.json`: none
No row met the fix rule (two independent readers agree on the defect and on the same better text, and every settled rule holds).
Considered and **not applied**:
- **bezwijken** `مَاتَ مُتَأَثِّرًا بِالْمَرَض` (writer and second editor WEAK; the editor's first option and the blind Dutch writer both
  name `اِسْتَسْلَمَ`, free under every key): the change is a sense choice, not a text fix. Ours is the dying sense (uk помирати (від
  хвороби), category science-health); `اِسْتَسْلَمَ` is "to give in, surrender" (tr yenik düşmek). **zwichten** (B2, later batch, en "to give
  in") needs exactly that sense, so the two prompts would be confusable (check 5). Owner row, recommended keep.
- **hygiënisch** (writer and second editor WEAK): the editor and the blind writer both name `صِحِّيّ`, exact text of adj-gezond
  (uniqueness, rule 15). The editor's other option `مُرَاعٍ لِلنَّظَافَة` (free) is one reader's. WEAK.
- **heilzaam** (second editor WEAK, the writer named the same second reading "conclusive"): the editor and the blind writer both name
  `نَافِع` (free), but it drops the healing sense of both anchors (en beneficial (healing), tr şifalı; rule 18), and nuttig holds `مُفِيد`.
  WEAK, optional.
- **inname** (second editor and blind writer: bare `تَنَاوُل`, free): rule 18 (tr (ilaç) alımı) makes the narrow sense deliberate; bare
  `تَنَاوُل` also reads "dealing with (a topic)". OK.
- **psyche** (second editor and blind writer: `نَفْس`): a vowel-only twin of adem `نَفَس` (rule 10); `النَّفْس` starts with `ال` (rule 13:
  an indefinite form exists); ours = tr ruhsal yapı (rule 18). OK.
- **inzameling** (second editor and blind writer: `جَمْع`): a vowel-only twin of verzamelen `جَمَعَ` (rule 10); en and tr both say "(of
  waste)". OK.

## The second editor's claims, checked
The fit reader saw no other file; its notes were checked against `ar.json`, the word list and the anchors:
- No note claims "same as another word" this time. Its suggested texts: `اِسْتَسْلَمَ`, bare `تَنَاوُل`, `نَفْسِيَّة`, `مِعْلَال`, `مَرَضِيّ`,
  `مُرَاعٍ لِلنَّظَافَة`, `فِكْرَةٌ وَهْمِيَّة`, `ضَلَالَة`, `نَافِع`, `مُفِيدٌ لِلصِّحَّة`, `أَصْلِيّ`, `مُسْتَوْطِن`, `بَصْمَةُ قَدَم`, `بَصْمَةٌ بِيئِيَّة`,
  bare `تَجْمِيع` are free under every key; `صِحِّيّ` (gezond, exact), `جَمْع` (verzamelen, vowel-only) and `نَفْس` (adem, vowel-only) are
  blocked; `النَّفْس` breaks rule 13.
- "Over-narrow" on inname, voetafdruk, inzameling: each narrow sense is what tr (and for inzameling en too) names; rule 18 settles it. OK.
- ziekelijk "second sense morbid": en sickly (unhealthy) and tr hastalıklı anchor the sense ours carries. OK.
- inheems and waanidee: the writer had named the same point among the rows he is least sure of (and `أَصْلِيّ` as free); the blind
  writer wrote ours both times and the pivot read "native" and "delusion". WEAK, optional texts `أَصْلِيّ` and `فِكْرَةٌ وَهْمِيَّة`.

## How the readers were weighed
- Writer vs second editor: both FIT 124, both WEAK 2 (bezwijken, hygiënisch), writer only 23, second editor only 8.
- Second editor only (8): heilzaam, inheems, waanidee WEAK (above); inname, psyche, ziekelijk, voetafdruk, inzameling OK (above).
- Writer only (23): all OK (immuun, hartinfarct, vitaal, infuus, koolhydraat, revalideren, paranoïde, dagbesteding, allergisch,
  complicatie, resistent, ongeneeslijk, welbevinden, traumatisch, plantaardig, laaggelegen, circulair, afvalstof, milieustraat,
  vergroening, zwerfvuil, statiegeld, blauwalg); the second editor and the pivot read them as meant, and no second reader names the
  writer's alternative (hartinfarct: writer `اِحْتِشَاءُ عَضَلَةِ الْقَلْب`, blind `احْتِشَاء الْقَلْب`; ongeneeslijk: writer `غَيْرُ قَابِلٍ لِلشِّفَاء`,
  blind `مُسْتَعْصٍ`).
- Confusables (check 5): bezwijken / zwichten (above); inenten `طَعَّمَ ضِدَّ الْمَرَض` and vaccineren `لَقَّحَ` (the blind writer wrote
  vaccineren's text); heilzaam `شَافٍ` and nuttig `مُفِيد`. None is a twin under any key.
- Sensitive words: the fifteen neutral words the writer named (miskraam .. proefdier); none offensive, no owner row.

## Owner rows (`review/ar-b2-4-owner.csv`, 3 lines; tier in the question)
- **Tier 1, must read:** none.
- **Tier 2, accept unless he objects (3):** bezwijken (keep "died of the illness"), cholesterol (keep de), reuma (keep de).
- **Tier 3, skip:** not listed: the 4 WEAK rows (optional suggestions in the findings sheet) and the rule rows of the writer step.
- No priority guide here: it is written once per owner-sheet group (G5 = batches 11 to 13) by the business analyst.

## Spot check (ADR-019) and native read
- **Draw:** `npm run spot-check -- draw --lang ar --seed 20261219 --result review/ar-b2-4-result.csv`: pool 154 (`OK` rows), 0 released,
  the tally does not force 50. Seed form copied from batch 10 (the date; batch 11 runs on 2026-12-19, so the same seed).
- **Sheet** `review/ar-b2-4-spot-check.csv`: 20 initial and 30 extension rows with en, our Arabic, the pivot reading and the blind Dutch
  Arabic; DeepL not read. Initial 20: afkicken, labiel, ziekelijk, complicatie, allergisch, specialisme, bacterieel, voedzaam,
  gaswinning, placebo, natuurramp, wondermiddel, doseren, waterbeheer, alcoholvrij, vrijkomen, risicofactor, psychose, kramp, inzinking.
- **Rule:** 0 errors pass; 1 error adds the 30; 2 or more in the 20 fail. The read needs someone who reads Arabic; none is named.

## Notes for later batches (B2)
- **zwichten** (later B2, "to give in"): `اِسْتَسْلَمَ` is free and fits it; bezwijken keeps the dying sense unless the owner says otherwise.
- Free and named here (exact, vowel-only and strict key): `اِسْتَسْلَمَ`, `نَافِع`, `أَصْلِيّ`, `مُسْتَوْطِن`, `فِكْرَةٌ وَهْمِيَّة`, `ضَلَالَة`,
  `مَرَضِيّ`, `مِعْلَال`, `مُرَاعٍ لِلنَّظَافَة`, `مُفِيدٌ لِلصِّحَّة`, `إِدَارَةُ الطَّبِيعَة`, `بَصْمَةُ قَدَم`, `بَصْمَةٌ بِيئِيَّة`, bare `تَنَاوُل`, bare
  `تَجْمِيع`, bare `بَصْمَة`.
- Taken or blocked (checked here): `لَقَّحَ` (vaccineren), `صِحِّيّ` (gezond), bare `جَمْع` (twin of verzamelen `جَمَعَ`), bare `نَفْس` (twin of
  adem `نَفَس`).

## Not done here
No import (`import-roundtrip` / `import-review`), no `reviewed` or `review_source` change; `ar.json` unchanged in this step;
`manifest.json`, `release/**`, `scripts/**`, `data/words*.json`, `data/annotations.json` and the other translation files untouched; `ar`
stays excluded.

## How long the owner needs
3 lines (0 to read, 3 to accept): about 2 minutes. The 20-word native read: about 20 minutes, 30 more only after one error; it needs
someone who reads Arabic.
