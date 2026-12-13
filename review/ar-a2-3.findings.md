# ar A2 batch 3 (T-573, 2026-12-14): writer step

**Words:** 165 A2 words, `noun-zand` (A2 position 331) to `verb-worden` (position 495), in file order of `data/words-own.json`
(`data/words.json` is empty). Mix: 64 nouns, 66 adjectives, 35 verbs. Categories: describing 42, communication 38, nature-weather 35,
feelings 33, work-study 5, daily-verbs 4, services 3, free-time 2, and one each clothes, people, city-transport.
**State:** all 165 rows `reviewed: false`, no `review_source`; `ar` stays excluded. No blind pass or second fit check has run.
After this batch `ar` A2 has 495 translated of 988.

**DeepL:** not read; `DEEPL_API_KEY` is not set in the writer's environment (advisory only).

## Writing rule (as batches 1 and 2)
MSA, fully vowelled, pausal last letter, final shadda kept, NFC, nouns indefinite without `ال`. First word of a noun-adjective or
idafa phrase carries its case vowel (`كَثِيبٌ رَمْلِيّ`, `رَدُّ فِعْل`, `لُغَةٌ أُمّ`, `مُثِيرٌ لِلِاهْتِمَام`). A final noun object
after a verb is in the pause form (`حَدَّدَ مَوْعِد`, `أَرْسَلَ بَرِيدًا إِلِكْتْرُونِيّ` keeps tanwin on the first word of its
noun-adjective phrase); pronoun-suffix objects keep their vowel (`قَدَّمَ نَفْسَهُ`). Weather verbs follow A1 `أَمْطَرَتْ`
(`هَبَّتِ الرِّيح`, `تَسَاقَطَ الثَّلْج`). Adjectives masculine singular.

## Lessons applied
- No exact-text or vowel-only duplicate of any existing `ar` text: `npm run validate` shows only the 4 old vowel-only warnings.
  One new twin was caught and fixed before the sheets were built: voelen `شَعَرَ` vs haar `شَعْر`, now `أَحَسَّ`.
- `bericht` is `رِسَالَةٌ قَصِيرَة` (not `رِسَالَة`, which boodschap keeps by owner decision); `brief` is `خِطَاب`.
- Near-synonym pairs kept apart by the text: waar `صَحِيح` / juist `صَائِب`; rustig `هَادِئ` / stil `صَامِت`; eenzaam `وَحِيد` /
  alleen `بِمُفْرَدِهِ`; leuk `لَطِيف` (A1) / lief `طَيِّب` / aardig `وَدُود`; eigen `خَاصّ` / bijzonder `مُمَيَّز`; haas
  `أَرْنَبٌ بَرِّيّ` / konijn `أَرْنَب`; spannend `مُشَوِّق` / interessant `مُثِيرٌ لِلِاهْتِمَام`; ijs (A1 `جَلِيد`) vs sneeuw `ثَلْج`.
- Defective/maqsur forms: `آمِن` (not defective), `اِشْتَكَى`, `اِسْتَرْخَى`, `بَكَى`, `حَكَى`, `عَنَى`, `دَعَا` are past verbs;
  no noun needed tanwin. No word starts with sukun.

## Writer marks for the second editor (`review/ar-a2-3-fit-in.csv`, `fit` and `note` filled)
150 `FIT`, 15 `WEAK`; `review/ar-a2-3.findings.csv` has the same 15 as `unsure` (0 wrong, 0 style). WEAK rows: alleen, lief, missen,
gezellig, eigen, juist, druk, hard, kapot, dun, aardig, brief, voorstellen, informatie (plural), welkom (participle phrase "welcomed").
Words with a wide Dutch sense that were settled, not marked: geluk `حَظّ` (luck, en says luck), stem `صَوْت` (voice), reageren
`تَفَاعَلَ`, ontvangen `تَلَقَّى`, informeren `أَبْلَغَ`, erg `فَظِيع`, nerveus `عَصَبِيّ`, hopen `أَمِلَ`.

## Files for the next steps (all in `review/`)
- `ar-a2-3-fit-in.csv` (`id,dutch,pos,category,ar,fit,note`), 165 rows, writer's marks filled.
- `ar-a2-3-blind-pivot-in.csv` (`id,dutch,pos,ar,en_back`) and `ar-a2-3-blind-nl-in.csv` (`id,dutch,pos,ar_blind_nl,article_guess`),
  165 rows each, empty answer columns.

## Checks (writer step)
`npm run typecheck` clean; `npm test -- --test-concurrency=3`: 535 pass, 0 fail (536 tests); `npm run validate`: content and audio
valid, `ar A2: 495 translated, 0 reviewed / 988`, 4 old vowel-only warnings. `npm run validate-blind-pass -- --input X --output X`
on both blind sheets: they parse and report only the empty answer columns, as expected before the passes.

## Not done here
Independent fit check, blind passes, compare step, owner sheet and spot check (the PM runs them). No import; `reviewed` and
`review_source` untouched; `manifest.json`, `release/**` and `src` untouched.

# Compare step (T-573 batch 3, 2026-12-14)

**Inputs** (committed in ba3f720 before any comparison; each checked by the PM with `npm run validate-blind-pass`, 165 rows):
`review/ar-a2-3-blind-pivot-out.csv`, `review/ar-a2-3-blind-nl-out.csv`, `review/ar-a2-3-fit-out.csv` (second editor: 160 FIT,
5 WEAK, 0 WRONG). **Outputs:** result sheet `review/ar-a2-3-result.csv`, findings `review/ar-a2-3.findings.csv` (replaces the
writer's 15 marks; those are settled below), spot check `review/ar-a2-3-spot-check.csv`, owner sheet `review/ar-a2-3-owner.csv`
(exported last). All sheets show the current `ar.json` text.

**DeepL: not read.** `DEEPL_API_KEY` is not set in this environment, so `mt-check` was not run and `deepl`/`deepl_same` are blank.
Without it every finding row goes to the owner (ADR-012 rule 5).

## Counts
- **Pivot pass** (our Arabic back to English, against en): 154 match, 11 close, 0 mismatch. Close: lief ("kind"), gezellig
  ("intimate"), bekend ("famous"), druk ("crowded"), stil ("silent"), fijn ("enjoyable"), kapot ("out of order"), aardig
  ("friendly"), voorstellen ("to introduce oneself"), bericht ("short message"), afspreken ("to set a date").
- **Blind Dutch pass** (the blind writer's Arabic against ours): 132 match, 32 close, 1 mismatch.
  - The matches include vowel-only and number differences: the blind writer leaves out the case vowel on the first word of a
    phrase (duin, huisdier, haas, regenboog, website, moedertaal, ...), writes collective `بَجَع` (zwaan) and has vowel slips
    (`فِطْر` paddenstoel, `مُعْطَّل` kapot); ours kept.
  - Close (32): synonyms (nat, spannend, ongelukkig, dankbaar, verbaasd, zeker, vertellen), one word for our phrase or the reverse
    (sneeuwen, verliefd, vervelen, gezellig, afspreken, mailen, groeten), a weaker word (erg `سَيِّئ`), the exact text of another
    row, so not available (alleen = eenzaam, lief/fijn/aardig = leuk, juist = waar, druk = bezig, stil = rustig, brief/bericht =
    boodschap, interessant = fijn, bijzonder = old eigen, voelen = the twin of haar), and four where the blind writer proposed a
    different word (nerveus, bekend, reageren: now our text; hopen `تَمَنَّى`: kept, vowel fix only; voorstellen `عَرَّفَ`).
  - Mismatch (1): geluk (`سَعَادَة`, happiness): the blind writer took the other sense; en is luck.
- **Article check** (64 nouns): 1 disagreement, duin (stored het, guess de). The owner accepted both on 2026-10-17 (A17); stored
  het kept, owner row (rule 5).
- **Close/close rows** (10): 8 settled `OK` by the editor, 2 to the owner.
  - `OK`: gezellig (`حَمِيمِيّ` as in `جَوٌّ حَمِيمِيّ`, no one-word cosy; second editor FIT), druk (busy place; `مَشْغُول` is bezig),
    stil (`هَادِئ` is rustig), fijn (enjoyable is in the fijn sense; `لَطِيف` is leuk), aardig (`لَطِيف` is leuk), bericht
    (`رِسَالَة` is boodschap by owner B17), voorstellen (zich voorstellen is the A2 use; second editor FIT), afspreken (both
    readers read making an appointment).
  - Owner: bekend (applied fix), lief (confusable with aardig).
- **Verdicts:** 156 `OK`, 9 `owner`.
- **Findings** (`review/ar-a2-3.findings.csv`, 9 rows): 1 wrong, 8 unsure, 0 style. All 9 are the owner rows.
- **Three readers (ADR-019):** `npm run three-readers -- --lang ar --result review/ar-a2-3-result.csv --findings
  review/ar-a2-3.findings.csv --deepl <header-only file> --dry-run`: 0 with a reading, 1 eligible, **0 released**, 9 held
  (1 severity, 5 class, 1 no reading, 2 not a text question). Released ids: none.

## Fixes applied to `data/translations/ar.json` (5 rows, `reviewed` left `false`)
| id | was | now | why |
|---|---|---|---|
| verb-hopen | أَمِلَ | أَمَلَ | certain: the dictionary form is `أَمَلَ يَأْمُلُ` (Hans Wehr amala u, Lisan al-Arab); second editor WEAK with this fix |
| adj-nerveus | عَصَبِيّ | مُتَوَتِّر | second editor and blind Dutch writer agree (`عَصَبِيّ` first reads irritable); fits the owner's tr gergin (A18) |
| adj-bekend | مَشْهُور | مَعْرُوف | second editor and blind Dutch writer agree; the pivot read "famous", which is beroemd |
| verb-reageren | تَفَاعَلَ | رَدَّ عَلَى | second editor (`رَدَّ عَلَى`) and blind Dutch writer (`رَدَّ`) agree on respond; `تَفَاعَلَ` reads interact |
| adj-eigen | خَاصّ | خَاصٌّ بِهِ | writer WEAK and second editor WEAK, same fix; first word with its case vowel, pronoun keeps its vowel (as `مُرَحَّبٌ بِهِ`) |

All 5 stay owner rows ("accept the fix"). Owner decisions read first (`review/owner-*.md`): erg awful (A9), nerveus gergin (A18),
duin article (A17), lief sevimli, stem ses (human voice), boodschap message (B17); none is overruled. No new vowel-only twin
warnings (`npm run validate`: the 4 old `ar` warnings); `أَمَلَ` has no twin because no hoop row exists.

## Owner rows (9, `review/ar-a2-3-owner.csv`, each with a recommendation)
- **Applied fixes, confirm (5):** hopen, nerveus, bekend, reageren, eigen. Recommend accept.
- **Blind Dutch mismatch, keep (1):** geluk `حَظّ` (en luck; uk щастя is happiness, tr has both).
- **Close/close with a confusable, keep (1):** lief `طَيِّب` (pivot "kind" = aardig's en); alternative `حُلْو`.
- **Article, keep (1):** duin het (already accepted by the owner, A17).
- **Category, keep (1):** pech in a2-city-transport while en and ar say "bad luck" (second editor's note; category and en
  are reviewed data, not changed here).

## Writer marks settled
Kept as `OK` (second editor FIT; the blind alternative is either the same word or the exact text of another row): alleen, missen,
gezellig, juist, druk, hard, kapot, dun, aardig, informatie, brief, voorstellen, welkom. Applied: eigen. To the owner: lief.
Second-editor FIT notes kept as `OK`: vriezen, zwaan, verliefd, ongelukkig, stil, informatie, brief, afspreken, leugen
(`كَذْبَة`, `كِذْبَة` also attested), mailen (three words, follows the phrase rule), moedertaal, groeten.

## Collisions for later batches (named by the editors)
- **beroemd** (A2, famous): `مَشْهُور` is now free (bekend is `مَعْرُوف`); use it.
- **gespannen** (B1, tense) vs nerveus `مُتَوَتِّر`: gespannen needs another text (e.g. `مَشْدُود الْأَعْصَاب` or a qualifier).
- **vreselijk** (A2, terrible) vs erg `فَظِيع`: use another word, e.g. `مُرِيع`.
- **geluid** (A2, sound) vs stem `صَوْت` (voice): geluid needs a qualifier or another word; `ضَجِيج` is noise (lawaai), not sound.
- **app / appen** (A2) vs bericht `رِسَالَةٌ قَصِيرَة`: appen must not reuse that text exactly (e.g. `رَاسَلَ عَبْرَ تَطْبِيق`).
- **bevriezen** (B1) vs vriezen `تَجَمَّدَ`: needs a qualifier (second editor's note).
- **Batch 1 row that differs, not changed here:** ongezond `غَيْر صِحِّيّ` lacks the case vowel on the first word (rule:
  `غَيْرُ`, as ongelukkig `غَيْرُ سَعِيد`). Like afvallen in batch 2's notes, the PM decides whether to align it there.

## Spot check (ADR-019) and native read
- **Draw:** `npm run spot-check -- draw --lang ar --seed 20261214 --result review/ar-a2-3-result.csv`: pool 156 (`OK` rows),
  0 released, the tally does not force 50.
- **Sheet** `review/ar-a2-3-spot-check.csv`: 20 initial and 30 extension rows with en, our Arabic, the pivot reading and the
  blind Dutch Arabic; DeepL not read. Initial 20: vreemd, leugen, afscheid, nieuwsgierig, bijzonder, zacht, paddenstoel,
  waarheid, verbaasd, sneeuwen, ontvangen, moedertaal, brief, zonnig, voelen, bedanken, dun, mist, missen, belangrijk.
- **Released ids:** none.
- **Rule:** 0 errors pass; 1 error adds the 30; 2 or more in the 20 keep `ar` out.

## Not done here
No import (`import-roundtrip`/`import-review` are the PM's and the owner's, ADR-012); `reviewed` and `review_source` untouched;
`manifest.json`, `release/**` and `src` untouched.

## How long the owner needs
9 owner rows, each a yes/no from English (about 8 minutes), plus the 20-word native read (about 20 minutes, 30 more only
after one error).
