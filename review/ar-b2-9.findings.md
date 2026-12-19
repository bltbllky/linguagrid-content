# ar B2 batch 9 (run plan batch 16, 2026-12-19): writer step

**Words:** 158 B2 words, positions 1257 to 1414 of the B2 words in file order of `data/words-own.json`: `noun-haalbaarheid` .. `adj-overvloedig`.
Slice row `16,B2,158,noun-haalbaarheid,adj-overvloedig` of `review/ar-b1-b2-batches.csv`. 0 of the 158 were already in `ar.json`; all 158 are
`cefr` B2.
**Sheet names:** made with `npm run ar-slice -- --level b2 --batch 9` (the tool counts B2 batches within the level; `--batch 16` would
slice another batch). A first run before writing confirmed the first and last ids (`noun-haalbaarheid`, `adj-overvloedig`); its empty sheets
were deleted and the tool was run again after the texts were written, so the `ar` column is filled from `ar.json`. Every file is
`review/ar-b2-9-*`. No `--add-language` and no `--allow-partial`.
**Mix:** 37 nouns (26 de, 11 het), 19 verbs, 102 adjectives. **Categories:** 90 `b2-thinking-arguing` (haalbaarheid .. cryptisch), 68
`b2-describing` (fraai .. overvloedig). All Dutch lemmas are at most 12 letters (20 have 12: haalbaarheid, onomkeerbaar, stellingname,
struikelblok, gedachtegang, gezichtspunt, consistentie, denkvermogen, discrepantie, ongefundeerd, verdedigbaar, romantiseren, betekenisvol,
heroverwegen, ongeschreven, verklaarbaar, nietszeggend, ongebreideld, onherkenbaar, kleinschalig).
**State:** 158 rows appended after `noun-bezinning`, all `reviewed: false`, no `review_source`. No earlier row and no category title
changed. No fit check, blind pass, compare step or DeepL yet.

## Writing rule
Rules 1 to 12 of `review/ar-a2-summary.md`, the A2 writing rule of `review/ar-a2-1.findings.md`, and rules 13 to 18 as settled on
2026-12-19 (`review/ar-b1-b2-rules.md`). Settled owner answers: none of the six changed words and none of the kept rows (moordenaar,
bevallen, plicht, ademen) is in the slice. No debt word is in the slice and no text uses `دَيْن`. None of the open sense questions
(aarde, attractie, broodje) is in the slice or used by a text here. No text depends on a pending G2 to G6 owner row: no text uses
`جَرِيء` (stoer), `رَزِين` (nuchter), `هَانِئ` (zalig) or a huisman wording.

Notes from earlier batches applied (each text still free under every key before the write):
- **ongekend** `غَيْرُ مَسْبُوق` (kept free in batch 14). **foutmarge** `هَامِشُ خَطَأ` (planned in batch 8 next to marge `هَامِشُ رِبْح`).
- Kept free in batch 15: **intuïtief** `حَدْسِيّ`, **beweegreden** `دَافِع`, **pluspunt** `نُقْطَةٌ إِيجَابِيَّة` (mirror of minpunt), **discutabel**
  `مَحَلُّ جَدَل`, **lauw** `فَاتِر`, **overdenken** `تَدَبَّرَ` (nadenken holds `تَأَمَّلَ`; `تَأَمُّل` stays blocked).
- **ijkpunt**: batch 15 kept `مِعْيَار` and `مُؤَشِّر` free for it; the text here follows tr referans noktası and uk орієнтир:
  `نُقْطَةٌ مَرْجِعِيَّة` ("reference point"). `مِعْيَار` and `مُؤَشِّر` stay free.
- **tekenend** does not take `مُمَيِّزٌ لِ` (typerend) or bare `مُمَيِّز` (twin of bijzonder): `دَالٌّ عَلَى` ("indicative of", uk показовий).
- **realist** does not take `وَاقِعِيّ` (realistisch): `شَخْصٌ وَاقِعِيّ`, as optimist `شَخْصٌ مُتَفَائِل`.
- `تَرَدُّد`, `مُمَيِّز`, `قَاطِع`, `حَرَّفَ`, `تَأَمُّل`, `حَيَاء`, `غَشَّ`, `إِنْسَانِيّ`, `اِسْتَسْلَمَ`, `اِحْتَضَنَ`, `مُتَسَلِّط`, `نَكِد`, `مُتَجَهِّم`, `مُبَشِّر`:
  not used.

Later B2 words (positions 1415 to 1572, adjectives then verbs) were read in the word list (en) before each sense call, and the texts
here leave these free: garish (showy) (`مُبَهْرَج`; extravagant takes `مُبَالِغٌ فِي الْبَهْرَجَة`), nimble (`رَشِيق`; wendbaar takes `سَهْلُ
الْمُنَاوَرَة`), trivial (`تَافِه`; onbeduidend takes `قَلِيلُ الْأَهَمِّيَّة`), refined (`رَاقٍ`; stijlvol takes `ذُو أَنَاقَة`), random
(haphazard) (bare `عَشْوَائِيّ`; wildgroei has it only in a phrase), to avoid (dodge) (`تَفَادَى`), to dominate (`هَيْمَنَ عَلَى`, no twin with
dominant `مُهَيْمِن`), promising (`مُبَشِّر`, kansrijk), to embrace (an idea) (`اِحْتَضَنَ`), to give in (`اِسْتَسْلَمَ`).

## New rules
None. Choices that lean on an existing precedent:
- **Set adjective expression with `لَا`** (as ondragelijk `لَا يُطَاق`, kept OK in batch 15): onomkeerbaar `لَا رَجْعَةَ فِيهِ`, ongefundeerd
  `لَا أَسَاسَ لَهُ`. Both are the usual MSA phrases ("a decision there is no going back on", "claims with no basis"); the adjective
  alternatives read otherwise (`غَيْرُ قَابِلٍ لِلْعَكْس` is technical, "not invertible"). WEAK (a) for the fit check.
- **Definite object instead of a pause-form tanwin object:** oriënteren `اِسْتَطْلَعَ الْخِيَارَات`, rechtzetten `صَحَّحَ الْخَطَأ`, doorhakken `حَسَمَ
  الْأَمْر`, pareren `صَدَّ الضَّرْبَة`, poneren `طَرَحَ الْفِكْرَة`, aftasten `جَسَّ النَّبْض`; with a preposition: romantiseren `أَضْفَى الرُّومَانْسِيَّةَ
  عَلَى` (as idealiseren), heroverwegen `أَعَادَ النَّظَرَ فِي`, versimpelen `بَالَغَ فِي التَّبْسِيط` (as overschatten).
- **Verb with its governed preposition (rule 8):** afwegen `وَازَنَ بَيْنَ`, hekelen `نَدَّدَ بِ`, toedichten `نَسَبَ زُورًا إِلَى`; prepositional
  complement: doorgronden `فَهِمَ بِعُمْق`, staven `دَعَمَ بِالْأَدِلَّة`; pronoun suffix keeps its vowel: mijmeren `سَرَحَ بِأَفْكَارِهِ`.
- **Verb or adjective plus adverb (rule 16):** paradoxaal `مُتَنَاقِضٌ ظَاهِرِيًّا`, beredeneren `عَلَّلَ مَنْطِقِيًّا`. toedichten has `زُورًا` inside the phrase
  (en and uk "(falsely)").
- **Adjectives written as adjectives:** adjective idafa (as doelloos `عَدِيمُ الْهَدَف`): veelzeggend `بَلِيغُ الدَّلَالَة`, kortzichtig `قَصِيرُ النَّظَر`,
  visionair `بَعِيدُ النَّظَر`, nietszeggend `فَارِغُ الْمَضْمُون`, fraai `حَسَنُ الْمَنْظَر`, kansloos `عَدِيمُ الْفُرَص`, berucht `سَيِّئُ السُّمْعَة`, nutteloos
  `عَدِيمُ الْفَائِدَة`, robuust `قَوِيُّ الْبُنْيَة`, luchtig `خَفِيفُ الظِّلّ`, kleinschalig `صَغِيرُ النِّطَاق`, wendbaar `سَهْلُ الْمُنَاوَرَة`, grillig `مُتَقَلِّبُ
  الْأَهْوَاء`, onbeduidend `قَلِيلُ الْأَهَمِّيَّة`; `ذُو` (as relevant `ذُو صِلَة`, zinvol `ذُو مَعْنَى`): tweeledig `ذُو شِقَّيْن`, betekenisvol `ذُو مَغْزَى`,
  stijlvol `ذُو أَنَاقَة`; participle plus preposition phrase (as uitvoerbaar `قَابِلٌ لِلتَّنْفِيذ`): plausibel, verdedigbaar `قَابِلٌ لِلدِّفَاعِ عَنْهُ`,
  verklaarbaar, bruikbaar, beheersbaar, onherkenbaar `غَيْرُ قَابِلٍ لِلتَّعَرُّفِ عَلَيْهِ`, onhaalbaar `غَيْرُ قَابِلٍ لِلتَّحْقِيق` (negation of haalbaar
  `قَابِلٌ لِلتَّحْقِيق`), voorbarig `سَابِقٌ لِأَوَانِهِ`, afwijkend `خَارِجٌ عَنِ الْمَأْلُوف`, overbodig `زَائِدٌ عَنِ الْحَاجَة`, foutloos `خَالٍ مِنَ الْأَخْطَاء`,
  ijskoud `بَارِدٌ كَالثَّلْج`, riskant `مَحْفُوفٌ بِالْمَخَاطِر`, lachwekkend `مُثِيرٌ لِلسُّخْرِيَة`, hinderlijk `مُقْلِقٌ لِلرَّاحَة`, modieus `مُوَاكِبٌ لِلْمُوضَة`,
  eetbaar `صَالِحٌ لِلْأَكْل`, extravagant `مُبَالِغٌ فِي الْبَهْرَجَة`, stipt `دَقِيقٌ فِي الْمَوَاعِيد`; final governed preposition (as typerend `مُمَيِّزٌ لِ`):
  tekenend `دَالٌّ عَلَى`; negation with `غَيْرُ`: onhaalbaar, volmondig, immoreel, ongeschreven, ongekend, onvoorzien, inactief, onherkenbaar;
  defective in tanwin form (rule 6): resterend `مُتَبَقٍّ`.
- **One adjective written as a prepositional phrase:** haarfijn `بِأَدَقِّ التَّفَاصِيل` (en "in minute detail" and tr "en ince ayrıntısına kadar" are
  adverbial too; Dutch haarfijn is mostly used as an adverb). WEAK (a).
- **Set phrase with a definite second term (rule 3):** gedachtegang `تَسَلْسُلُ الْأَفْكَار`, discrepantie `عَدَمُ التَّطَابُق` (as ongeloof `عَدَمُ
  التَّصْدِيق`), knelpunt `عُنُقُ الزُّجَاجَة` (the idiom of en bottleneck and tr darboğaz), breekpunt `نُقْطَةُ الِانْهِيَار`. **Rule 13:** none (every
  text starts indefinite).
- **Loanwords:** dogmatisch `دُوغْمَائِيّ` (as pragmatisch `بَرَاغْمَاتِيّ`), dynamisch `دِينَامِيكِيّ`.
- **Families worded alike** (check 4): "capable of" (`قَابِلٌ لِ` plausibel, verdedigbaar, verklaarbaar, bruikbaar, beheersbaar, onhaalbaar,
  onherkenbaar, as haalbaar, uitvoerbaar, werkbaar); "devoid of" (kansloos `عَدِيمُ الْفُرَص`, nutteloos `عَدِيمُ الْفَائِدَة`, as doelloos); sight
  (kortzichtig `قَصِيرُ النَّظَر` / visionair `بَعِيدُ النَّظَر`); consistency (consistentie `اِتِّسَاق` / consequent `مُتَّسِق`); abstraction (abstractie
  `تَجْرِيد` / abstract `تَجْرِيدِيّ`); fabrication (verzinsel `اِخْتِلَاق` / verzinnen `اِخْتَلَقَ`); reasons (motivering `تَعْلِيل` / beredeneren `عَلَّلَ
  مَنْطِقِيًّا`); point (pluspunt, ijkpunt `نُقْطَةٌ ...`, minpunt); line (scheidslijn `خَطٌّ فَاصِل`, breuklijn `خَطُّ تَصَدُّع`); meaning (betekenisvol
  `ذُو مَغْزَى`, zinvol `ذُو مَعْنَى`, zingeving `بَحْثٌ عَنِ الْمَعْنَى`, nietszeggend `فَارِغُ الْمَضْمُون`).

## Compounds and culture-bound words: the sense read (en AND tr checked before the Arabic)
Every compound and culture-bound word names its en and tr reading in its writer note ("compound checked" or "idiom checked"). The readings:
- stellingname = taking a stance (en stance, tr tavır alma): `اِتِّخَاذُ مَوْقِف`, the act, not the halte `مَوْقِف`. struikelblok = stumbling block
  (tr engel): `حَجَرُ عَثْرَة`. gedachtegang = line of thought (tr düşünce silsilesi). scheidslijn = dividing line (tr ayrım çizgisi). vuistregel =
  rule of thumb (tr pratik kural, uk емпіричне правило): `قَاعِدَةٌ عَمَلِيَّة`, rule 18. gezichtspunt = point of view (tr bakış açısı). beweegreden
  = motive (tr güdü). goedpraten = to excuse, justify something wrong (en to justify (excuse), tr mazur göstermek): `بَرَّرَ`, not "to speak well".
- tunnelvisie = figurative narrow focus (en tunnel vision, tr at gözlüğü "blinkers", uk тунельне мислення), not the eye condition:
  `رُؤْيَةٌ ضَيِّقَة`. denkfout = error of reasoning (tr düşünce hatası, uk логічна помилка). denkvermogen = reasoning power (tr düşünme
  yeteneği). foutmarge = margin of error (tr hata payı). hamvraag = key question (tr can alıcı soru): `سُؤَالٌ مِحْوَرِيّ`. wensdenken = wishful
  thinking (tr hüsnükuruntu): `تَفْكِيرٌ بِالتَّمَنِّي`.
- doorhakken = "de knoop doorhakken", to take the decision (en to cut (the knot), tr kestirip atmak (karar)): `حَسَمَ الْأَمْر`, not to chop.
  aftasten = to sound out (tr nabız yoklamak): `جَسَّ النَّبْض`, the same idiom in Arabic, not to touch or scan. wildgroei = proliferation,
  uncontrolled growth (tr kontrolsüz artış), not plant growth: `اِنْتِشَارٌ عَشْوَائِيّ`. knelpunt = bottleneck (tr darboğaz). breuklijn = figurative
  fault line (uk лінія розколу): `خَطُّ تَصَدُّع`. breekpunt = breaking point (tr kırılma noktası): `نُقْطَةُ الِانْهِيَار`; the Dutch political
  deal-breaker sense is not carried (WEAK (c)). nietszeggend = empty, meaningless (tr içi boş). zingeving = giving meaning to life (en sense of
  purpose, tr anlam arayışı, uk пошук сенсу): `بَحْثٌ عَنِ الْمَعْنَى`, rule 18. ijkpunt = benchmark, reference point (tr referans noktası).
- kortzichtig = figurative short-sighted (en (narrow), tr ileriyi göremeyen). kansloos = without a chance (en hopeless (no chance), tr şansı
  olmayan). ijskoud = ice-cold (tr buz gibi). kleinschalig = small-scale (tr küçük ölçekli). haarfijn = in minute detail (tr en ince
  ayrıntısına kadar), not "fine as a hair". foutloos = flawless (tr hatasız). lachwekkend = ridiculous (tr gülünesi), not funny. betekenisvol
  (tr anlam yüklü), veelzeggend (en telling (revealing), tr çok şey anlatan), volmondig (en wholehearted, uk беззастережний; tr açık yürekli,
  "open-hearted", is not carried: WEAK), toedichten (en to attribute (falsely), tr (birine) mal etmek), rechtzetten (tr (yanlışı) düzeltmek).
- doorsnee = average, ordinary (tr ortalama (sıradan)), not a cross-section. oriënteren = gathering information before a choice (tr bilgi
  toplamak (karar öncesi), uk збирати інформацію), rule 18; en "orient oneself" is wider.

## Qualifiers
Every qualifier in this batch is required by a rule, is named by the anchors, or is the sense of the Dutch word itself; none is of pattern (d):
- **Named by en, tr or uk:** toedichten `زُورًا` (en, uk "falsely"), versimpelen `بَالَغَ فِي` (en oversimplify, uk надміру), rechtzetten `الْخَطَأ`
  (tr yanlışı, uk помилку), staven `بِالْأَدِلَّة` (uk доказами), ingeving `مُفَاجِئ` (en sudden idea, tr anlık), stipt `فِي الْمَوَاعِيد` (en and tr
  punctual), realist `شَخْصٌ` (tr kişi), oriënteren `الْخِيَارَات` (tr karar öncesi), afwegen `بَيْنَ` (tr seçenekleri).
- **Rule 15 / rule 10 qualifiers or other heads:** listed below.

## Rows on rules 13 to 18 and rule 10 (30 distinct rows)
- Rule 13: none. Rule 14: none (no plain verb here is a twin of an older noun). Rule 17 (titles): none (the 16 B2 titles are untouched).
- Rule 15 (an A1 or A2 row holds the plain gloss), 8 rows: juistheid `صَوَاب` (gezondheid `صِحَّة`), scepsis `تَشَكُّك` (twijfelen `شَكَّ`, so bare
  `شَكّ` is a vowel-only twin), plausibel `قَابِلٌ لِلتَّصْدِيق` (redelijk `مَعْقُول`), opteren `فَضَّلَ` (kiezen `اِخْتَارَ`), benodigd `لَازِم` (nodig
  `ضَرُورِيّ`), doorsnee `اِعْتِيَادِيّ` (gemiddeld `مُتَوَسِّط`; alledaags B1 `عَادِيّ`), robuust `قَوِيُّ الْبُنْيَة` (stevig `مَتِين`), hinderlijk `مُقْلِقٌ
  لِلرَّاحَة` (vervelend `مُزْعِج`).
- Rule 16, 2 rows: paradoxaal, beredeneren.
- Rule 18 (sense follows tr where en is wider or narrower), 4 rows: vuistregel `قَاعِدَةٌ عَمَلِيَّة` (tr pratik kural), oriënteren (tr bilgi
  toplamak), insinuatie `اِتِّهَامٌ مُبَطَّن` (tr üstü kapalı suçlama), zingeving (tr anlam arayışı, uk пошук сенсу).
- Rule 10 only (the plain choice is held by a B1 or B2 row), 16 rows: veelzeggend (expressief `مُعَبِّر`), gezichtspunt `مَنْظُور` (opinie `وِجْهَةُ
  نَظَر`), cynisme `سُخْرِيَةٌ مُتَشَائِمَة` (sarcasme `تَهَكُّم`), realist (realistisch `وَاقِعِيّ`), tunnelvisie (bekrompen `ضَيِّقُ الْأُفُق`; `ضِيقُ
  الْأُفُق` is its vowel-only twin), schandelijk `مُشِين` (schandalig `مُخْزٍ`), tekenend (typerend), rechtzetten (corrigeren `صَحَّحَ`), pareren
  (tegenhouden `صَدَّ`), ingeving (inspiratie `إِلْهَام`), poneren (aftrekken `طَرَحَ`), cryptisch `مُلْغِز` (vaag `مُبْهَم`), blijvend `مُسْتَدِيم`
  (permanent `دَائِم`), stijlvol (elegant `أَنِيق`), stipt (nauwkeurig `دَقِيق`), grillig (wisselvallig `مُتَقَلِّب`).
- Each row is counted once. Every one of the 30 names its rule in the writer sheet note.

## Writer marks (`review/ar-b2-9-writer-fit.csv`: 123 FIT, 35 WEAK)
Same columns as the fit sheet (`id,dutch,pos,category,ar,fit,note`); a reason on each WEAK row and a note on every FIT row. The fit check
gets `review/ar-b2-9-fit-in.csv` with `fit` and `note` blank and must not see the writer sheet. WEAK by part of speech: 9 nouns, 6 verbs,
20 adjectives. WEAK patterns (a row may carry two letters):
- **(a) No short MSA term, a phrase or a loose rendering (20):** onomkeerbaar `لَا رَجْعَةَ فِيهِ`, ongefundeerd `لَا أَسَاسَ لَهُ`, veelzeggend,
  vuistregel, cynisme, oriënteren, paradoxaal, tunnelvisie, volmondig `غَيْرُ مُتَحَفِّظ` (tr açık yürekli not carried), mijmeren `سَرَحَ بِأَفْكَارِهِ`,
  wensdenken, romantiseren, wildgroei, zingeving, afwijkend `خَارِجٌ عَنِ الْمَأْلُوف`, kansloos `عَدِيمُ الْفُرَص`, onherkenbaar (four words),
  extravagant `مُبَالِغٌ فِي الْبَهْرَجَة`, stroef `مُتَعَثِّر` ("halting"), haarfijn (prepositional phrase).
- **(b) Text chosen to stay apart from an older row (13):** veelzeggend, cynisme, tunnelvisie (also (a)), plausibel, realist, tekenend, pareren,
  opteren, poneren, doorsnee, stijlvol, hinderlijk, grillig.
- **(c) Second reading (5):** haalbaarheid `جَدْوَى` (also "use, point"), intrinsiek `جَوْهَرِيّ` (first reads "essential"), breekpunt (the Dutch
  deal-breaker sense), luchtig `خَفِيفُ الظِّلّ` (first reads "good-humoured" of a person), eigenaardig `عَجِيب` (also "wonderful").
- **(d) Qualifier the Dutch word does not carry:** none.
- **Rule 13:** none.
WEAK rate 22.2 per 100 (batch 15: 18.5, batch 14: 17.8). The thinking category is dense in abstract compounds and idioms with no short
MSA term (pattern (a)); 13 of the 35 are (b), the same share as batch 15.

## Rows the writer is least sure of (UNVERIFIED: no Arabic reader checked any row)
The 35 WEAK rows, most of all cynisme (no settled MSA term; the pivot may read "pessimistic sarcasm"), volmondig, stroef, haarfijn (a
prepositional phrase for an adjective, a first), the two `لَا` expressions onomkeerbaar and ongefundeerd, luchtig and opteren (`فَضَّلَ` reads
"preferred"). Among the FIT rows:
- second readings: jahil `جَاهِل` (onwetend; can sound blunt, check 6), `أَصَالَة` (echtheid; also "originality"), `مَنْظُور` (gezichtspunt; also
  "seen, visible"), `سِجَال` (polemiek; also "a debate"), `لَازِم` (benodigd; also the grammar term "intransitive"), `مُقْبِل` (aanstaand; also
  "approaching (someone)"), `مُفَاجِئ` (abrupt; also "surprising"), `سَلِيم` (intact; also "sound, healthy"), `نَقِيّ` (zuiver; also "clean"),
  `تَدَبَّرَ` (overdenken; religious tone in "tadabbur al-Qur'an", the plain sense is general);
- loose fits: doorgronden `فَهِمَ بِعُمْق` (a verb plus adverb phrase; tr word for word), visionair `بَعِيدُ النَّظَر` ("far-sighted", uk
  далекоглядний; the imaginative side of en is weaker), fraai `حَسَنُ الْمَنْظَر` (the "fine" of en), vergeefs `عَبَثِيّ` (also "absurd"),
  versimpelen (tr plain "simplify", ours "over-simplify" with en and uk), beredeneren `عَلَّلَ مَنْطِقِيًّا` next to motivering `تَعْلِيل` (one root),
  discutabel `مَحَلُّ جَدَل` (a noun phrase used as a predicate adjective, planned in batch 15);
- the rule 18 rows vuistregel, insinuatie, oriënteren, zingeving (the pivot may read the tr sense, not en).

## Confusables inside the batch and with older rows (check 5; none is a twin under any key)
- veelzeggend `بَلِيغُ الدَّلَالَة`, tekenend `دَالٌّ عَلَى`, typerend `مُمَيِّزٌ لِ`, expressief `مُعَبِّر`; betekenisvol `ذُو مَغْزَى`, zinvol `ذُو مَعْنَى`;
  nietszeggend `فَارِغُ الْمَضْمُون`, leeg `فَارِغ`.
- kortzichtig `قَصِيرُ النَّظَر`, bekrompen `ضَيِّقُ الْأُفُق`, tunnelvisie `رُؤْيَةٌ ضَيِّقَة`, visionair `بَعِيدُ النَّظَر`.
- gezichtspunt `مَنْظُور`, opinie `وِجْهَةُ نَظَر`, stellingname `اِتِّخَاذُ مَوْقِف`; heroverwegen `أَعَادَ النَّظَرَ فِي`.
- misvatting `مَفْهُومٌ خَاطِئ`, denkfout `خَطَأٌ مَنْطِقِيّ`, drogreden `مُغَالَطَة`, wensdenken `تَفْكِيرٌ بِالتَّمَنِّي`.
- scepsis `تَشَكُّك`, cynisme `سُخْرِيَةٌ مُتَشَائِمَة`, sarcasme `تَهَكُّم`, zelfspot `سُخْرِيَةٌ مِنَ النَّفْس`, lachwekkend `مُثِيرٌ لِلسُّخْرِيَة`, belachelijk
  `سَخِيف`.
- haalbaarheid `جَدْوَى`, haalbaar `قَابِلٌ لِلتَّحْقِيق`, onhaalbaar `غَيْرُ قَابِلٍ لِلتَّحْقِيق`; nutteloos `عَدِيمُ الْفَائِدَة`, vergeefs `عَبَثِيّ`, overbodig
  `زَائِدٌ عَنِ الْحَاجَة`, kansloos `عَدِيمُ الْفُرَص`.
- schandelijk `مُشِين`, schandalig `مُخْزٍ`, immoreel `غَيْرُ أَخْلَاقِيّ`.
- plausibel `قَابِلٌ لِلتَّصْدِيق`, ongelooflijk `عَصِيٌّ عَلَى التَّصْدِيق`, redelijk `مَعْقُول`, verdedigbaar, verklaarbaar.
- consistentie `اِتِّسَاق`, coherent `مُتَرَابِط`, consequent `مُتَّسِق`; discrepantie `عَدَمُ التَّطَابُق`, identiek `مُتَطَابِق`.
- motivering `تَعْلِيل`, beredeneren `عَلَّلَ مَنْطِقِيًّا`, goedpraten `بَرَّرَ`, redeneren `فَكَّرَ بِمَنْطِق`.
- toespeling `تَلْمِيح`, insinuatie `اِتِّهَامٌ مُبَطَّن`; struikelblok `حَجَرُ عَثْرَة`, knelpunt `عُنُقُ الزُّجَاجَة`, breekpunt `نُقْطَةُ الِانْهِيَار`.
- scheidslijn `خَطٌّ فَاصِل`, breuklijn `خَطُّ تَصَدُّع`; pluspunt, ijkpunt `نُقْطَةٌ مَرْجِعِيَّة`, minpunt.
- overdenken `تَدَبَّرَ`, doorgronden `فَهِمَ بِعُمْق`, mijmeren `سَرَحَ بِأَفْكَارِهِ`, afwegen `وَازَنَ بَيْنَ`, nadenken `تَأَمَّلَ`.
- poneren `طَرَحَ الْفِكْرَة`, aankaarten `طَرَحَ لِلنِّقَاش`; opteren `فَضَّلَ`, kiezen `اِخْتَارَ`; rechtzetten `صَحَّحَ الْخَطَأ`, corrigeren `صَحَّحَ`.
- cryptisch `مُلْغِز`, vaag `مُبْهَم`, warrig `مُشَوَّش`, verward `مُرْتَبِك`.
- abrupt `مُفَاجِئ`, onvoorzien `غَيْرُ مُتَوَقَّع`, haastig `مُتَسَرِّع`, voorbarig `سَابِقٌ لِأَوَانِهِ`.
- blijvend `مُسْتَدِيم`, permanent `دَائِم`, gestaag `مُطَّرِد`; grillig `مُتَقَلِّبُ الْأَهْوَاء`, wisselvallig `مُتَقَلِّب`, labiel `مُتَقَلِّبُ الْمِزَاج`, variabel
  `مُتَغَيِّر`.
- doorsnee `اِعْتِيَادِيّ`, gemiddeld `مُتَوَسِّط`, alledaags `عَادِيّ`; afwijkend `خَارِجٌ عَنِ الْمَأْلُوف`, eigenaardig `عَجِيب`, vreemd `غَرِيب`.
- fraai `حَسَنُ الْمَنْظَر`, stijlvol `ذُو أَنَاقَة`, elegant `أَنِيق`, modieus `مُوَاكِبٌ لِلْمُوضَة`, extravagant `مُبَالِغٌ فِي الْبَهْرَجَة`.
- gebrekkig `مَعِيب`, versleten `مُهْتَرِئ`, intact `سَلِيم`, robuust `قَوِيُّ الْبُنْيَة`, stevig `مَتِين`.
- hinderlijk `مُقْلِقٌ لِلرَّاحَة`, vervelend `مُزْعِج`, ergerlijk `مُثِيرٌ لِلْأَعْصَاب`.
- miniem `ضَئِيل`, onbeduidend `قَلِيلُ الْأَهَمِّيَّة`, kleinschalig `صَغِيرُ النِّطَاق`, compact `صَغِيرُ الْحَجْم`; overvloedig `وَفِير`, royaal `سَخِيّ`,
  excessief `مُفْرِط`.
- secundair `ثَانَوِيّ`, bijzaak `أَمْرٌ ثَانَوِيّ`; dominant `مُهَيْمِن`; algeheel `كُلِّيّ`; zuiver `نَقِيّ`, helder `صَافٍ`.

## Sensitive words (check 6)
onwetend `جَاهِل` (neutral MSA "ignorant", can sound blunt, as Dutch onwetend), immoreel `غَيْرُ أَخْلَاقِيّ`, schandelijk `مُشِين`, berucht `سَيِّئُ
السُّمْعَة`, insinuatie `اِتِّهَامٌ مُبَطَّن`, dogmatisch `دُوغْمَائِيّ`, primitief `بِدَائِيّ`: neutral MSA terms for words of the same tone in Dutch.
afwijkend avoids `شَاذّ` (also a slur for homosexual people) and `مُنْحَرِف` (moral deviance). overdenken `تَدَبَّرَ` has a religious tone in
one collocation, not in the word. No slur and no swear word. No owner row from the writer.

## Notes for later batches (B2)
- Taken here, so a later word needs another text: `جَدْوَى`, `جَوْهَرِيّ`, `مَنْظُور`, `بَرَّرَ`, `جَاهِل`, `أَصَالَة`, `مُسْتَحْسَن`, `سِجَال`, `مُشِين`,
  `اِخْتِلَاق`, `تَجْرِيد`, `اِتِّسَاق`, `تَشَكُّك`, `صَوَاب`, `مُعَمَّق`, `بَلَاغِيّ`, `اِعْتِبَاطِيّ`, `سَبَبِيّ`, `مُتَرَابِط`, `تَلْمِيح`, `تَعْلِيل`, `فَضَّلَ`,
  `مَلْمُوس`, `صَرِيح`, `مُشَوَّش`, `مُلْغِز`, `دُوغْمَائِيّ`, `أَمْثَل`, `مُتَبَقٍّ`, `ثَانَوِيّ`, `مُهَيْمِن`, `شَاقّ`, `مُتَدَاوَل`, `مُسْتَدِيم`, `بِدَائِيّ`,
  `مُطَّرِد`, `دِينَامِيكِيّ`, `نَقِيّ`, `كُلِّيّ`, `لَازِم`, `مُهَدِّد`, `اِعْتِيَادِيّ`, `سَلِيم`, `مَعْكُوس`, `مُقْبِل`, `مَعِيب`, `مُفَاجِئ`, `مُفَصَّل`,
  `مُتَغَيِّر`, `عَبَثِيّ`, `مَقْرُوء`, `بَارِع`, `مُتَسَرِّع`, `جَامِح`, `كَارِثِيّ`, `مُهْتَرِئ`, `عَجِيب`, `فَوْضَوِيّ`, `سَخِيّ`, `مُفْرِط`, `مُتَعَثِّر`,
  `مُنْتَبِه`, `ضَئِيل`, `لَزِج`, `وَفِير`, `سَيِّئُ السُّمْعَة` (a later "notorious (well-known)" word needs another text; `ذَائِعُ الصِّيت` is befaamd's).
- Kept free for later B2 words (exact, vowel-only and strict key, checked after the write against all 3,974 `ar` rows and the 68 titles):
  `مُبَهْرَج` (garish (showy)), `رَشِيق` (nimble), `تَافِه` (trivial), `رَاقٍ` (refined), bare `عَشْوَائِيّ` (random (haphazard)),
  `تَفَادَى` (to avoid (dodge)), `هَيْمَنَ عَلَى` (to dominate), `مِعْيَار`, `مُؤَشِّر`, `هَزِيل` (meagre), `مُتَقَلْقِل` (precarious),
  `مُدَمِّر` (destructive), `مُوجَز` (concise), `مُنْذِر` (alarming), `غَيْرُ كَافٍ` (inadequate), `رَتِيب` (monotonous),
  `مُبْتَذَل` (banal; dooddoener has `رَدٌّ مُبْتَذَل`, a phrase).
- Checked and blocked, for every later word: bare `مُعَبِّر` (expressief), `وِجْهَةُ نَظَر` (opinie), `مُخْزٍ` (schandalig), `تَهَكُّم` (sarcasme),
  `ضِيقُ الْأُفُق` (vowel-only twin of bekrompen), bare `شَكّ` (twin of twijfelen `شَكَّ`), `صِحَّة` (gezondheid), `مَعْقُول` (redelijk), `اِخْتَارَ`
  (kiezen), `اِنْتَقَى` (uitkiezen), `صَدَّ` (tegenhouden), `طَرَحَ` (aftrekken), `صَحَّحَ` (corrigeren), `إِلْهَام` (inspiratie), `مُبْهَم` (vaag),
  `مُرْتَبِك` (verward), `مَتِين` (stevig), `مُتَقَلِّب` (wisselvallig), `أَنِيق` (elegant), `دَائِم` (permanent), `عَادِيّ` (alledaags), `مُتَوَسِّط`
  (gemiddeld), `ضَرُورِيّ` (nodig), `دَقِيق` (nauwkeurig), `مُزْعِج` (vervelend), `سَخِيف` (belachelijk), `خَامِل` (sloom), `نَشِيط` (actief), `رَفِيع` (dun), `ذَائِعُ الصِّيت` (befaamd), `مُتَهَالِك` (bouwvallig; rickety needs another text).

## Files for the next steps (all in `review/`)
- `ar-b2-9-fit-in.csv` (`id,dutch,pos,category,ar,fit,note`, answer columns blank): the second editor's fit check.
- `ar-b2-9-blind-pivot-in.csv` (`id,dutch,pos,ar,en_back`) and `ar-b2-9-blind-nl-in.csv` (`id,dutch,pos,ar_blind_nl,article_guess`):
  the blind sheets, 158 rows each, answer columns blank. Agent wording: as recorded in `review/ar-b1-2.findings.md`. 37 nouns for the
  article check (26 de, 11 het stored).
- `ar-b2-9-writer-fit.csv`: the writer's marks; never copied into a scratch folder.

## Checks (writer step)
`npm run typecheck` clean; `npm test`: 564 tests, 563 pass, 0 fail, 1 skipped; `npm run validate`: content and audio valid
(`ar B1: 1164 translated, 0 reviewed (0 by round trip) / 1164 words`, `ar B2: 1414 translated, 0 reviewed (0 by round trip) / 1572
words`, 5 `ar` vowel-only warnings, the same 5 as on `main`: bakken/brood, werken/werk, les/studeren, helpen/onderarm, symptoom/breedte;
none new). A pre-write script outside the repository compared every candidate with all 3,816 earlier `ar` words and the 68 category
titles and with the other new texts (exact, vowel-only, and the stricter key that also folds hamza forms, `ى`/`ي` and `ة`/`ه`). Probes
before the write ruled out `مُعَبِّر`, `وِجْهَةُ نَظَر`, `مُخْزٍ`, `تَهَكُّم`, `ضِيقُ الْأُفُق`, `صِحَّة`, `مَتِين`, `مُتَقَلِّب`, `أَنِيق`, `مُبْهَم`,
`مُتَوَسِّط`, `صَدَّ`, `طَرَحَ`, `صَحَّحَ`, `إِلْهَام`, `اِخْتَارَ` as bare texts. The final run on the 158 texts: 0 exact, 0 vowel-only, 0 strict-key
pairs. Every new text is NFC, without tatweel or bidirectional controls, and only Arabic letters, marks and spaces; the same script checked
that every letter carries a mark except long vowels, `ة`, `آ`, `ى`, the article lam and the pausal last letter (its 9 remaining flags are
the unmarked lam of the article before a sun letter after `لِ`, and `رُو` in `الرُّومَانْسِيَّةَ` as romantisch writes it), and that every
non-final word of a phrase ends in its case vowel or a long vowel. Final tanwin only on the two rule 16 adverbs (`ظَاهِرِيًّا`, `مَنْطِقِيًّا`)
and the rule 6 defective `مُتَبَقٍّ`. The row order of the four sheets equals the slice; `validate-blind-pass --answers fit,note` on the writer
sheet against `fit-in.csv`: valid (158 rows). The ar text in `fit-in`, `writer-fit` and `blind-pivot-in` equals `ar.json` on all 158 rows;
the `ar.json` diff adds 790 lines and removes none; none of the 158 rows has `reviewed: true` or a `review_source`. Articles: the 37
stored articles agree with the writer's reading (all de except the 11 het: struikelblok, pluspunt, gezichtspunt, cynisme, verzinsel,
denkvermogen, wensdenken, paradigma, knelpunt, breekpunt, ijkpunt); the Woordenlijst lookup is the compare step's. DeepL: not read
(`DEEPL_API_KEY` not set; advisory only).

## Not done here
No import, no `reviewed` or `review_source` change, no earlier `ar` row or title changed; `manifest.json`, `release/**`, `scripts/**`,
`data/words*.json`, `data/annotations.json` and the other translation files untouched; `ar` stays excluded. Bookkeeping: the batch 15
row (PR #227) added to `review/ar-b1-b2-summary.md`; group G6 (batches 14 to 17) has 2 owner rows so far (huisman T1, zalig T2).

## Agent instructions used and validation of the three outputs (PM)
Same wording and layout as batch 2 (recorded under "Agent instructions used" in `review/ar-b1-2.findings.md`), with the file prefix `ar-b2-9`; scratch folders `/tmp/ar-b2-9/{fit,blind-pivot,blind-nl}/` outside the repository, one input sheet each. The three agents were told to write their output once, complete (with Python's csv module); every output was validated only after its agent had handed back. The fit reader wrote its file with the Write tool because its Python use was limited to the syntax check; no field needed quoting and the PM's validator read it without errors. The blind Dutch agent left `article_guess` empty for verbs and adjectives (121 empty, 26 de, 11 het). `validate-blind-pass`: blind pivot valid (158 rows); blind Dutch valid (158 rows); fit check valid (158 rows) on a copy with the `note` column emptied (`--answers fit`). Fit check: 146 FIT, 12 WEAK (veelzeggend, intrinsiek, goedpraten, verzinsel, doorhakken, pareren, opteren, kansloos, vergeefs, luchtig, haarfijn, grillig), 0 WRONG; only the 12 WEAK rows have a note. The fit reader flagged doorhakken as fitting only the idiom "de knoop doorhakken" (take the decision), not the bare verb; the compare step must check this against en and tr. The fit reader saw no other file, so its suggested texts must be checked against ar.json in the compare step. Outputs copied unchanged into `review/` before any comparison.

# Compare step (batch 16 = ar B2 batch 9, 2026-12-19)

**Inputs** (committed in f284f99 before any comparison; validated by the PM step, see above): `review/ar-b2-9-blind-pivot-out.csv`
(sonnet), `review/ar-b2-9-blind-nl-out.csv` (sonnet, with `article_guess`; empty for the 121 verbs and adjectives),
`review/ar-b2-9-fit-out.csv` (second editor, strongest model, writer marks blanked: 146 FIT, 12 WEAK, 0 WRONG), writer marks
`review/ar-b2-9-writer-fit.csv` (123 FIT, 35 WEAK). Compare editor: a new agent that wrote neither the batch nor the fit check.
**Outputs:** result sheet `review/ar-b2-9-result.csv`, `review/ar-b2-9.findings.csv` (one row per word, `verdict` OK / WEAK / WRONG /
UNSURE; `severity` `style` for WEAK, blank for OK), owner sheet `review/ar-b2-9-owner.csv` (header only, below), spot check
`review/ar-b2-9-spot-check.csv`. `precheck` in the result sheet is the second editor's fit mark.
**DeepL: not run** (`DEEPL_API_KEY` not set); `deepl` / `deepl_same` are blank, so every finding row would go to the owner.
**Collision check:** every suggested text and every blind Dutch text was compared with all 3,974 `ar` rows and 68 titles (exact,
vowel-only, and the stricter key that folds every hamza seat to one letter, `ى`/`ي` and `ة`/`ه`) by a scratch script outside the
repository. The later B2 words (positions 1415 to 1572) were read in the word list (lemma and en) before any sense call: behendig
(nimble), triviaal (trivial), afweren (to ward off), opzichtig (garish (showy)), notoir (notorious (well-known)) touch this batch (below).

## Counts
- **Pivot pass** (our Arabic back to English, against en and tr): 155 match, 3 close, 0 mismatch. Close: veelzeggend ("eloquent, highly
  meaningful": "eloquent" first), opteren ("to prefer": en to opt is "to choose"; tr tercihte bulunmak names the preference), visionair
  ("far-sighted": the foresight side of en visionary). A reading that equals tr counts as match: the rule 18 rows vuistregel, oriënteren,
  insinuatie, zingeving, and ijkpunt ("reference point" = tr referans noktası), stroef ("halting" = tr tutuk), kansloos ("without chances"
  = tr şansı olmayan), tweeledig, paradigma, toespeling, afwijkend, hinderlijk, extravagant, eigenaardig, stijlvol.
- **Blind Dutch pass** (the blind writer's Arabic against ours): 66 match, 92 close, 0 mismatch. Match: 57 identical texts and 9 small
  form differences (marks left off the article in gedachtegang, nutteloos and foutloos, tanwin form in betekenisvol, a vowel slip in
  primitief and riskant, a definite second term in foutmarge, a dropped preposition in wensdenken and heroverwegen). Close: **28 rows
  where the blind text is held by another row** (exact text of haastig (voorbarig), halte (stellingname), gezondheid (juistheid), opinie
  (gezichtspunt), sarcasme (cynisme), redelijk (plausibel), realistisch (realist), nadenken (overdenken), onomwonden (volmondig),
  drogreden (denkfout), corrigeren (rechtzetten), tegenhouden (pareren), kiezen (opteren), bekritiseren (hekelen), inspiratie (ingeving),
  aftrekken (poneren), mooi (fraai), permanent (blijvend), alledaags (doorsnee), stevig (robuust), onvruchtbaar (vergeefs), elegant
  (stijlvol), vreemd (eigenaardig), grappig (lachwekkend), vervelend (hinderlijk), sloom (inactief), nauwkeurig (stipt), wisselvallig
  (grillig)); 3 twins: vowel-only of bijzonder (tekenend `مُمَيِّز`) and uiteenlopen (discrepantie `تَبَايُن`), strict-key of hopeloos
  (kansloos `مَيْؤُوسٌ مِنْه`, the same word as `مَيْئُوسٌ مِنْهُ` with the other hamza seat); 2 texts kept for a later word (wendbaar `رَشِيق` for
  behendig, onbeduidend `تَافِه` for triviaal). 59 synonyms, bare heads (complement or qualifier dropped), neighbour senses or phrase forms,
  among them afwijkend `شَاذّ` (the word the writer avoided: also a slur), dreigend `وَشِيك` ("imminent") and onherkenbaar `غَيْرُ مَعْرُوف`
  ("unknown").
- **Article check** (37 nouns, 37 guesses: 26 de, 11 het): every stored article was looked up in the Woordenlijst (Taalunie lexicon
  service behind `woordenlijst.org`, one query per word): 36 are listed as nouns with the stored gender (m, f or m/f for de; n for het),
  and **all 37 guesses equal the stored article: 0 disagreements**, so no article owner row. wensdenken is listed only as a verb
  (`hoofdwerkwoord`); the noun is its infinitive, and a nominalised infinitive takes het, as stored. **Two articles:** none (no lemma of
  the batch is listed with m/n or f/n).
- **Close/close rows (3):** veelzeggend and opteren (WEAK, below), visionair (decided OK: both blind readings are the foresight of a
  visionaire leider; the second editor marked it FIT).
- **Fit verdicts (findings sheet):** 150 OK, 8 WEAK (veelzeggend, intrinsiek, pareren, opteren, kansloos, luchtig, haarfijn, grillig),
  0 WRONG, 0 UNSURE. Result sheet: 158 `OK`, 0 `owner`.
- **Three readers (ADR-019):** `npm run three-readers -- --lang ar --result review/ar-b2-9-result.csv --findings
  review/ar-b2-9.findings.csv --deepl <header-only file id,lang,dutch,mt> --dry-run`: 0 with a reading, 0 eligible, **0 released**, 0
  held. Released ids: none.

## Fixes applied to `data/translations/ar.json`
**None.** No row meets the fix rule: where two readers name the same text, a rule or a sense clash blocks it; where they name only the
same defect, no second reader names a free text. Considered and **not applied**:
- **kansloos** `عَدِيمُ الْفُرَص` (writer WEAK (a), second editor WEAK "without opportunities"; the editor and the blind Dutch writer both
  name `مَيْؤُوسٌ مِنْهُ`): the same word as hopeloos `مَيْئُوسٌ مِنْهُ` with the other hamza seat (strict-key twin; uniqueness). The editor's
  `لَا أَمَلَ لَهُ` (free) reads "hopeless" too, next to hopeloos. Pivot "without chances" = tr. WEAK.
- **opteren** `فَضَّلَ` and **grillig** `مُتَقَلِّبُ الْأَهْوَاء` (writer and second editor WEAK each; the editor and the blind Dutch writer both name
  `اِخْتَارَ` / bare `مُتَقَلِّب`): exact texts of kiezen and wisselvallig (rules 10, 15). Pivot "to prefer" (close; tr tercih) and
  "capricious" (= en, tr). WEAK.
- **pareren** `صَدَّ الضَّرْبَة` (writer WEAK (b), second editor WEAK "literal blow"; both the editor and the blind Dutch writer name bare
  `صَدَّ`): exact text of tegenhouden. The editor's `رَدَّ بِبَرَاعَةٍ عَلَى` (free) is one reader's and drops the warding off of tr
  savuşturmak. WEAK.
- **haarfijn** `بِأَدَقِّ التَّفَاصِيل` (writer WEAK (a) and second editor WEAK: an adverbial phrase on an adjective row; the editor and the
  blind Dutch writer both name `دَقِيقٌ جِدًّا`, free): it is nauwkeurig `دَقِيق` plus "very" (a confusable pair, as aangrijpend's blind text in
  batch 15), and it leaves en "in minute detail" and tr "en ince ayrıntısına kadar", which are adverbial themselves; the pivot read ours =
  en. Not a first: adj-toevallig is `بِالصُّدْفَة`. WEAK.
- **luchtig** `خَفِيفُ الظِّلّ` (writer WEAK (c) and second editor WEAK, one defect: reads "witty, likeable" of a person; the editor, one
  option, and the blind Dutch writer both name bare `خَفِيف`, free): bare `خَفِيف` reads "light (in weight)" and drops en's head
  light-hearted, which the pivot read in ours. Optional: the editor's `خَفِيفٌ وَمَرِح`, tr hafif (neşeli) word for word, free. WEAK.
- **veelzeggend** `بَلِيغُ الدَّلَالَة` (writer WEAK (a, b), second editor WEAK and the pivot read "eloquent" first: one defect): only the
  editor names a free text (`بَالِغُ الدَّلَالَة`, "highly telling"; its `مُعَبِّر` is expressief); the blind writer's bare `دَالّ` sits on tekenend
  `دَالٌّ عَلَى`. As imago in B2 batch 1: optional, and "an eloquent look" is the English collocation for a telling one. WEAK.
- **intrinsiek** `جَوْهَرِيّ` (writer WEAK (c) and second editor WEAK: first reads "essential"): the pivot read "intrinsic" and the blind
  writer wrote ours; the editor's `مُتَأَصِّل` / `ذَاتِيّ` are free but one reader's. WEAK.

## The writer's least-sure rows
- **cynisme** `سُخْرِيَةٌ مُتَشَائِمَة`: pivot "pessimistic mockery, cynicism" (names en); blind `تَهَكُّم` is sarcasme. OK.
- **volmondig** `غَيْرُ مُتَحَفِّظ`: pivot "unreserved", the volmondig sense (volmondig toegeven); blind `صَرِيح` is onomwonden. OK.
- **stroef** `مُتَعَثِّر`: pivot "halting" = tr tutuk; blind `جَامِد` ("rigid", free) is en's stiff. OK.
- **haarfijn**, **luchtig**, **opteren**: WEAK (above).
- **onomkeerbaar** `لَا رَجْعَةَ فِيهِ` and **ongefundeerd** `لَا أَسَاسَ لَهُ`: kept, OK, as ondragelijk `لَا يُطَاق` in batch 15. Pivot "irreversible"
  and "having no basis" (= en, tr); the second editor marked both FIT; the blind writer wrote ours for ongefundeerd and the technical
  `غَيْرُ قَابِلٍ لِلْعَكْس` (free) for onomkeerbaar. Both are masculine (`فِيهِ`, `لَهُ`, rule 9).
- **breekpunt** `نُقْطَةُ الِانْهِيَار`: the deal-breaker sense is not carried, but en breaking point and tr kırılma noktası do not name it either;
  pivot "breaking point", the blind writer wrote ours. OK.
- **onwetend** `جَاهِل`: pivot "ignorant" (= en; tr habersiz (bilgisiz)); the blind writer wrote ours; neutral MSA (check 6). OK.
- **ijkpunt** `نُقْطَةٌ مَرْجِعِيَّة`: pivot "reference point" = tr referans noktası (en benchmark); blind `نُقْطَةُ مَرْجِع` (same head and root).
  `مِعْيَار` and `مُؤَشِّر` stay free. OK.
- The FIT rows with a second reading (`أَصَالَة`, `مَنْظُور`, `سِجَال`, `لَازِم`, `مُقْبِل`, `مُفَاجِئ`, `سَلِيم`, `نَقِيّ`, `تَدَبَّرَ`) were each read as en
  by the pivot ("authenticity", "perspective", "polemic, controversy", "necessary", "upcoming", "sudden", "intact", "pure", "to
  contemplate"); the loose fits doorgronden ("to understand deeply"), fraai ("good-looking"), vergeefs ("futile"), versimpelen ("to
  oversimplify"), beredeneren ("to reason logically"), discutabel ("debatable") likewise. visionair: close/close, OK (above).

## The second editor's claims, checked
The fit reader saw no other file; its notes were checked against `ar.json`, the word list and the anchors:
- Suggested texts free under every key: `بَالِغُ الدَّلَالَة`, `مُتَأَصِّل`, `ذَاتِيّ`, `اِلْتَمَسَ الْأَعْذَارَ لِ`, `بَرَّرَ الْخَطَأ`, `أُكْذُوبَة`, `قِصَّةٌ مُخْتَلَقَة`,
  `شَقَّ`, `رَدَّ بِبَرَاعَةٍ عَلَى`, `آثَرَ`, `لَا أَمَلَ لَهُ`, `بِلَا جَدْوَى`, `ذَاهِبٌ سُدًى`, `خَفِيفٌ وَمَرِح`, `خَفِيف`, `دَقِيقٌ جِدًّا`, `بَالِغُ الدِّقَّة`.
  **Blocked:** `مُعَبِّر` (expressief, exact), `قَطَعَ` (snijden, exact), bare `صَدَّ` (tegenhouden), `اِخْتَارَ` (kiezen), `مُتَقَلِّب`
  (wisselvallig), `مَيْؤُوسٌ مِنْه` (hopeloos, strict key). None is in the writer step's kept-free list.
- **doorhakken** "fits only de knoop doorhakken, not the bare verb": en "to cut (the knot)" and tr "kestirip atmak (karar)" both name the
  idiom, and the word sits in `b2-thinking-arguing`; the bare chopping sense is no anchor's. Pivot "to settle the matter", blind bare
  `حَسَمَ` (same head). Not an owner question. OK.
- **goedpraten** "too broad, to justify": pivot "to justify" (= en to justify (excuse)), the blind writer wrote ours; tr mazur göstermek.
  OK. **verzinsel** "the act, not the thing": pivot "fabrication" (en has both readings), the blind writer wrote ours. OK.
- **vergeefs** "leans to absurd": the writer named the same second reading but marked FIT; pivot "futile" (= en), `مُحَاوَلَاتٌ عَبَثِيَّة` is the
  usual "futile attempts"; the blind `عَقِيم` is onvruchtbaar. OK.
- veelzeggend, intrinsiek, pareren, opteren, kansloos, luchtig, haarfijn, grillig: above.

## The writer's compound and culture-bound sense reads, checked
Every reading named in the writer step was set against en and tr and the pivot: stellingname "taking a position", struikelblok
"stumbling block", gedachtegang "train of thought", scheidslijn, vuistregel (tr pratik kural), gezichtspunt "perspective", beweegreden,
goedpraten (above), tunnelvisie "narrow vision" (the figurative sense, not the eye condition), denkfout "logical error", denkvermogen
"ability to think", foutmarge, hamvraag "central question", wensdenken, doorhakken (above), aftasten "to feel out the pulse" (the
idiom of tr nabız yoklamak), wildgroei "random proliferation", knelpunt "bottleneck", breuklijn "fault line", breekpunt, nietszeggend
"empty of content", zingeving "search for meaning" (tr), ijkpunt (tr), kortzichtig "short-sighted", kansloos (tr), ijskoud, kleinschalig,
haarfijn (= en), foutloos, lachwekkend "ridiculous", betekenisvol, veelzeggend (close, above), volmondig "unreserved", toedichten "to
falsely attribute to", rechtzetten, doorsnee "ordinary", oriënteren (tr): all read as en or tr. None is a mismatch.

## How the readers were weighed
- Writer vs second editor: both FIT 119, both non-FIT 8, second editor only 4 (goedpraten, verzinsel, doorhakken, vergeefs), writer
  only 27.
- Both non-FIT (8): all WEAK; none fixed (above).
- Second editor only (4): all OK (the pivot read each as en or tr; the blind writer wrote ours for goedpraten and verzinsel).
- Writer only (27: haalbaarheid, onomkeerbaar, vuistregel, cynisme, oriënteren, plausibel, realist, paradoxaal, tunnelvisie, tekenend,
  volmondig, mijmeren, wensdenken, ongefundeerd, romantiseren, wildgroei, breekpunt, poneren, zingeving, afwijkend, doorsnee,
  onherkenbaar, stijlvol, eigenaardig, hinderlijk, extravagant, stroef): all OK. The second editor marked them FIT and the pivot read
  each as en or tr; where the blind writer wrote another text it is held by another row or a twin of one (10 of them) or no second reader names the defect.
- Confusables (check 5): as listed in the writer step; none is a twin under any key.
- Sensitive words (check 6): as the writer step; the blind writer's `شَاذّ` for afwijkend is the slur-adjacent word the writer avoided
  (ours, `خَارِجٌ عَنِ الْمَأْلُوف`, read "unusual"). Nothing new.

## Owner rows (`review/ar-b2-9-owner.csv`: header only, 0 rows)
- **Tier 1:** none. **Tier 2:** none. No WRONG or UNSURE verdict, no mismatch, no article disagreement, no fix to accept.
- **Tier 3, skip:** not listed: the 8 WEAK rows (optional suggestions in the findings sheet) and the rule rows of the writer step.
- No priority guide here: it is written once per owner-sheet group (G6 = batches 14 to 17) by the business analyst. G6 so far: 2 rows
  (huisman T1, zalig T2), unchanged by this batch.

## Spot check (ADR-019) and native read
- **Draw:** `npm run spot-check -- draw --lang ar --seed 20261219 --result review/ar-b2-9-result.csv`: pool 158 (`OK` rows), 0 released,
  the tally does not force 50. Seed form copied from batch 15 (the date; batch 16 runs on 2026-12-19, so the same seed).
- **Sheet** `review/ar-b2-9-spot-check.csv`: 20 initial and 30 extension rows with en, our Arabic, the pivot reading and the blind Dutch
  Arabic; DeepL not read. Initial 20: inactief, lachwekkend, hamvraag, optimaal, ingeving, bedreven, modieus, onbeduidend, fraai,
  toedichten, extravagant, eigenaardig, polemiek, bruikbaar, miniem, toespeling, beweegreden, arbitrair, overbodig, ongefundeerd.
- **Rule:** 0 errors pass; 1 error adds the 30; 2 or more in the 20 fail. The read needs someone who reads Arabic; none is named.

## Notes for later batches (B2)
- Free and named here (exact, vowel-only and strict key): `بَالِغُ الدَّلَالَة`, `مُتَأَصِّل`, `ذَاتِيّ`, `اِلْتَمَسَ الْأَعْذَارَ لِ`, `بَرَّرَ الْخَطَأ`,
  `أُكْذُوبَة`, `قِصَّةٌ مُخْتَلَقَة`, `رَدَّ بِبَرَاعَةٍ عَلَى`, `آثَرَ`, `لَا أَمَلَ لَهُ`, `بِلَا جَدْوَى`, `ذَاهِبٌ سُدًى`, `خَفِيفٌ وَمَرِح`, `خَفِيف`,
  `بَالِغُ الدِّقَّة`, `غَيْرُ قَابِلٍ لِلْعَكْس`, `جَامِد`, `مُسْرِف`, `عَقَبَة`, `مَيْزَة`, `شَائِع`, `شَامِل`, `قَادِم`, `نَاقِص`, `مُنْفَلِت`, `بَالٍ`,
  `جَلِيدِيّ`, `عَصْرِيّ`, `غَامِض`, `مُتَمَاسِك`, `ثُنَائِيّ`, `تَعَسُّفِيّ`, `سَبَرَ`, `جَدَل`, `غَمْز`, `وَشِيك`, `مُسْتَعْجِل`, `اِسْتِشْرَافِيّ`.
  `شَاذّ` is free but avoided (slur-adjacent).
- afweren (to ward off) sits next to pareren `صَدَّ الضَّرْبَة` (pivot "to ward off the blow"): it needs a text apart from it, and bare
  `صَدَّ` is tegenhouden. opzichtig (garish (showy)) keeps `مُبَهْرَج`; the pivot read extravagant as "flashy", so the two prompts sit
  close. notoir (notorious (well-known)) cannot take berucht's `سَيِّئُ السُّمْعَة`. behendig keeps `رَشِيق`, triviaal `تَافِه` (the blind
  Dutch writer reached for both here).
- Taken or blocked (checked here): `مَيْئُوسٌ مِنْهُ` / `مَيْؤُوسٌ مِنْهُ` (hopeloos, either hamza seat), `قَطَعَ` (snijden), `عَقِيم` (onvruchtbaar),
  `مُضْحِك` (grappig), `اِنْتَقَدَ` (bekritiseren), `جَمِيل` (mooi), `غَرِيب` (vreemd), `خَامِل` (sloom), `مُغَالَطَة` (drogreden), `صَرِيح`
  (onomwonden), and the 28 rows of the blind Dutch count above.

## Not done here
No import (`import-roundtrip` / `import-review`), no `reviewed` or `review_source` change; no text in `ar.json` changed in this step;
`manifest.json`, `release/**`, `scripts/**`, `data/words*.json`, `data/annotations.json` and the other translation files untouched; `ar`
stays excluded. The batch 16 row of `review/ar-b1-b2-summary.md` is left to the PM after the merge.

## How long the owner needs
0 lines: nothing to read for this batch. The 20-word native read: about 20 minutes, 30 more only after one error; it needs someone who
reads Arabic.
