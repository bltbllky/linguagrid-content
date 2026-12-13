# ar A2 batch 4 (T-573, 2026-12-14): writer step

**Words:** 165 A2 words, `verb-blijven` (A2 position 496) to `noun-piloot` (position 660), in file order of `data/words-own.json`
(`data/words.json` is empty). Mix: 78 nouns, 73 verbs, 14 adjectives. Categories: daily-verbs 44, home 35, health 28, work-study 22,
city-transport 19, services 8, food 6, communication 2, free-time 1.
**State:** all 165 rows `reviewed: false`, no `review_source`; `ar` stays excluded. No blind pass or second fit check has run.
After this batch `ar` A2 has 660 translated of 988.

**DeepL:** not read; `DEEPL_API_KEY` is not set in the writer's environment (advisory only).

## Writing rule (as batches 1 to 3)
MSA, fully vowelled, pausal last letter, final shadda kept, NFC, nouns indefinite without `ال`. First word of a noun-adjective or
idafa phrase carries its case vowel (`عَمَلِيَّةٌ جِرَاحِيَّة`, `تَيَّارٌ كَهْرَبَائِيّ`, `مُعَلِّمٌ اِبْتِدَائِيّ`, `حَبَّةُ دَوَاء`). A final noun
object after a verb is in the pause form (`تَنَاوَلَ دَوَاء`, `قَدَّمَ طَلَب`); a noun-adjective object keeps tanwin on its first word
(`أَجْرَى عَمَلِيَّةً جِرَاحِيَّة`); pronoun-suffix objects keep their vowel (`أَخَذَ مَعَهُ`, `خَفَّضَ حَرَارَتَهُ`). Adjectives masculine singular.

## Lessons applied
- No exact-text or vowel-only duplicate of any existing `ar` text. `npm run validate` shows only the 4 old vowel-only warnings.
  Two twins were caught and fixed before the sheets were built: levend `حَيّ` is the exact text of buurt, now `عَلَى قَيْدِ الْحَيَاة`;
  koelen `بَرَّدَ` is the vowel-only twin of kou `بَرْد`, now `خَفَّضَ حَرَارَتَهُ`.
- Taken texts kept: boodschap `رِسَالَة`, bericht `رِسَالَةٌ قَصِيرَة`, bekend `مَعْرُوف`, nerveus `مُتَوَتِّر`, erg `فَظِيع`, stem `صَوْت`.
  Of the collision notes, only **geluid** falls in this batch: `صَوْتٌ مَسْمُوع` (WEAK, qualifier). beroemd, gespannen, vreselijk, app,
  appen and bevriezen are not in this batch; boekhandel is not either.
- Owner decisions read first (`review/owner-*.md`): bot and long are A2 health words, herstellen is "to repair" (core A4),
  regelen "to arrange" (C32), rapport is the school report, vrachtwagen is the everyday lorry, batterij is the battery (not the pill),
  brand is the fire, mondkap keeps de. No decision is overruled.
- Near-synonym pairs kept apart by the text: hal `رَدْهَة` / gang `مَمَرّ`; houden `أَمْسَكَ` / pakken `قَبَضَ عَلَى`; herstellen `أَصْلَحَ` /
  verbeteren `حَسَّنَ` / verbouwen `رَمَّمَ`; zorgen `اِهْتَمَّ بِ` / verzorgen `اِعْتَنَى بِ`; regelen `دَبَّرَ` / organiseren `نَظَّمَ`;
  proberen `حَاوَلَ` / testen `جَرَّبَ`; controleren `تَحَقَّقَ مِنْ` / controle `فَحْص`; terugkomen `عَادَ` / teruggaan `رَجَعَ`;
  kanaal `قَنَاةٌ مِلَاحِيَّة` (gracht keeps `قَنَاة`); meester `مُعَلِّمٌ اِبْتِدَائِيّ` (leraar `مُعَلِّم`); klok `سَاعَةُ حَائِط`
  (horloge `سَاعَةُ يَد`); brand `حَرِيق` / branden `اِشْتَعَلَ`; stroom `تَيَّارٌ كَهْرَبَائِيّ` / energie `طَاقَة`.
- No maqsur or defective noun needed tanwin (`سَارِي الْمَفْعُول` is a construct, so no tanwin). No word starts with sukun.

## Writer marks for the second editor (`review/ar-a2-4-fit-in.csv`, `fit` and `note` filled)
147 `FIT`, 18 `WEAK`; `review/ar-a2-4.findings.csv` has the same 18 as `unsure` (0 wrong, 0 style). WEAK rows: houden, laten, delen,
pakken, lukken, regelen, terugkomen, teruggaan, geluid, spul (plural), ernstig, pot, rapport, taak, levend (phrase), testen, meester
(qualifier), koelen (phrase). Words with a wide Dutch sense that were settled, not marked: blijven, zetten, lijken `أَشْبَهَ`, halen
`جَلَبَ`, veranderen `تَغَيَّرَ`, stoppen `تَوَقَّفَ`, plaats `مَكَان`, doel `هَدَف`, hoek `زَاوِيَة`.

## Files for the next steps (all in `review/`)
- `ar-a2-4-fit-in.csv` (`id,dutch,pos,category,ar,fit,note`), 165 rows, writer's marks filled.
- `ar-a2-4-blind-pivot-in.csv` (`id,dutch,pos,ar,en_back`) and `ar-a2-4-blind-nl-in.csv` (`id,dutch,pos,ar_blind_nl,article_guess`),
  165 rows each, empty answer columns. The pivot sheet shows only the Arabic text, the Dutch sheet no existing text and no article.

## Checks (writer step)
`npm run typecheck` clean; `npm test -- --test-concurrency=3`: 535 pass, 0 fail (536 tests); `npm run validate`: content and audio
valid, `ar A2: 660 translated, 0 reviewed / 988`, 4 old vowel-only warnings. `npm run validate-blind-pass -- --input X --output X`
on both blind sheets: they parse and report only the empty answer columns, as expected before the passes.

## Not done here
Independent fit check, blind passes, compare step, owner sheet and spot check (the PM runs them). No import; `reviewed` and
`review_source` untouched; `manifest.json`, `release/**` and `src` untouched.

# Compare step (T-573 batch 4, 2026-12-14)

**Inputs** (committed in 169377c before any comparison; each checked by the PM with `npm run validate-blind-pass`, 165 rows):
`review/ar-a2-4-blind-pivot-out.csv`, `review/ar-a2-4-blind-nl-out.csv`, `review/ar-a2-4-fit-out.csv` (second editor: 161 FIT,
4 WEAK, 0 WRONG). **Outputs:** result sheet `review/ar-a2-4-result.csv`, findings `review/ar-a2-4.findings.csv` (replaces the
writer's 18 marks; those are settled below), spot check `review/ar-a2-4-spot-check.csv`, owner sheet `review/ar-a2-4-owner.csv`
(exported last). All sheets show the current `ar.json` text; the pivot column is the reading of the text the readers saw.

**DeepL: not read.** `DEEPL_API_KEY` is not set in this environment, so `mt-check` was not run and `deepl`/`deepl_same` are blank.
Without it every finding row goes to the owner (ADR-012 rule 5).

## Counts
- **Pivot pass** (our Arabic back to English, against en): 151 match, 14 close, 0 mismatch. Close: laten ("leave"), delen
  ("divide up"), zorgen ("care about"), pakken ("seize"), terugkomen ("return"), branden ("catch fire"), hal ("hallway", the en
  of gang; gang read "corridor"), beker ("cup"; kopje is `فِنْجَان`), ernstig ("severe"), buigen ("bend over"), taak ("duty"),
  aanvragen ("submit a request"), hoek ("angle"; `زَاوِيَة` is corner and angle), snelweg ("fast road").
- **Blind Dutch pass** (the blind writer's Arabic against ours): 130 match, 34 close, 1 mismatch.
  - The blind writer gave verbs in the imperfect (`يَبْقَى` for `بَقِيَ`); the same verb counts as match. Matches also include
    vowel slips (zeef `مُصْفَاة`, rekenen `يَحْسِبُ`, which is the "to deem" verb), a form II of our root (legen) and definite or
    construct forms of our phrase (huisarts, som); ours kept.
  - Close (34): synonyms (lijken, halen, regelen, inrichten, verbouwen, testen, geldig, stuur `مِقْوَد`, vlucht, aanvragen,
    branden), one word for our phrase or a shortened phrase (stroom, doek, klok, kanaal, innemen, opereren, brandweer), the
    other sense of the Dutch word (omdraaien turn over, rapport written report, delen divide, veranderen transitive), a wider
    word (pot `وِعَاء`), and the exact text or root of another row, so not available: pakken = nemen, lukken = slagen,
    controleren = controle, rennen = hardlopen, bewaren = opslaan, geluid = stem (owner), koelen = the twin of kou, ernstig =
    gevaarlijk, levend = buurt, taak = opdracht, meester = leraar.
  - Mismatch (1): herstellen (`يَتَعَافَى`, recover): the blind writer took the other sense; en is "to repair" by owner core A4.
- **Article check** (78 nouns): 0 disagreements; every `article_guess` equals the stored article.
- **Close/close rows** (6): 5 settled `OK` by the editor, 1 to the owner.
  - `OK`: delen (both read divide, which Dutch delen also means; second editor FIT, `تَقَاسَمَ` only "slightly more common"),
    branden (`اِشْتَعَلَ` is to be alight; `يَحْتَرِقُ` burn up is wider), ernstig (`شَدِيد` severe; `خَطِير` is gevaarlijk;
    second editor FIT), taak (en "task (duty)" is the pivot's "duty"; `مُهِمَّة` is opdracht), aanvragen (both readers read
    applying with a request).
  - Owner: pakken (applied fix).
- **Verdicts:** 159 `OK`, 6 `owner`.
- **Findings** (`review/ar-a2-4.findings.csv`, 6 rows): 1 wrong, 5 unsure, 0 style. All 6 are the owner rows.
- **Three readers (ADR-019):** `npm run three-readers -- --lang ar --result review/ar-a2-4-result.csv --findings
  review/ar-a2-4.findings.csv --deepl <header-only file> --dry-run`: 0 with a reading, 1 eligible, **0 released**, 6 held
  (4 class, 1 severity, 1 no reading). Released ids: none.

## Fixes applied to `data/translations/ar.json` (4 rows, `reviewed` left `false`)
| id | was | now | why |
|---|---|---|---|
| verb-likken | لَعَقَ | لَعِقَ | certain: the dictionary form is `لَعِقَ يَلْعَقُ` (Lisan al-Arab, Hans Wehr la'iqa a); the blind Dutch imperfect `يَلْعَقُ` fits it |
| verb-pakken | قَبَضَ عَلَى | اِلْتَقَطَ | writer WEAK and second editor WEAK with this fix; pivot read "seize"; fits the owner's calm take/grab (A8, tr eline almak) |
| verb-lukken | تَوَفَّقَ | تَمَكَّنَ مِنْ | writer WEAK and second editor WEAK with this fix ("managed to"); slagen keeps `نَجَحَ`, kunnen `اِسْتَطَاعَ` |
| noun-pot | بَرْطَمَان | مَرْطَبَان | writer WEAK (vowelling unsure) and second editor WEAK with this MSA form for jar; `بَرْطَمَان` is the spoken form |

All 4 stay owner rows ("accept the fix"). Owner decisions read first (`review/owner-*.md`): pakken eline almak (A8), herstellen
repair (core A4), regelen arrange (C32), rapport school report (a1a2 B2), pot jar (a1a2 D11); none is overruled. No new
vowel-only twin warnings (`npm run validate`: the 4 old `ar` warnings); none of the new texts occurs in another `ar` row.

## Owner rows (6, `review/ar-a2-4-owner.csv`, each with a recommendation)
- **Applied fixes, confirm (4):** likken, pakken, lukken, pot. Recommend accept. pakken offers `تَنَاوَلَ` (took, reached for)
  as the alternative because of oppakken (below).
- **Blind Dutch mismatch, keep (1):** herstellen `أَصْلَحَ` (owner core A4 set "to repair"; the pivot read "repair").
- **Writer and second editor WEAK, no agreed fix, keep (1):** teruggaan `رَجَعَ` vs terugkomen `عَادَ`. Both blind readers split the
  pair the same way (pivot "go back"/"return"; blind Dutch `يَرْجِعُ`/`يَعُودُ`); the second editor's `رَجَعَ إِلَى هُنَاك` is heavy.

## Writer marks settled
Kept as `OK` (second editor FIT; the blind alternative is either the same word, a synonym or the text of another row): houden,
laten, delen, regelen, terugkomen, geluid, spul, koelen, testen, ernstig, levend, taak, rapport, meester. Applied: pakken, lukken,
pot. To the owner: teruggaan. Second-editor FIT notes kept as `OK`: delen (`تَقَاسَمَ` as an alternative), zorgen, herstellen,
regelen (`سَوَّى` as an alternative), terugkomen, teruggeven, geluid, voorwerp, stroom, koelen, ernstig, slaap, meester, geldig,
aanvragen.

## Collisions for later batches (named by the editors)
- **oppakken** (A2, to pick up) vs pakken `اِلْتَقَطَ`: oppakken needs another text (e.g. `رَفَعَ مِنَ الْأَرْض`), or the owner
  moves pakken to `تَنَاوَلَ`.
- **verdelen** (A2, to divide) vs delen `اِقْتَسَمَ`: both blind readers read delen as divide; verdelen should take `قَسَّمَ`,
  not the delen text.
- **ding** (if added) vs voorwerp `شَيْء` (second editor's note): ding needs another text.
- **afkoelen** (B1, to cool down) vs koelen `خَفَّضَ حَرَارَتَهُ` (pivot read "cool down"); `بَرَّدَ` stays blocked by kou `بَرْد`.
- **terugbrengen** (B1, to take back to a shop) vs teruggeven `أَعَادَ`: use another text (e.g. `أَرْجَعَ`).
- **beroemd** (A2, famous): `مَشْهُور` is still free (batch 3 note); `مِقْوَد` (stuur's blind alternative) is free too.

## Spot check (ADR-019) and native read
- **Draw:** `npm run spot-check -- draw --lang ar --seed 20261214 --result review/ar-a2-4-result.csv`: pool 159 (`OK` rows),
  0 released, the tally does not force 50.
- **Sheet** `review/ar-a2-4-spot-check.csv`: 20 initial and 30 extension rows with en, our Arabic, the pivot reading and the
  blind Dutch Arabic; DeepL not read. Initial 20: bocht, houten, hoek, zorgen, gewicht, motor, licht, vaccin, omdraaien,
  proberen, pagina, knop, verliezen, rennen, volgen, brandweer, toren, teruggeven, dichtbij, blessure.
- **Released ids:** none.
- **Rule:** 0 errors pass; 1 error adds the 30; 2 or more in the 20 keep `ar` out.

## Not done here
No import (`import-roundtrip`/`import-review` are the PM's and the owner's, ADR-012); `reviewed` and `review_source` untouched;
`manifest.json`, `release/**` and `src` untouched.

## How long the owner needs
6 owner rows, each a yes/no from English (about 5 minutes), plus the 20-word native read (about 20 minutes, 30 more only
after one error).
