# ar A2: owner priority guide (81 owner rows)

A reading guide for `review/ar-a2-{1..6}-owner.csv`. It changes no text, fills no `decision` column and sets no `reviewed` flag. Nothing is imported.
"2E" = second editor (fit check); "blind NL" = blind Dutch-to-Arabic writer; "pivot" = blind Arabic-to-English reader. DeepL was not read in any batch.

## What to answer (about 30 minutes, then the native reads)
Reply in one message, for example: "Global rules: accept. Tier 2: all accept. Tier 3: accept all recommendations. Tier 1: 1.1 yes, 1.2 no, ...". I fill the CSV columns and the import files from that.

| Tier | Rows | What it holds | Honest time |
|---|---|---|---|
| 1 must read | 21 | a wrong answer changes the meaning, or touches an earlier owner decision (boodschap, aarde, pond, lengte, herstellen) | 15-20 min (about 50 s a row) |
| 2 accept unless you object | 46 | 35 applied fixes backed by two independent readers or a dictionary, plus 11 keep rows already confirmed by en and the pivot | 8-10 min to skim, 2 min if you only say "all accept" |
| 3 style, skip for now | 14 | vowel marks, register, article only, category only: no meaning can change | 2 min for the one sentence "accept all recommendations" |
| Global rules and 2 open items | 3 + 2 | see below | 3 min |

Honest total for the owner sheets: about 30 minutes (25 only if Tier 2 is a plain "all accept"). The spot-check native reads are separate: 6 samples of 20 Arabic words with the English beside them; a reader who knows Arabic needs 10-15 minutes per sample, one who has to check each vowelled word 20 minutes (the summary's figure). Plan 1.5 to 2 hours for all six, and do them after the tiers. One error in a 20 adds 30 words (+10 min); two errors fail that batch.

## Ranking logic
1. Tier 1 first within itself: conflicts with an owner decision or between languages (aarde, attractie, boodschap, pond, lengte, broodje), then applied fixes that only one side backs (nicht, eigen, pakken, lukken, schelen, geloven), then single-reader suggestions that change meaning (manager, personeel, keuze, lenen, halte, dijk, vechten, lief, praktisch/handig). Inside the tier the rows are listed by batch; the three groups above are the order of risk if you want to read the worst first (the conflicts with your earlier decisions or tr are boodschap 1.3, pond 1.15, lengte 1.16, aarde 1.17, attractie 1.18, broodje 1.21).
2. Tier 2 is ordered by batch. Two independent readers (2E plus blind NL, or a dictionary) agree with the applied text, so the likely answer is yes.
3. Tier 3 rows are optional: the answer cannot alter what the learner reads.

## Three global style rules (accept in one sentence)
Say "accept rules a, b, c" and the batches follow them; they are already applied in the data, except where noted in the open items.
- **a. Case vowel on the first word** of a noun-adjective or idafa phrase: `حَدِيقَةٌ عَامَّة`, `طَبِيبُ أَسْنَان` (PM call 2026-12-13, the A1 precedent).
- **b. Pause form on a final noun object** after a verb: `رَكِبَ دَرَّاجَة`, `طَرَقَ الْبَاب` (PM call, batch 2); no tanwin on the last word.
- **c. Defective nouns and adjectives take tanwin** (`نَادٍ`, `مُحَامٍ`, `مُرْتَخٍ`), and no text starts with a sukun (`تِرَام`, `غِرَام`).

## Batch 1 open mismatches (both depend on rules a and b)
- **A. ongezond (first-word case vowel).** Ours `غَيْر صِحِّيّ` lacks the vowel that rule a gives the first word. Suggested `غَيْرُ صِحِّيّ`. Meaning unchanged (also row 3.1). Yes = accept the suggested vowel. If you accept rule a, say yes here.
- **B. afvallen (pause form).** The applied fix `خَسِرَ وَزْنًا` has tanwin on its final object, which rule b does not allow (the other A2 verbs use the pause form). Pause form would be `خَسِرَ وَزْن`. Both readers wrote the tanwin form, so the meaning is the same either way (also row 2.4). Say: "afvallen: pause form" or "afvallen: keep tanwin".


## Tier 1: must read (21 rows, about 15-20 minutes)
Answer per number: "yes" takes the proposal, "no" keeps the current text, or name the alternative.

| # | batch | id | Dutch | current Arabic | proposal | evidence | yes means |
|---|---|---|---|---|---|---|---|
| 1.1 | 1 | noun-manager | manager | مَسْؤُول | change to مُدِيرُ قِسْم | 2E only; pivot read "person in charge", blind NL wrote مُدِير (taken by directeur) | text becomes "department manager"; no: keep مَسْؤُول (wider) |
| 1.2 | 1 | noun-personeel | personeel | طَاقَم | change to طَاقَمُ الْعَمَل | 2E only; pivot read our text as "staff"; blind NL مُوَظَّفُون | text widens; no: keep طَاقَم (also defensible) |
| 1.3 | 2 | noun-nicht | nicht | اِبْنَةُ عَمٍّ أَوْ أَخ | applied: اِبْنَةُ الْعَمّ -> اِبْنَةُ عَمٍّ أَوْ أَخ (cousin or niece) | writer + 2E marked WEAK; blind NL wrote the old اِبْنَة العَمّ; pivot "female cousin"; en is "cousin (female)" | new wide text stays (cousin or niece, as A1 neef); no: back to cousin only |
| 1.4 | 2 | noun-keuze | keuze | خِيَار | change to اِخْتِيَار | 2E only; pivot "choice, option"; خِيَار also means cucumber | text becomes اِخْتِيَار; no: keep خِيَار |
| 1.5 | 2 | verb-lenen | lenen | اِسْتَعَارَ | change to اِقْتَرَضَ (borrow money) | 2E only; pivot "borrow"; blind NL agrees with ours | text becomes borrow money; no: keep اِسْتَعَارَ (borrow an object) |
| 1.6 | 2 | noun-halte | halte | مَوْقِف | change to مَوْقِفُ حَافِلَة (bus stop) | 2E only; blind NL wrote مَحَطَّة (station); pivot "stop" | text narrows to bus stop; no: keep مَوْقِف |
| 1.7 | 2 | noun-dijk | dijk | سَدّ | change to سَدٌّ تُرَابِيّ (earth embankment) | 2E only; pivot read سَدّ as "dam" (en dyke); blind NL also سَدّ | text narrows to earth embankment; no: keep سَدّ (reads dam) |
| 1.8 | 2 | noun-boodschap | boodschap | رِسَالَة | keep رِسَالَة (message) | owner B17/A3 (message, tr mesaj) vs 2E WRONG and blind NL (groceries مُشْتَرَيَات); pivot "message" | keep message as you decided; category a2-shopping stays a misfit and bericht needs another text later |
| 1.9 | 3 | adj-eigen | eigen | خَاصٌّ بِهِ | applied: خَاصّ -> خَاصٌّ بِهِ (his own) | writer + 2E marked WEAK; pivot and blind NL both kept bare خَاصّ (not two readers on the fix) | "his own" stays; no: back to bare خَاصّ |
| 1.10 | 3 | adj-lief | lief | طَيِّب | keep طَيِّب (alt حُلْو) | 2E FIT; pivot read "kind" (close to aardig); blind NL لَطِيف (is leuk) | keep طَيِّب; say "حُلْو" if you want sweet/cute (informal) |
| 1.11 | 4 | verb-pakken | pakken | اِلْتَقَطَ | applied: قَبَضَ عَلَى -> اِلْتَقَطَ (alt تَنَاوَلَ) | writer + 2E WEAK; pivot read the old as "seize"; blind NL يَأْخُذُ; oppakken will need another text | اِلْتَقَطَ stays; or say تَنَاوَلَ |
| 1.12 | 4 | verb-lukken | lukken | تَمَكَّنَ مِنْ | applied: تَوَفَّقَ -> تَمَكَّنَ مِنْ (managed to) | writer + 2E WEAK; pivot "succeed"; blind NL يَنْجَحُ (is slagen) | "managed to" stays; no: back to تَوَفَّقَ (rare) |
| 1.13 | 5 | verb-schelen | schelen | اِكْتَرَثَ | applied: فَرَقَ -> اِكْتَرَثَ (to care) | writer WEAK, 2E WRONG; pivot read old as "make a difference"; blind NL اِخْتَلَفَ (other sense); fits en/tr "care" | "to care" stays; no: back to فَرَقَ |
| 1.14 | 5 | verb-geloven | geloven | صَدَّقَ | applied: آمَنَ بِ -> صَدَّقَ (alt اِعْتَقَدَ) | writer + 2E WEAK; pivot "believe in" and blind NL آمَنَ both read the old text; so old is a real reading | صَدَّقَ stays; or say "keep آمَنَ بِ" / اِعْتَقَدَ |
| 1.15 | 5 | noun-pond | pond | رِطْل | change to نِصْفُ كِيلُو (half a kilo) | 2E only; owner a1a2 B5 tr yarım kilo, en kept "pound"; both blind readers read pound for رِطْل | Arabic = half a kilo as tr; no: keep رِطْل (regional weight) |
| 1.16 | 5 | noun-lengte | lengte | طُول | change to طُولُ الْقَامَة (body height) | 2E only; owner D21 en "height (of a person)", tr boy; pivot "length, height" | text = body height; no: keep طُول |
| 1.17 | 5 | noun-aarde | aarde | كَوْكَبُ الْأَرْض | change to تُرْبَة (soil) | writer + 2E both flag it; owner D10 en "earth", tr toprak (soil); ours is planet (كَوْكَبُ الْأَرْض), pivot "planet Earth" | Arabic follows tr (soil); no: keep planet and tr/en must move |
| 1.18 | 5 | noun-attractie | attractie | مَعْلَمٌ سِيَاحِيّ | change to لُعْبَةُ مَلَاهٍ (fairground ride) | writer + 2E flag it; tr eğlence aracı (ride); ours is tourist sight, pivot and blind NL agree with ours | Arabic follows tr (ride); no: keep sight and tr/en must move |
| 1.19 | 6 | adj-praktisch | praktisch | ذُو طَابَعٍ عَمَلِيّ | swap: handig -> سَهْلُ الِاسْتِعْمَال, praktisch -> عَمَلِيّ | writer WEAK, 2E WRONG on the old نَفْعِيّ; pivot "practical", blind NL عَمَلِيّ; your own earlier option | swap applied at import; no: keep applied ذُو طَابَعٍ عَمَلِيّ |
| 1.20 | 6 | verb-vechten | vechten | قَاتَلَ | change to تَعَارَكَ | 2E only; blind NL and pivot keep قَاتَلَ (fight in war) | text becomes brawl/scuffle sense; no: keep قَاتَلَ |
| 1.21 | 6 | noun-broodje | broodje | رَغِيفٌ صَغِير | keep رَغِيفٌ صَغِير (bread roll) | writer WEAK, 2E FIT; en "bread roll" matches ours, pivot "small loaf"; tr sandviç and blind NL سَنْدُوِيتْش differ | keep follows en; "sandwich" means en must move too |

## Tier 2: accept unless you object (46 rows)
Say "Tier 2: all accept" or list the numbers you object to. In this tier "yes" always means the proposal stands: an applied fix stays in the data (it is applied now, `reviewed` false) or a keep row is kept. Every applied row shows old -> new and which readers agreed.

| # | batch | id | Dutch | current Arabic | proposal | evidence | yes means |
|---|---|---|---|---|---|---|---|
| 2.1 | 1 | noun-pen | pen | قَلَمٌ جَافّ | applied: قَلَم جَاف -> قَلَمٌ جَافّ (shadda) | 2E WRONG on the old; pivot "ballpoint pen"; case vowel by style rule 4 | fix stays |
| 2.2 | 1 | noun-kin | kin | ذَقَن | applied: ذَقْن -> ذَقَن (vowels) | 2E + blind NL both ذَقَن; pivot "chin" | fix stays |
| 2.3 | 1 | noun-map | map | مِلَفّ | applied: مُجَلَّد -> مِلَفّ (folder) | 2E + blind NL both مِلَفّ; pivot "folder" | fix stays |
| 2.4 | 1 | verb-afvallen | afvallen | خَسِرَ وَزْنًا | applied: خَسِرَ وَزْنَهُ -> خَسِرَ وَزْنًا (see open mismatch B) | 2E + blind NL both indefinite object (blind NL فَقَدَ); pivot "lose weight" | fix stays (tanwin form), or pause form خَسِرَ وَزْن per rule b |
| 2.5 | 1 | noun-ijs | ijs | جَلِيد | keep جَلِيد (ice) | pivot "ice" confirms en; blind NL took ice cream (بُوظَة); 2E FIT | keep |
| 2.6 | 1 | noun-bank | bank | أَرِيكَة | keep أَرِيكَة (couch) | pivot "sofa" confirms en; blind NL took money bank; 2E FIT | keep |
| 2.7 | 1 | noun-cijfer | cijfer | دَرَجَة | keep دَرَجَة (school mark) | pivot "grade" confirms en; blind NL took digit; 2E FIT | keep |
| 2.8 | 2 | noun-advocaat | advocaat | مُحَامٍ | applied: مُحَامِي -> مُحَامٍ | writer + 2E + blind NL all مُحَامٍ (rule c) | fix stays |
| 2.9 | 2 | noun-club | club | نَادٍ | applied: نَادِي -> نَادٍ | 2E + blind NL both نَادٍ (rule c) | fix stays |
| 2.10 | 2 | noun-tram | tram | تِرَام | applied: تْرَام -> تِرَام (no initial sukun) | 2E; spelling rule; blind NL تْرَام (the error) | fix stays |
| 2.11 | 2 | noun-formulier | formulier | اِسْتِمَارَة | applied: نَمُوذَج -> اِسْتِمَارَة (form) | 2E + blind NL both اِسْتِمَارَة; pivot read old as "form, model" | fix stays |
| 2.12 | 2 | verb-invullen | invullen | مَلَأَ اِسْتِمَارَة | applied: مَلَأَ نَمُوذَجًا -> مَلَأَ اِسْتِمَارَة | follows formulier; 2E FIT; pivot "fill out a form" | fix stays |
| 2.13 | 2 | verb-verlaten | verlaten | غَادَرَ | applied: تَرَكَ -> غَادَرَ | 2E + blind NL both غَادَرَ; pivot "leave" | fix stays |
| 2.14 | 2 | verb-overstappen | overstappen | بَدَّلَ وَسِيلَةَ النَّقْل | applied: بَدَّلَ الْقِطَارَ -> بَدَّلَ وَسِيلَةَ النَّقْل | 2E + blind NL both this phrase; pivot "change trains" | fix stays (also bus/tram) |
| 2.15 | 2 | verb-schaken | schaken | لَعِبَ الشِّطْرَنْج | applied: الشَّطْرَنْج -> الشِّطْرَنْج (vowel) | 2E + blind NL both الشِّطْرَنْج | fix stays |
| 2.16 | 2 | verb-bereiken | bereiken | بَلَغَ | keep بَلَغَ | 2E FIT; pivot "reach"; blind NL وَصَلَ إِلَى (but aankomen is وَصَلَ) | keep |
| 2.17 | 2 | noun-lucht | lucht | سَمَاء | keep سَمَاء (sky) | pivot "sky" confirms en; blind NL took air (هَوَاء); 2E FIT | keep |
| 2.18 | 3 | verb-hopen | hopen | أَمَلَ | applied: أَمِلَ -> أَمَلَ (vowel) | 2E + dictionary (Hans Wehr, Lisan: أَمَلَ يَأْمُلُ); pivot "to hope" | fix stays |
| 2.19 | 3 | adj-nerveus | nerveus | مُتَوَتِّر | applied: عَصَبِيّ -> مُتَوَتِّر | 2E + blind NL both مُتَوَتِّر; tr gergin | fix stays |
| 2.20 | 3 | adj-bekend | bekend | مَعْرُوف | applied: مَشْهُور -> مَعْرُوف | 2E + blind NL both مَعْرُوف; pivot read old as "famous" | fix stays |
| 2.21 | 3 | verb-reageren | reageren | رَدَّ عَلَى | applied: تَفَاعَلَ -> رَدَّ عَلَى | 2E رَدَّ عَلَى, blind NL رَدَّ | fix stays |
| 2.22 | 3 | noun-geluk | geluk | حَظّ | keep حَظّ (luck) | pivot "luck" confirms en; blind NL took happiness; 2E FIT | keep |
| 2.23 | 4 | verb-likken | likken | لَعِقَ | applied: لَعَقَ -> لَعِقَ (vowel) | dictionary (Lisan, Hans Wehr: لَعِقَ يَلْعَقُ); blind NL يَلْعَقُ; pivot "lick" | fix stays |
| 2.24 | 4 | noun-pot | pot | مَرْطَبَان | applied: بَرْطَمَان -> مَرْطَبَان | writer + 2E WEAK with this fix; pivot "jar"; blind NL وِعَاءٌ | fix stays |
| 2.25 | 4 | verb-herstellen | herstellen | أَصْلَحَ | keep أَصْلَحَ (repair) | owner A4 (repair); pivot "repair"; 2E FIT; blind NL took recover | keep |
| 2.26 | 4 | verb-teruggaan | teruggaan | رَجَعَ | keep رَجَعَ (go back) | both blind readers split go back/come back as ours; 2E WEAK only about the near twin | keep |
| 2.27 | 5 | noun-helft | helft | أَحَدُ النِّصْفَيْن | applied: شَطْر -> أَحَدُ النِّصْفَيْن | writer + 2E WEAK with this fix; pivot "half"; blind NL نِصْف (taken by half) | fix stays |
| 2.28 | 5 | noun-goud | goud | مَعْدِنُ الذَّهَب | applied: مَعْدِنُ ذَهَب -> مَعْدِنُ الذَّهَب | writer + 2E WEAK; blind NL ذَهَب (blocked by gaan) | fix stays |
| 2.29 | 5 | noun-pet | pet | قُبَّعَةٌ رِيَاضِيَّة | applied: طَاقِيَّة -> قُبَّعَةٌ رِيَاضِيَّة | writer + 2E WEAK with this fix; blind NL قُبَّعَة; pivot "cap" | fix stays; hoed takes bare قُبَّعَة |
| 2.30 | 5 | verb-scoren | scoren | سَجَّلَ هَدَف | applied: سَجَّلَ -> سَجَّلَ هَدَف | 2E + blind NL both this phrase; pivot read old as "score, record" | fix stays |
| 2.31 | 5 | noun-tekening | tekening | رَسْمَة | applied: رَسْمٌ بِالْقَلَم -> رَسْمَة | writer + 2E WEAK with this fix; pivot read old as "pen drawing" | fix stays |
| 2.32 | 6 | noun-achterkant | achterkant | جَانِبٌ خَلْفِيّ | applied: خَلْف -> جَانِبٌ خَلْفِيّ | 2E WRONG on the old; blind NL same pattern | fix stays |
| 2.33 | 6 | noun-onderkant | onderkant | جَانِبٌ سُفْلِيّ | applied: أَسْفَل -> جَانِبٌ سُفْلِيّ | 2E WRONG on the old; blind NL same pattern | fix stays |
| 2.34 | 6 | noun-bovenkant | bovenkant | جَانِبٌ عُلْوِيّ | applied: أَعْلَى -> جَانِبٌ عُلْوِيّ | 2E WRONG on the old; blind NL same pattern | fix stays |
| 2.35 | 6 | noun-buitenkant | buitenkant | جَانِبٌ خَارِجِيّ | applied: خَارِج -> جَانِبٌ خَارِجِيّ | writer + 2E WEAK with this fix; tr dış taraf | fix stays |
| 2.36 | 6 | noun-binnenkant | binnenkant | جَانِبٌ دَاخِلِيّ | applied: دَاخِل -> جَانِبٌ دَاخِلِيّ | writer + 2E WEAK with this fix | fix stays |
| 2.37 | 6 | noun-voorkant | voorkant | جَانِبٌ أَمَامِيّ | applied: وَاجِهَة -> جَانِبٌ أَمَامِيّ (pattern only) | blind NL same pattern, 2E named it; old was FIT | fix stays; no: back to وَاجِهَة |
| 2.38 | 6 | adj-los | los | مُرْتَخٍ | applied: سَائِب -> مُرْتَخٍ | writer + 2E WEAK with this fix; blind NL same root مَرْخِيّ | fix stays |
| 2.39 | 6 | verb-beschermen | beschermen | حَمَى مِنَ الْأَذَى | applied: صَانَ -> حَمَى مِنَ الْأَذَى | 2E with this fix; blind NL حَمَى; tr korumak (zarardan) | fix stays |
| 2.40 | 6 | verb-klinken | klinken | بَدَا عِنْدَ سَمَاعِهِ | applied: بَدَا لِلسَّمْع -> بَدَا عِنْدَ سَمَاعِهِ | writer + 2E WEAK with this fix; blind NL bare بَدَا; no one-word MSA verb | fix stays |
| 2.41 | 6 | verb-verbieden | verbieden | مَنَعَ | applied: حَظَرَ -> مَنَعَ | 2E + blind NL both مَنَعَ | fix stays |
| 2.42 | 6 | noun-dierentuin | dierentuin | حَدِيقَةُ الْحَيَوَان | applied: حَدِيقَةُ حَيَوَان -> حَدِيقَةُ الْحَيَوَان | blind NL same; 2E wrote حَدِيقَةُ حَيَوَانَات (set phrase kept) | fix stays |
| 2.43 | 6 | adj-agressief | agressief | عُدْوَانِيّ | applied: عَدَوَانِيّ -> عُدْوَانِيّ (vowel) | blind NL same; root عُدْوَان | fix stays |
| 2.44 | 6 | adj-eng | eng | مُخِيف | keep مُخِيف (scary) | pivot "frightening"; both editors FIT; blind NL took narrow (ضَيِّق, is smal) | keep |
| 2.45 | 6 | verb-opnemen | opnemen | أَجَابَ الْمُكَالَمَة | keep أَجَابَ الْمُكَالَمَة | pivot "answer a call"; 2E FIT; blind NL took record (سَجَّلَ) | keep |
| 2.46 | 6 | verb-kloppen | kloppen | طَرَقَ الْبَاب | keep طَرَقَ الْبَاب | pivot "knock on door"; 2E FIT; blind NL took be-correct (صَحَّ) | keep |

## Tier 3: style, skip for now (14 rows)
Cannot change meaning. Say "Tier 3: accept all recommendations", or skip. Skipped rows stay as they are today in the data and wait for a later pass; nothing blocks on them except that the batch import needs a `decision` for every owner row, so I would record "accept recommendation" if you say so.

| # | batch | id | Dutch | current Arabic | proposal | evidence | yes means |
|---|---|---|---|---|---|---|---|
| 3.1 | 1 | adj-ongezond | ongezond | غَيْر صِحِّيّ | غَيْر صِحِّيّ -> غَيْرُ صِحِّيّ (case vowel) | vowel only; 2E; pivot "unhealthy" either way (open mismatch A) | vowel added |
| 3.2 | 1 | noun-koek | koek | بِسْكُوِيت | بِسْكُوِيت -> بَسْكَوِيت (loanword vowels) | vowel only; 2E; pivot "biscuit" either way | vowels changed |
| 3.3 | 1 | verb-logeren | logeren | بَاتَ كَضَيْف | بَاتَ كَضَيْف -> بَاتَ ضَيْفًا | wording only; 2E; blind NL bare بَاتَ | wording changed |
| 3.4 | 2 | noun-hemd | hemd | فَانِلَّة | فَانِلَّة -> قَمِيصٌ دَاخِلِيّ (register) | 2E only; pivot "undershirt"; blind NL قَمِيص | colloquial word replaced; no: keep |
| 3.5 | 2 | noun-schort | schort | مِئْزَر | keep article het | article only; both de and het exist; Arabic fine | keep het |
| 3.6 | 3 | noun-duin | duin | كَثِيبٌ رَمْلِيّ | keep article het | article only; you accepted both on 2026-10-17 (A17) | keep het |
| 3.7 | 3 | noun-pech | pech | سُوءُ الْحَظّ | keep category and Arabic | category only (a2-city-transport vs "bad luck"); both rows reviewed | keep |
| 3.8 | 5 | noun-partner | partner | شَرِيك | change to شَرِيكُ الْحَيَاة | 2E only; both blind readers kept شَرِيك; pivot "partner" | text narrows; no: keep شَرِيك |
| 3.9 | 5 | noun-muzikant | muzikant | مُوسِيقِيّ | keep مُوسِيقِيّ (alt عَازِفٌ مُوسِيقِيّ) | 2E only; both blind readers "musician"; validate counts it distinct from muziek | keep |
| 3.10 | 5 | noun-perron | perron | رَصِيفُ مَحَطَّة | keep article het | article only; dictionary het perron | keep het |
| 3.11 | 5 | noun-kilogram | kilogram | كِيلُوغْرَام | keep article de | article only; both de and het in use | keep de |
| 3.12 | 5 | noun-gram | gram | غِرَام | keep article de | article only; you checked de gram (D41) | keep de |
| 3.13 | 6 | noun-breedte | breedte | عَرْض | keep عَرْض (alt اِتِّسَاع) | 2E only (vowel twin of symptoom عَرَض, accepted warning); both blind readers width | keep |
| 3.14 | 6 | adj-automatisch | automatisch | أُوتُومَاتِيكِيّ | keep أُوتُومَاتِيكِيّ (alt تِلْقَائِيّ) | 2E only (register); blind NL same loan; pivot "automatic" | keep |

## Counts
| Tier | b1 | b2 | b3 | b4 | b5 | b6 | total |
|---|---|---|---|---|---|---|---|
| 1 | 2 | 6 | 2 | 2 | 6 | 3 | 21 |
| 2 | 7 | 10 | 5 | 4 | 5 | 15 | 46 |
| 3 | 3 | 2 | 2 | 0 | 5 | 2 | 14 |
| all | 12 | 18 | 9 | 6 | 16 | 20 | 81 |

Sources: `review/ar-a2-{1..6}-owner.csv`, `ar-a2-{1..6}.findings.md`, `ar-a2-summary.md`, `owner-core.md`, `owner-a1a2.md`, `owner-2026-10-17.md`.
