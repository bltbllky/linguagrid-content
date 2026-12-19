# ar B2 batch 5 (run plan batch 12, 2026-12-19): writer step

**Words:** 157 B2 words, positions 629 to 785 of the B2 words in file order of `data/words-own.json`: `noun-gasveld` ..
`noun-semester`. Slice row `12,B2,157,noun-gasveld,noun-semester` of `review/ar-b1-b2-batches.csv`. 0 of the 157 were already in
`ar.json`; all 157 are `cefr` B2.
**Sheet names:** made with `npm run ar-slice -- --level b2 --batch 5` (the tool counts B2 batches within the level; `--batch 12` would
slice another batch), after the texts were written, so every file is `review/ar-b2-5-*`. First and last ids checked against the slice
row before writing and again in the generated sheets: `noun-gasveld`, `noun-semester`.
**Mix:** 116 nouns, 23 verbs, 18 adjectives. **Categories:** 9 `b2-environment-energy` (gasveld .. smog), 69 `b2-technology-media`
(genereren .. slagzin), 79 `b2-education-research` (vorming .. semester). All Dutch lemmas are at most 12 letters (14 have 12:
kortsluiting, zoekopdracht, videogesprek, vergrendelen, onderschrift, werkgeheugen, ontgrendelen, rectificatie, configureren,
terminologie, hoogopgeleid, woordenschat, grammaticaal, verstaanbaar).
**State:** 157 rows appended after `noun-blauwalg`, all `reviewed: false`, no `review_source`. No earlier row and no category title
changed (the 16 B2 titles were written in batch 8). No fit check, blind pass, compare step or DeepL yet.

## Writing rule
Rules 1 to 12 of `review/ar-a2-summary.md`, the A2 writing rule of `review/ar-a2-1.findings.md`, and rules 13 to 18 as settled on
2026-12-19 (`review/ar-b1-b2-rules.md`). Settled owner answers: none of the six changed words (doelstelling, zorgvuldig, motivatie,
vergaderen, werkvloer, stadsdeel) and none of the kept rows (moordenaar, bevallen, plicht, ademen) is in the slice; motivatie
`دَافِعِيَّة` is only a neighbour. No debt word is in the slice and no text uses `دَيْن`. None of the open sense questions (aarde,
attractie, broodje) is in the slice or used by a text here. No text depends on a pending G2 to G5 owner row. humaan, zwichten and
energiek are not in this slice.

Notes from earlier batches applied: **genereren** takes a complement (bare `وَلَّدَ` twins jongen `وَلَد`, batch 11 note): `وَلَّدَ
تِلْقَائِيًّا`; **toxisch** not `سَامّ` (B1 batch 2 note); **opstel** against essay `مَقَالَة`, **leerjaar** against schooljaar `عَامٌ دِرَاسِيّ`,
**rectificatie** against correctie `تَصْحِيح`, **doceren** against lesgeven `دَرَّسَ الطُّلَّاب` and leerkracht `مُدَرِّس`, **scriptie** against
proefschrift, **toetsing** against toetsen `اِخْتَبَرَ` (all B1 batch 3 notes); **blogger** `مُدَوِّن` (not a twin of blog `مُدَوَّنَة`, B1 batch 3).

## New rules
None. Choices that lean on an existing precedent:
- **Definite object instead of a pause-form tanwin object:** opwaarderen `شَحَنَ الرَّصِيد`, inzoomen `قَرَّبَ الصُّورَة`, vergrendelen
  `أَقْفَلَ الْجِهَاز`, ontgrendelen `فَتَحَ قُفْلَ الْجِهَاز`, ontkoppelen `قَطَعَ الِاتِّصَال`, configureren `ضَبَطَ الْإِعْدَادَات`, zappen `قَلَّبَ
  الْقَنَوَات`, afmelden `سَجَّلَ الْخُرُوج` (mirror of inloggen `سَجَّلَ الدُّخُول`), opdoen `اِكْتَسَبَ الْخِبْرَة`, bijbrengen `أَكْسَبَ الْمَعْرِفَة`.
  Two indefinite objects without tanwin where no definite form reads right: spammen `أَرْسَلَ رَسَائِلَ مُزْعِجَة` (a diptote plural),
  aanvinken `وَضَعَ عَلَامَةَ صَحّ`.
- **Verb with a preposition phrase** (rule 8): beeldbellen `اِتَّصَلَ بِالْفِيدْيُو`, doceren `دَرَّسَ فِي الْجَامِعَة`, afkijken `غَشَّ فِي
  الِامْتِحَان`, spijbelen `هَرَبَ مِنَ الْمَدْرَسَة`, trollen `اِسْتَفَزَّ عَبْرَ الْإِنْتَرْنِت` (as posten and streamen), doorstromen `اِنْتَقَلَ إِلَى
  مَرْحَلَةٍ أَعْلَى`.
- **Verb plus adverb (rule 16):** genereren `وَلَّدَ تِلْقَائِيًّا`, ontleden `حَلَّلَ نَحْوِيًّا`.
- **Adjective written as an adjective, not a verb phrase:** informatief `غَنِيٌّ بِالْمَعْلُومَات`, leerzaam `غَنِيٌّ بِالدُّرُوس`, verstaanbaar
  `مَسْمُوعٌ بِوُضُوح`; adjective idafa as tweetalig `ثُنَائِيُّ اللُّغَة`: engelstalig `إِنْجِلِيزِيُّ اللُّغَة`, hoogopgeleid `عَالِي التَّعْلِيم` (a
  defective first term, written with its long `ي`). One word with `لا` as draadloos `لَاسِلْكِيّ`: contactloos `لَاتَلَامُسِيّ`.
- **Set phrase with a definite second term (rule 3):** ozonlaag, lozing `تَصْرِيفُ الْمُخَلَّفَات`, broncode `شِفْرَةُ الْمَصْدَر`, lettertype
  `نَوْعُ الْخَطّ`, bureaublad `سَطْحُ الْمَكْتَب`, inbox `صُنْدُوقُ الْوَارِد`, zoekfunctie, profielfoto, techgigant, laadtijd, wederhoor `حَقُّ الرَّدّ`,
  sociologie, astronomie, taalkunde, informatica, enkelvoud `صِيغَةُ الْمُفْرَد`, herkansing `إِعَادَةُ الِامْتِحَان`, voertaal, volksmond,
  vervoeging `تَصْرِيفُ الْأَفْعَال`.
- **Rule 13 (definite start), 1 row:** voorpagina `الصَّفْحَةُ الْأُولَى` ("the front page" of a paper; the indefinite `صَفْحَةٌ أُولَى` reads
  "a first page"). WEAK as the rule asks, so the fit check looks at it.
- **Families worded alike** (check 4): sciences `عِلْمُ ...` (sociologie `عِلْمُ الِاجْتِمَاع`, astronomie `عِلْمُ الْفَلَك`, taalkunde `عِلْمُ
  اللُّغَة`, informatica `عِلْمُ الْحَاسُوب`, as psychologie and biologie) and their persons `عَالِمُ ...` (socioloog, taalkundige); loanword
  sciences geologie `جِيُولُوجْيَا` (as geografie); languages `لُغَةٌ ...` (spreektaal `مَحْكِيَّة`, schrijftaal `مَكْتُوبَة`, streektaal
  `إِقْلِيمِيَّة`, jargon `اِصْطِلَاحِيَّة`, voertaal `لُغَةُ التَّدْرِيس`, volksmond `لُغَةُ الْعَامَّة`, as moedertaal `لُغَةٌ أُمّ`); grammar forms
  enkelvoud `صِيغَةُ الْمُفْرَد` as meervoud; software malware `بَرْمَجِيَّةٌ خَبِيثَة` / ransomware `بَرْمَجِيَّةُ فِدْيَة`; bloggers blogger
  `مُدَوِّن` / vlogger `مُدَوِّنُ فِيدْيُو`; video videogesprek `مُكَالَمَةُ فِيدْيُو` / beeldbellen; locking vergrendelen / ontgrendelen (both
  `الْجِهَاز`); study `دِرَاسِيّ` (studiebeurs, casus, seminar, leerjaar, collegegeld, leerstof, semester, as vak and schooljaar);
  "rich in" informatief / leerzaam `غَنِيٌّ بِ`; times laadtijd `مُدَّةُ التَّحْمِيل` as wachttijd `مُدَّةُ الِانْتِظَار`.

## Qualifiers (batches 9 to 11: compare steps removed qualifiers that no rule needed)
Every qualifier in this batch is required by a rule, is named by the anchors, or is the sense of the Dutch word itself:
- Rule 15 (an older row holds the plain gloss), 8 rows: weergave `عَرْضٌ مَرْئِيّ` (breedte `عَرْض`), notificatie `إِشْعَارُ تَطْبِيق`
  (mededeling `إِشْعَار`), reclamespot `إِعْلَانٌ تِلْفَازِيّ` (reclame `إِعْلَان`), voorlichter `مُتَحَدِّثٌ رَسْمِيّ` (spreker `مُتَحَدِّث`), krantenkop
  `عُنْوَانٌ رَئِيسِيّ` (adres `عُنْوَان`), leerjaar `صَفٌّ دِرَاسِيّ` (klas `صَفّ`), ontleden `حَلَّلَ نَحْوِيًّا` (analyseren `حَلَّلَ`), toetsing
  `تَقْيِيمُ الْمَعَارِف` (beoordeling `تَقْيِيم`).
- Rule 18 (sense follows tr where en is wider or narrower), 6 rows: genereren (tr üretmek (otomatik)), notificatie (tr (uygulama)
  bildirimi), leerjaar (tr sınıf düzeyi), doceren `دَرَّسَ فِي الْجَامِعَة` (tr (üniversitede) ders vermek; uk читати лекції), toetsing (uk
  перевірка знань; tr sınama), verstaanbaar `مَسْمُوعٌ بِوُضُوح` (tr anlaşılır (ses), uk розбірливий (на слух)).
- Rule 14 (verb complement against a twin), 1 row: genereren (bare `وَلَّدَ` twins jongen `وَلَد`).
- Rule 10 only (the plain choice is blocked, another word or phrase taken), 5 rows: toxisch `مُسَمِّم` (bare `سُمِّيّ` is a strict-key twin
  of noemen `سَمَّى`; giftig holds `سَامّ`), afmelden `سَجَّلَ الْخُرُوج` (opzeggen holds the exact `أَلْغَى الِاشْتِرَاك`), ontkoppelen (bare `فَصَلَ`
  twins seizoen `فَصْل`), bijbrengen (bare `عَلَّمَ` twins vlag `عَلَم`), vergrendelen (bare `قَفَلَ` twins slot `قُفْل`; `أَقْفَلَ` is free).
- Named by en, tr and uk, not a rule: opwaarderen `شَحَنَ الرَّصِيد` ((credit); opladen holds bare `شَحَنَ`), opdoen `اِكْتَسَبَ الْخِبْرَة`
  ((experience)), vergrendelen and ontgrendelen `الْجِهَاز` ((a device)), lozing ((of waste)), bevinding `نَتِيجَةُ بَحْث` (uk (дослідження);
  bare `نَتِيجَة` is "result").
- The sense of the Dutch word itself: vakblad `مَجَلَّةٌ مُتَخَصِّصَة` (vak-), voetnoot `حَاشِيَةٌ سُفْلِيَّة` (voet-), seminar `حَلْقَةٌ دِرَاسِيَّة` and
  semester `فَصْلٌ دِرَاسِيّ` (the usual terms), scriptie `رِسَالَةُ تَخَرُّج` (tr bitirme tezi), smog `ضَبَابٌ دُخَانِيّ`.
- **One qualifier outside these:** afkijken `غَشَّ فِي الِامْتِحَان` ("cheat in the exam"): en to copy (cheat) and tr kopya çekmek name the
  school cheating, but the exam is narrower than copying homework. It also leaves bare `غَشَّ` free for valsspelen (later B2). WEAK (d).

## Rows on rules 13 to 18 and rule 10 (17 distinct rows)
- Rule 13: voorpagina. Rule 17 (titles): none.
- Rule 14, 1 row: genereren.
- Rule 15, 8 rows: weergave, notificatie, reclamespot, voorlichter, krantenkop, leerjaar, ontleden, toetsing.
- Rule 16, 2 rows: genereren, ontleden.
- Rule 18, 6 rows: genereren, notificatie, leerjaar, doceren, toetsing, verstaanbaar.
- Rule 10 only, 5 rows: toxisch, afmelden, ontkoppelen, bijbrengen, vergrendelen. doceren also avoids bare `حَاضَرَ` (twin of aanwezig `حَاضِر`).
- Synonym choices where an older row holds the first gloss (writer sheet notes, not rule rows): component `عُنْصُر` (ingrediënt `مُكَوِّن`),
  ophef `ضَجَّة` (herrie `ضَجِيج`), haperen `اِخْتَلَّ` (struikelen `تَعَثَّرَ`), rectificatie `تَصْوِيب` (correctie `تَصْحِيح`), opstel `مَوْضُوعُ إِنْشَاء`
  (essay `مَقَالَة`), didactisch `تَدْرِيسِيّ` (educatief `تَعْلِيمِيّ` in this batch), studiejaar `عَامٌ أَكَادِيمِيّ` (schooljaar), verkennen
  `اِسْتَكْشَفَ` (ontdekken `اِكْتَشَفَ`), machinaal `آلِيّ` (automatisch `أُوتُومَاتِيكِيّ`).

## Writer marks (`review/ar-b2-5-writer-fit.csv`: 123 FIT, 34 WEAK)
Same columns as the fit sheet (`id,dutch,pos,category,ar,fit,note`); a reason on each WEAK row and a note on every FIT row. The fit check
gets `review/ar-b2-5-fit-in.csv` with `fit` and `note` blank and must not see the writer sheet. WEAK by part of speech: 19 nouns, 9
verbs, 6 adjectives.
WEAK patterns:
- **(a) No short MSA term, a phrase or a loose rendering (18):** compost `سَمَادٌ عُضْوِيّ` (also manure), trollen `اِسْتَفَزَّ عَبْرَ
  الْإِنْتَرْنِت`, onderschrift `تَعْلِيقُ صُورَة` (`تَعْلِيق` also "comment"), informatief `غَنِيٌّ بِالْمَعْلُومَات`, spammen `أَرْسَلَ رَسَائِلَ
  مُزْعِجَة`, volksmond `لُغَةُ الْعَامَّة`, leerzaam `غَنِيٌّ بِالدُّرُوس`, cursist `مُشَارِكٌ فِي دَوْرَة`, jargon `لُغَةٌ اِصْطِلَاحِيَّة`, bijbrengen
  `أَكْسَبَ الْمَعْرِفَة`, leerstof `مُحْتَوًى دِرَاسِيّ`, lidwoord `أَدَاةُ تَعْرِيف` (names the definite article first), onderbouw `صُفُوفٌ دُنْيَا`,
  leenstelsel `نِظَامُ قُرُوضِ الطُّلَّاب`, spijbelen `هَرَبَ مِنَ الْمَدْرَسَة`, conciërge `حَارِسُ مَدْرَسَة` ("school guard"), doorstromen `اِنْتَقَلَ
  إِلَى مَرْحَلَةٍ أَعْلَى`, verstaanbaar `مَسْمُوعٌ بِوُضُوح`.
- **(b) Text chosen to stay apart from an older row (6):** toxisch `مُسَمِّم` (also "poisoner"), weergave `عَرْضٌ مَرْئِيّ`, rectificatie `تَصْوِيب`
  (also "aiming"), didactisch `تَدْرِيسِيّ`, toetsing `تَقْيِيمُ الْمَعَارِف`, afmelden `سَجَّلَ الْخُرُوج` (en sign off; tr üyelikten çıkmak and en
  unsubscribe are wider).
- **(c) Second reading (8):** ongerept `بِكْر` ("virgin, first-born"), haperen `اِخْتَلَّ` ("be disordered"), hacken `اِخْتَرَقَ` ("pierce,
  cross"), upgrade `تَرْقِيَة` ("promotion"), vorming `تَكْوِين` ("creation, structure"), materie `مَادَّة` ("substance, subject"), opgave
  `مَسْأَلَة` ("matter, issue"), geometrie `هَنْدَسَة` ("engineering").
- **(d) Qualifier the Dutch word does not carry (1):** afkijken `غَشَّ فِي الِامْتِحَان`.
- **Rule 13 (1):** voorpagina `الصَّفْحَةُ الْأُولَى`.
WEAK rate 21.7 per 100, above batch 8 (17.2) and batch 11 (15.9). The technology words mostly have fixed MSA terms (`خَوَارِزْمِيَّة`,
`بَرْمَجِيَّةٌ خَبِيثَة`, `تَمَاسٌّ كَهْرَبَائِيّ`, `سَطْحُ الْمَكْتَب`, `صُنْدُوقُ الْوَارِد`); the weak rows are Dutch school concepts with no
Arabic counterpart (cursist, leerstof, onderbouw, leenstelsel, doorstromen, spijbelen, conciërge), online slang verbs (trollen, spammen),
adjectives with no one-word form, and short abstract nouns with a second reading.

## Rows the writer is least sure of (UNVERIFIED: no Arabic reader checked any row)
The 34 WEAK rows, most of all afmelden, doorstromen, onderbouw, toxisch, haperen, leerstof, vorming and voorpagina. Among the FIT rows:
statement `بَيَان` (also "clarity, data"), voorloper `سَلَف` (also "ancestors"), slagzin `شِعَار` (also "logo, emblem"), klemtoon `نَبْر` (a
phonetics term; the blind writer may write `تَشْدِيد` or `نَبْرَة`), spreekwoord `مَثَل` (also "parable"), empirisch `تَجْرِيبِيّ` (also
"experimental"), werkgeheugen `ذَاكِرَةٌ عَشْوَائِيَّة` (RAM, not the cognitive working memory), krantenkop `عُنْوَانٌ رَئِيسِيّ`, reclamespot
`إِعْلَانٌ تِلْفَازِيّ` (radio spots are left out; `تِلْفَازِيّ` follows televisie `تِلْفَاز`, the commoner form is `تِلِفِزْيُونِيّ`), opstel
`مَوْضُوعُ إِنْشَاء`, pedagoog `خَبِيرٌ تَرْبَوِيّ`, uitblinker `مُتَفَوِّق` (an adjective used as a noun), analfabeet `أُمِّيّ` (one shadda from
"my mother"), deepfake `تَزْيِيفٌ عَمِيق` (a calque).

## Confusables inside the batch and with older rows (check 5; none is a twin under any key)
- lozing `تَصْرِيفُ الْمُخَلَّفَات` and vervoeging `تَصْرِيفُ الْأَفْعَال`: one head, two senses, kept apart by the second term.
- educatief `تَعْلِيمِيّ`, didactisch `تَدْرِيسِيّ`, leerzaam `غَنِيٌّ بِالدُّرُوس`, informatief `غَنِيٌّ بِالْمَعْلُومَات`.
- doceren `دَرَّسَ فِي الْجَامِعَة`, lesgeven `دَرَّسَ الطُّلَّاب` (B1), bijbrengen `أَكْسَبَ الْمَعْرِفَة`, opdoen `اِكْتَسَبَ الْخِبْرَة`.
- volksmond `لُغَةُ الْعَامَّة` and spreektaal `لُغَةٌ مَحْكِيَّة`; streektaal `لُغَةٌ إِقْلِيمِيَّة` and dialect `لَهْجَة`.
- schooljaar `عَامٌ دِرَاسِيّ` (B1), studiejaar `عَامٌ أَكَادِيمِيّ`, leerjaar `صَفٌّ دِرَاسِيّ`, semester `فَصْلٌ دِرَاسِيّ`.
- seminar `حَلْقَةٌ دِرَاسِيَّة`, symposium `نَدْوَة`, conferentie `مُؤْتَمَر` (B1).
- toetsing `تَقْيِيمُ الْمَعَارِف` and beoordeling `تَقْيِيم`; herkansing `إِعَادَةُ الِامْتِحَان` and examen.
- opstel `مَوْضُوعُ إِنْشَاء`, essay `مَقَالَة`, opiniestuk `مَقَالُ رَأْي`, column `عَمُودٌ صَحَفِيّ`.
- materie `مَادَّة`, gifstof `مَادَّةٌ سَامَّة`, vak `مَادَّةٌ دِرَاسِيَّة`; toxisch `مُسَمِّم` and giftig `سَامّ`.
- rectificatie `تَصْوِيب` and correctie `تَصْحِيح`; statement `بَيَان` and aankondiging `إِعْلَانٌ رَسْمِيّ`.
- afmelden `سَجَّلَ الْخُرُوج`, inloggen `سَجَّلَ الدُّخُول`, uitschrijven `أَلْغَى تَسْجِيلَهُ`, opzeggen `أَلْغَى الِاشْتِرَاك`.
- spreekbeurt `عَرْضٌ شَفَهِيّ`, presentatie `عَرْضٌ تَقْدِيمِيّ`, weergave `عَرْضٌ مَرْئِيّ`.
- krantenkop `عُنْوَانٌ رَئِيسِيّ` and voorpagina `الصَّفْحَةُ الْأُولَى`; trefwoord `كَلِمَةٌ مِفْتَاحِيَّة` and zoekopdracht `اِسْتِعْلَامُ بَحْث`.
- component `عُنْصُر` and ingrediënt `مُكَوِّن`.

## Sensitive words (check 6)
analfabeet, trollen, hacken, deepfake, spijbelen, afkijken, plagiaat: neutral MSA terms for neutral Dutch words (analfabeet takes the
plain `أُمِّيّ`, not a pejorative). None offensive. No owner row from the writer.

## Notes for later batches (B2)
- Taken here, so a later word needs another text: `عُنْصُر`, `ضَجَّة`, `رُخْصَة`, `سَلَف`, `بَيَان`, `يَدَوِيّ`, `تَنَاظُرِيّ`, `اِخْتَلَّ`, `اِخْتَرَقَ`,
  `آلِيّ`, `تَرْقِيَة`, `مُدَوِّن`, `تَصْوِيب`, `مُنْحَاز`, `مُتَطَوِّر`, `قَالَب`, `شِعَار`, `تَكْوِين`, `فَرَضِيَّة`, `اِسْتَكْشَفَ`, `كَوْن`, `مَادَّة`,
  `مَسْأَلَة`, `تَعْلِيمِيّ`, `نَبْر`, `عَمِيد`, `دُكْتُورَاه`, `مُصْطَلَحَات`, `مَثَل`, `اِنْتِحَال`, `تَدْرِيسِيّ`, `نَحْوِيّ`, `جِيُولُوجْيَا`, `مُتَفَوِّق`,
  `بَادِئَة`, `أُمِّيّ`, `نَدْوَة`, `مَرْجِع`, `مَنْهَجِيَّة`, `هَنْدَسَة`, `مُجْتَهِد`, `تَجْرِيبِيّ`, `بِكْر`, `مُسَمِّم`, `سَجَّلَ الْخُرُوج`.
- Planned neighbours (next batch): **meertalig** next to tweetalig and engelstalig: `مُتَعَدِّدُ اللُّغَات` is free; **idioom** next to jargon
  `لُغَةٌ اِصْطِلَاحِيَّة`: `تَعْبِيرٌ اِصْطِلَاحِيّ` is free (another head); **intonatie** next to klemtoon `نَبْر`: `تَنْغِيم` is free; **leesteken**
  `عَلَامَةُ تَرْقِيم`, **bijzin** `جُمْلَةٌ فَرْعِيَّة`, **dyslexie** `عُسْرُ الْقِرَاءَة` are free; **tolken** (bare `تَرْجَمَ` is vertalen):
  `تَرْجَمَ شَفَهِيًّا` is free; **valsspelen** may take bare `غَشَّ` (free; afkijken took `غَشَّ فِي الِامْتِحَان`).
- Free and named here (exact, vowel-only and strict key): `كُومْبُوسْت`, `أَعْرَبَ الْجُمْلَة`, `تَوْضِيحِيّ`, `مُفْرَدَات`, `مُثِيرٌ لِلْإِعْجَاب`,
  and still `مُفْعَمٌ بِالطَّاقَة` (energiek), `اِسْتَسْلَمَ` (zwichten).
- Checked and blocked, for every later word: bare `عَرْض` (breedte), `تَعَثَّرَ` (struikelen), `سُمِّيّ` (strict-key twin of noemen `سَمَّى`),
  `عَلَّمَ` (vlag `عَلَم`), `تَقْوِيم` (kalender), `تَقْيِيم` (beoordeling), `مُكَوِّن` (ingrediënt), `عُنْوَان` (adres), `إِنْشَاء` (strict-key twin of
  aanmaken `أَنْشَأَ`), `شَرْح` (uitleggen `شَرَحَ`), `مُتَحَدِّث` (spreker), `اِصْطِنَاعِيّ` (kunstmatig), `أَلْغَى الِاشْتِرَاك` (opzeggen), bare
  `قَفَلَ` (slot `قُفْل`), bare `فَصَلَ` (seizoen), bare `حَاضَرَ` (aanwezig `حَاضِر`).

## Files for the next steps (all in `review/`)
- `ar-b2-5-fit-in.csv` (`id,dutch,pos,category,ar,fit,note`, answer columns blank): the second editor's fit check.
- `ar-b2-5-blind-pivot-in.csv` (`id,dutch,pos,ar,en_back`) and `ar-b2-5-blind-nl-in.csv` (`id,dutch,pos,ar_blind_nl,article_guess`):
  the blind sheets, 157 rows each, answer columns blank. Agent wording: as recorded in `review/ar-b1-2.findings.md`. 116 nouns for the
  article check.
- `ar-b2-5-writer-fit.csv`: the writer's marks; never copied into a scratch folder.

## Checks (writer step)
`npm run typecheck` clean; `npm test`: 564 tests, 563 pass, 0 fail, 1 skipped; `npm run validate`: content and audio valid
(`ar B1: 1164 translated, 0 reviewed (0 by round trip) / 1164 words`, `ar B2: 785 translated, 0 reviewed (0 by round trip) / 1572
words`, 5 `ar` vowel-only warnings, the same 5 as on `main`: bakken/brood, werken/werk, les/studeren, helpen/onderarm,
symptoom/breedte; none new). A pre-write script outside the repository compared every new text with all 3,188 earlier `ar` words and
68 titles and with the other new texts (exact, vowel-only, and the stricter key that also folds hamza forms, `ى`/`ي` and `ة`/`ه`). The
first run found 1 exact clash, fixed before the write: afmelden `أَلْغَى الِاشْتِرَاك` (held by opzeggen). A run on bare candidates before
that ruled out `سُمِّيّ` (strict key, noemen), `عَلَّمَ`, `تَعَثَّرَ`, `عَرْض`, `مُكَوِّن`, `عُنْوَان`, `تَقْيِيم`, `تَقْوِيم`, `مُتَحَدِّث`, `شَرْح`.
The final run: 0 exact, 0 vowel-only, 0 strict-key pairs. Every new text is NFC, without tatweel or bidirectional controls, and only
Arabic letters, marks and spaces; a second script checked that every letter carries a mark except long vowels, `ة`, `آ`, a sun-letter
lam after the article (also after `بِ`) and the pausal last letter, and that every non-final word of a phrase ends in its case vowel or
is a particle or ends in a long vowel (`عَالِي`, `إِلَى`, `مِنَ`, `فِي`). Final tanwin only on the two rule 16 adverbs. `validate-blind-pass`
on the writer sheet against `fit-in.csv`: valid (157 rows). The ar text in `fit-in`, `writer-fit` and `blind-pivot-in` equals `ar.json`
on all 157 rows. DeepL: not read (`DEEPL_API_KEY` not set; advisory only).

## Not done here
No import, no `reviewed` or `review_source` change, no earlier `ar` row or title changed; `manifest.json`, `release/**`, `scripts/**`,
`data/words*.json`, `data/annotations.json` and the other translation files untouched; `ar` stays excluded. Bookkeeping: the batch 11
row (PR #222) and the start of owner-sheet group G5 (batch 11: 3 rows, all tier 2) added to `review/ar-b1-b2-summary.md`.

## Agent instructions used and validation of the three outputs (PM)
Same wording and layout as batch 2 (recorded under "Agent instructions used" in `review/ar-b1-2.findings.md`), with the file prefix `ar-b2-5`; scratch folders `/tmp/ar-b2-5/{fit,blind-pivot,blind-nl}/` outside the repository, one input sheet each. The three agents were told to write their output once, complete; every output was validated only after its agent had handed back. The blind Dutch agent was told to leave `article_guess` empty for verbs and adjectives (41 empty, 82 de, 34 het). `validate-blind-pass`: blind pivot valid (157 rows); blind Dutch valid (157 rows); fit check valid (157 rows) on a copy with the `note` column emptied (`--answers fit`). Fit check: 143 FIT, 14 WEAK (ongerept, toxisch, genereren, component, haperen, slagzin, vorming, bevinding, materie, opdoen, leerzaam, lidwoord, geometrie, empirisch), 0 WRONG; only the 14 WEAK rows have a note. The blind pivot agent wrote both senses separated by " / " where the Arabic allowed more than one; kept unchanged. Outputs copied unchanged into `review/` before any comparison.

# Compare step (batch 12 = ar B2 batch 5, 2026-12-19)

**Inputs** (committed in 0e06564 before any comparison; validated by the PM step, see above): `review/ar-b2-5-blind-pivot-out.csv`
(sonnet; some readings carry two senses split by " / ", read as given), `review/ar-b2-5-blind-nl-out.csv` (sonnet, with `article_guess`;
empty for the 41 verbs and adjectives), `review/ar-b2-5-fit-out.csv` (second editor, strongest model, writer marks blanked: 143 FIT, 14
WEAK, 0 WRONG), writer marks `review/ar-b2-5-writer-fit.csv` (123 FIT, 34 WEAK). Compare editor: a new agent that wrote neither the batch
nor the fit check.
**Outputs:** result sheet `review/ar-b2-5-result.csv`, `review/ar-b2-5.findings.csv` (one row per word, `verdict` OK / WEAK / WRONG /
UNSURE; `severity` `unsure` for UNSURE, `style` for WEAK, blank for OK; the article row has `field` `article`), owner sheet
`review/ar-b2-5-owner.csv`, spot check `review/ar-b2-5-spot-check.csv`. `precheck` in the result sheet is the second editor's fit mark.
**DeepL: not run** (`DEEPL_API_KEY` not set); `deepl` / `deepl_same` are blank, so every finding row goes to the owner.
**Collision check:** every suggested text and every blind Dutch text was compared with all `ar` rows and titles (exact, vowel-only,
and the stricter key that also folds hamza forms, `ى`/`ي` and `ة`/`ه`) by a scratch script outside the repository. Later words were
searched in the word list (lemma and en) before any sense call: valsspelen, vreemdgaan, sjoemelen (cheat), zwichten, uitdagend; no
uitloggen, experimenteel, logo, zoekresultaat, element or verwerven is in the list.

## Counts
- **Pivot pass** (our Arabic back to English, against en and tr): 154 match, 3 close, 0 mismatch. Close: toxisch ("poisoning / toxic",
  the causing participle first), afmelden ("to log out"; en to unsubscribe (sign off), tr üyelikten çıkmak), empirisch ("experimental /
  empirical"). A reading that equals tr counts as match (genereren, doceren, afkijken, verstaanbaar); a two-sense reading that names the
  en sense counts as match (ongerept "virgin / unspoiled", upgrade, materie, hacken).
- **Blind Dutch pass** (the blind writer's Arabic against ours): 91 match, 66 close, 0 mismatch. Match includes case endings, a missing
  hamzat al-wasl vowel, spacing (contactloos), a spelling variant (reclamespot `تِلْفِزْيُونِيّ`), a definite form (onderbouw, conciërge)
  and the indefinite of the rule 13 row voorpagina (`صَفْحَةٌ أُولَى`; ours kept: the indefinite reads "a first page"). Close: 16 rows
  where the blind text is held by another row (exact text of giftig, ingrediënt, breedte, mededeling, correctie, oefening, stagiair,
  analyseren, educatief, symposium, vak, test; a vowel-only twin of jongen (genereren `وَلَّدَ`), seizoen (ontkoppelen `فَصَلَ`), les and
  studeren (doceren `دَرَّسَ`), vlag (bijbrengen `عَلَّمَ`)); 2 other readings of a two-sense word (opwaarderen "to upgrade" `رَقَّى`,
  werkgeheugen the cognitive "working memory" `ذَاكِرَةٌ عَامِلَة`); 48 synonyms, bare heads, bare verbs or near phrases.
- **Article check** (116 nouns, 116 guesses): every stored article was looked up in the Woordenlijst (Taalunie, `woordenlijst.org`, one
  query per word): all 116 are accepted there. 115 guesses equal the stored article. **1 disagreement:** wederhoor (stored de, review_source
  owner; guess het); the Woordenlijst lists wederhoor as m only, so de is right and het is not; owner row (ADR-012: every article
  disagreement goes to the owner), recommended keep de. **Two accepted articles** in the Woordenlijst (stored = guess each time):
  pesticide (v/o, stored het), compost (m/o, de), algoritme (m/v/o, het), sjabloon (m/v/o, het), seminar (m/o, het). No other noun of the
  batch has two articles there.
- **Close/close rows (1):** toxisch, with a finding (owner row, below). No close/close row was decided as OK here.
- **Verdicts (findings sheet):** 144 OK, 10 WEAK (ongerept, haperen, slagzin, vorming, bevinding, materie, leerzaam, lidwoord, geometrie,
  empirisch), 0 WRONG, 3 UNSURE (toxisch, afmelden; the article of wederhoor). Result sheet: 154 `OK`, 3 `owner`.
- **Three readers (ADR-019):** `npm run three-readers -- --lang ar --result review/ar-b2-5-result.csv --findings
  review/ar-b2-5.findings.csv --deepl <header-only file id,lang,dutch,mt> --dry-run`: 0 with a reading, 0 eligible, **0 released**, 3 held
  (class: toxisch, afmelden; not-text: wederhoor). Released ids: none.

## Fixes applied to `data/translations/ar.json`: none
No row met the fix rule (two independent readers agree on the defect and on the same better text, and every settled rule holds).
Considered and **not applied**:
- **toxisch** `مُسَمِّم` (writer and second editor WEAK; the editor and the blind Dutch writer both name `سَامّ`): `سَامّ` is the exact text of
  adj-giftig (uniqueness); bare `سُمِّيّ` is a strict-key twin of noemen `سَمَّى` (rule 10). Close/close: owner row, recommended keep.
- **component** `عُنْصُر` (second editor WEAK; the editor and the blind Dutch writer both name `مُكَوِّن`): exact text of noun-ingrediënt.
  Pivot "component / element". OK.
- **genereren** `وَلَّدَ تِلْقَائِيًّا` (second editor WEAK; the editor and the blind Dutch writer both name bare `وَلَّدَ`): a vowel-only twin of
  jongen `وَلَد` (rules 10, 14); ours = tr üretmek (otomatik) (rule 18). OK.
- **opdoen** `اِكْتَسَبَ الْخِبْرَة` (second editor WEAK, over-narrow; the editor and the blind Dutch writer both name bare `اِكْتَسَبَ`, free
  under every key): en to gain (experience), tr (deneyim) edinmek and uk набувати (досвіду) all name experience, so the narrow sense is
  the anchors' (rule 18, as inname in batch 11). OK.
- **haperen** `اِخْتَلَّ` (writer and second editor WEAK): the editor names `تَعَثَّرَ` (exact text of struikelen), the blind writer `تَعَطَّلَ`
  ("to break down", free); different texts. WEAK.
- **leerzaam** `غَنِيٌّ بِالدُّرُوس` (writer and second editor WEAK): the editor names `مُفِيدٌ لِلتَّعَلُّم`, the blind writer `مُفِيدٌ تَعْلِيمِيًّا`;
  one sense, two texts, so no shared text. WEAK, optional.
- **afkijken** `غَشَّ فِي الِامْتِحَان` (writer WEAK (d); the blind writer wrote bare `غَشَّ`, which the writer named as the plain verb): bare
  `غَشَّ` would clash with valsspelen (later B2, en to cheat (at a game)), the word the writer kept it for. Pivot "to cheat on the exam" =
  tr kopya çekmek. OK.

## The second editor's claims, checked
The fit reader saw no other file; its notes were checked against `ar.json`, the word list and the anchors:
- Suggested texts free under every key: `لَمْ يُمَسّ`, `بِكْرٌ لَمْ يُمَسّ`, `شِعَارٌ دِعَائِيّ`, `عِبَارَةٌ دِعَائِيَّة`, `تَنْشِئَة`, `تَكْوِينٌ تَعْلِيمِيّ`,
  `نَتِيجَةٌ بَحْثِيَّة`, `اِسْتِنْتَاج`, `مَادَّةٌ فِيزْيَائِيَّة`, bare `اِكْتَسَبَ`, `مُفِيدٌ لِلتَّعَلُّم`, `تَثْقِيفِيّ`, `أَدَاةُ تَعْرِيفٍ أَوْ تَنْكِير`,
  `عِلْمُ الْهَنْدَسَة`, `إِمْبِرِيقِيّ`. Blocked: `سَامّ` (giftig, exact), bare `وَلَّدَ` (jongen, vowel-only), `مُكَوِّن` (ingrediënt, exact),
  `تَعَثَّرَ` (struikelen, exact). Rule 13 (an indefinite form exists): `الْمَادَّة`, `الْهَنْدَسَةُ الرِّيَاضِيَّة`.
- "Over-narrow" on genereren and opdoen: the narrow sense is what tr (genereren) or all three anchors (opdoen) name; rule 18. OK.
- bevinding "reads as search result (zoekresultaat)": there is no zoekresultaat in the list, but `بَحْث` is "search" in zoekopdracht and
  zoekfunctie of this batch, so the point holds in part. WEAK, optional `نَتِيجَةٌ بَحْثِيَّة`.
- empirisch "first experimental (= experimenteel)": no experimenteel in the list; the pivot read "experimental" first. WEAK, optional.
- slagzin "also logo": no logo word in the list; the pivot read "slogan". WEAK, optional (the writer named the same second reading).

## How the readers were weighed
- Writer vs second editor: both FIT 117, both WEAK 8 (ongerept, toxisch, haperen, vorming, materie, leerzaam, lidwoord, geometrie),
  writer only 26, second editor only 6.
- Both WEAK (8): toxisch UNSURE (owner); the other 7 WEAK (one reader's text, or two different texts).
- Second editor only (6): slagzin, bevinding, empirisch WEAK (above); genereren, component, opdoen OK (above).
- Writer only (26): afmelden UNSURE (owner row: the pivot read "to log out", which differs from the owner-reviewed en to unsubscribe
  (sign off) and tr üyelikten çıkmak; the blind Dutch writer wrote our text; an unsubscribe text would be confusable with opzeggen
  `أَلْغَى الِاشْتِرَاك`, which holds that wording, and uitschrijven `أَلْغَى تَسْجِيلَهُ`; recommended keep). The other 25 OK (compost, weergave,
  trollen, voorpagina, hacken, upgrade, onderschrift, rectificatie, informatief, spammen, volksmond, opgave, cursist, jargon, bijbrengen,
  didactisch, leerstof, onderbouw, toetsing, leenstelsel, afkijken, spijbelen, conciërge, doorstromen, verstaanbaar): the second editor and
  the pivot read them as meant, and where the blind writer wrote another text it is held by another row (rectificatie, opgave, cursist,
  bijbrengen, didactisch, leerstof, toetsing, weergave) or no second reader names it.
- Confusables (check 5): lozing / vervoeging (one head `تَصْرِيف`, two second terms); afmelden / inloggen / opzeggen / uitschrijven (above);
  afkijken / valsspelen (above). None is a twin under any key.
- Sensitive words: the seven neutral words the writer named (analfabeet .. plagiaat); none offensive, no owner row.

## Owner rows (`review/ar-b2-5-owner.csv`, 3 lines; tier in the question)
- **Tier 1, must read:** none.
- **Tier 2, accept unless he objects (3):** toxisch (keep "poisoning"), afmelden (keep "to log out"), wederhoor (keep de).
- **Tier 3, skip:** not listed: the 10 WEAK rows (optional suggestions in the findings sheet) and the rule rows of the writer step.
- No priority guide here: it is written once per owner-sheet group (G5 = batches 11 to 13) by the business analyst.

## Spot check (ADR-019) and native read
- **Draw:** `npm run spot-check -- draw --lang ar --seed 20261219 --result review/ar-b2-5-result.csv`: pool 154 (`OK` rows), 0 released,
  the tally does not force 50. Seed form copied from batch 11 (the date; batch 12 runs on 2026-12-19, so the same seed).
- **Sheet** `review/ar-b2-5-spot-check.csv`: 20 initial and 30 extension rows with en, our Arabic, the pivot reading and the blind Dutch
  Arabic; DeepL not read. Initial 20: didactisch, bijbrengen, materie, voorlichter, ontkoppelen, taalkundige, nieuwslezer, socioloog,
  veldwerk, opiniestuk, naslagwerk, bevinding, doceren, empirisch, rekenkracht, analfabeet, tendentieus, trollen, ontgrendelen, ransomware.
- **Rule:** 0 errors pass; 1 error adds the 30; 2 or more in the 20 fail. The read needs someone who reads Arabic; none is named.

## Notes for later batches (B2)
- **valsspelen** (later B2, "to cheat (at a game)"): bare `غَشَّ` is free and fits it; **vreemdgaan** ("to cheat (on a partner)") needs
  another verb. **uitdagend** ("challenging (provocative)"): trollen holds `اِسْتَفَزَّ عَبْرَ الْإِنْتَرْنِت`; bare `اِسْتَفَزَّ` is free.
- Free and named here (exact, vowel-only and strict key): `لَمْ يُمَسّ`, `شِعَارٌ دِعَائِيّ`, `عِبَارَةٌ دِعَائِيَّة`, `تَنْشِئَة`, `تَكْوِينٌ تَعْلِيمِيّ`,
  `نَتِيجَةٌ بَحْثِيَّة`, `اِسْتِنْتَاج`, `مَادَّةٌ فِيزْيَائِيَّة`, bare `اِكْتَسَبَ`, `مُفِيدٌ لِلتَّعَلُّم`, `مُفِيدٌ تَعْلِيمِيًّا`, `تَثْقِيفِيّ`, `عِلْمُ
  الْهَنْدَسَة`, `إِمْبِرِيقِيّ`, `تَعَطَّلَ`, `مَفْهُوم`, bare `تَعْلِيق`, bare `نَتِيجَة`.
- Taken or blocked (checked here): `سَامّ` (giftig), `سُمِّيّ` (strict key, noemen), `مُكَوِّن` (ingrediënt), `تَعَثَّرَ` (struikelen), bare `وَلَّدَ`
  (twin of jongen), `مُتَدَرِّب` (stagiair), `تَمْرِين` (oefening), `اِخْتِبَار` (test), `نَدْوَة` (symposium), `تَعْلِيمِيّ` (educatief).

## Not done here
No import (`import-roundtrip` / `import-review`), no `reviewed` or `review_source` change; `ar.json` unchanged in this step;
`manifest.json`, `release/**`, `scripts/**`, `data/words*.json`, `data/annotations.json` and the other translation files untouched; `ar`
stays excluded.

## How long the owner needs
3 lines (0 to read, 3 to accept): about 2 minutes. The 20-word native read: about 20 minutes, 30 more only after one error; it needs
someone who reads Arabic.
