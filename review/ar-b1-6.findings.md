# ar B1 batch 6 (run plan batch 6, 2026-12-19): writer step

**Words:** 169 B1 words, positions 827 to 995 in file order of `data/words-own.json` (`data/words.json` is empty):
`noun-mentaliteit` .. `noun-speeltuin`. Slice row `6,B1,169,noun-mentaliteit,noun-speeltuin` of `review/ar-b1-b2-batches.csv`; the
four sheets were written empty by `npm run ar-slice -- --level b1 --batch 6` and filled in this step in the same row order. 0 of
the 169 were already in `ar.json`; all 169 are `cefr` B1.
**Mix:** 94 nouns, 36 verbs, 39 adjectives. **Categories:** 53 `b1-opinion-communication`, 43 `b1-culture-sport`, 42
`b1-feelings-character`, 31 `b1-time-planning`. No category title written (all 21 B1 titles exist).
**State:** 169 rows appended after `adj-verward`, all `reviewed: false`, no `review_source`; no earlier row changed. No fit check,
blind pass, compare step or DeepL yet.

## Writing rule
Rules 1 to 12 of `review/ar-a2-summary.md`, the A2 writing rule of `review/ar-a2-1.findings.md`, and rules 13 to 18 as settled by
the owner on 2026-12-19 (`review/ar-b1-b2-rules.md`). None of the owner's settled word answers (doelstelling, zorgvuldig,
motivatie, vergaderen, werkvloer, stadsdeel, moordenaar, bevallen, plicht, ademen) is in this slice, nor nauwkeurig, nor any of the
open sense questions (aarde, attractie, broodje); no text here touches them. No text uses `دَيْن`, `أَمْن`, `أَنْشَأَ`, `عِبَارَة`,
plain `أَلْغَى`, plain `تَبَادَلَ`, `عَلِقَ` or `صِدْق`.

Notes from earlier batches applied here: uitdrukking `تَعْبِير` (not `عِبَارَة`, batch 4); afzeggen `أَلْغَى مَوْعِد` (not plain
`أَلْغَى`, batch 5); uitwisselen `تَبَادَلَ الْآرَاء` (batch 5); eerlijkheid `أَمَانَة` (not `صِدْق`, batch 5); dringend `عَاجِل` (not
`طَارِئ`, batch 2); wachttijd `مُدَّةُ الِانْتِظَار` (against wachtlijst and wachtrij, batch 2); rooster against tabel `جَدْوَل`
(batch 3); dapper `شُجَاع`, medelijden `شَفَقَة`, kroeg `حَانَة` (checked free in batch 5).

## New rules
None. Choices that lean on an existing precedent:
- **Verb with a governed preposition that also keeps it apart (rules 8 and 14):** overdrijven `بَالَغَ فِي` (volwassene `بَالِغ`),
  betwijfelen `شَكَّ فِي` (twijfelen `شَكَّ`).
- **Definite object instead of a pause-form tanwin object (rule 5 not triggered):** doorbrengen `أَمْضَى الْوَقْت`, beklimmen
  `تَسَلَّقَ الْجَبَل`, zwijgen `اِلْتَزَمَ الصَّمْت`, as `طَرَقَ الْبَاب`. Only two rows keep a pause-form indefinite object: afzeggen
  `أَلْغَى مَوْعِد` (named in the batch 5 note) and beoefenen `مَارَسَ هِوَايَة`.
- **"The art of" for an art form whose plain word is taken:** poëzie `فَنُّ الشِّعْر` (haar `شَعْر`), toneel `فَنُّ الْمَسْرَح`
  (theater `مَسْرَح`). `فَنُّ التَّصْوِير` stays free for fotografie (B1, later).
- **Plural for a word whose usual Arabic is plural:** dagboek `يَوْمِيَّات` (as onrust, nepnieuws).
- **Definite second term in a set phrase (rule 3):** vrijdagavond `مَسَاءُ الْجُمُعَة`, zondagavond `مَسَاءُ الْأَحَد`, middernacht
  `مُنْتَصَفُ اللَّيْل`, jaartal `رَقْمُ السَّنَة`, taalgebruik `اِسْتِعْمَالُ اللُّغَة`, rock `مُوسِيقَى الرُّوك`, trofee `كَأْسُ الْبُطُولَة`,
  entree `رَسْمُ الدُّخُول`, zondagmiddag `بَعْدَ ظُهْرِ الْأَحَد` (built on middag `بَعْدَ الظُّهْر`).
- **Adjective written as an adjective phrase, not a verb phrase (batch 4 and 5 fit lesson):** ontevreden `غَيْرُ رَاضٍ`, eenmalig
  `غَيْرُ مُتَكَرِّر`, asociaal `غَيْرُ مُرَاعٍ لِلْآخَرِين`, hopeloos `مَيْئُوسٌ مِنْهُ`, relevant `ذُو صِلَة`, wreed `قَاسِي الْقَلْب`.
  Two adjectives remain prepositional phrases (tijdig, doordeweeks; WEAK below).

## Rows on rules 13 to 18 and rule 10
- Rule 13 (definite start), rule 16 (final adverb), rule 17 (titles), rule 18 (sense follows tr): none applied. asociaal and nuchter
  are en/tr conflicts that rule 18 cannot settle (en and tr name different senses, neither is wider); WEAK, below.
- Rule 14 (the verb takes the complement), 3 rows: zwijgen `اِلْتَزَمَ الصَّمْت` (stilte `صَمْت`), overdrijven `بَالَغَ فِي`
  (volwassene `بَالِغ`), beoefenen `مَارَسَ هِوَايَة` (maart `مَارِس`).
- Rule 15 (an older neighbour holds the plain gloss), 16 rows: sympathiek `لَطِيفُ الْمَعْشَر` (leuk `لَطِيف`), irriteren `أَغَاظَ`
  (storen `أَزْعَجَ`), gespannen `مَشْدُودُ الْأَعْصَاب` (nerveus `مُتَوَتِّر`), mededeling `إِشْعَار` (aankondiging, reclame), oordeel
  `حُكْمٌ شَخْصِيّ` (vonnis `حُكْمٌ قَضَائِيّ`), opinie `وِجْهَةُ نَظَر` (mening `رَأْي`), betwijfelen `شَكَّ فِي` (twijfelen `شَكَّ`),
  discussiëren `تَنَاقَشَ` (bespreken `نَاقَشَ`), omschrijving `وَصْفٌ مَكْتُوب` (beschrijven `وَصَفَ`), redeneren `فَكَّرَ بِمَنْطِق`
  (denken `فَكَّرَ`), kletsen `ثَرْثَرَ` (chatten `دَرْدَشَ`), tijdstip `وَقْتٌ مُحَدَّد` (tijd `وَقْت`), schema `جَدْوَلٌ زَمَنِيّ` and
  rooster `جَدْوَلُ الْمَوَاعِيد` (tabel `جَدْوَل`), toneel (theater), beklimmen `تَسَلَّقَ الْجَبَل` (klimmen `تَسَلَّقَ`).
- Rule 10 only (a plain gloss that would be an exact or vowel-only twin of an unrelated row), 7 rows: wreed (meten `قَاسَ`),
  toespraak `خُطْبَة` (brief `خِطَاب`), eerlijkheid (geloven `صَدَّقَ`), poëzie (haar `شَعْر`), poster `مُلْصَقٌ جِدَارِيّ` (etiket
  `مُلْصَق`), haast `اِسْتِعْجَال` (wiel `عَجَلَة`), filmen `صَوَّرَ بِالْفِيدْيُو` (fotograferen `صَوَّرَ`, inside the batch).

## Writer marks (`review/ar-b1-6-writer-fit.csv`: 153 FIT, 16 WEAK)
Same columns as the fit sheet (`id,dutch,pos,category,ar,fit,note`); a reason on each WEAK row and a note on 101 FIT rows (rule
rows, texts kept apart from an older row, second senses, later-word notes). The fit check gets `review/ar-b1-6-fit-in.csv` with
`fit` and `note` blank and must not see the writer sheet.
WEAK patterns:
- **Word chosen only to stay apart from an older row, with a second reading (6):** eerlijkheid `أَمَانَة` (also "trust, deposit"),
  toespraak `خُطْبَة` (also "sermon"), gespannen, omschrijving (narrower than tr tanım), rooster (close to schema; leaves out the work
  rota), beoefenen (narrower: "a hobby").
- **Sense between en and tr (2):** asociaal (en antisocial, tr görgüsüz), nuchter (en down-to-earth, tr ayık "sober").
- **Second reading of the head word (3):** onhandig `أَخْرَق` (also "foolish"), onderscheid `تَمْيِيز` (also "discrimination"),
  namiddag `وَقْتُ الْعَصْر` (may read as the asr prayer time).
- **Prepositional phrase for an adjective (2):** tijdig `فِي الْوَقْتِ الْمُنَاسِب`, doordeweeks `فِي أَيَّامِ الْعَمَل`.
- **No short MSA term (3):** gezelligheid `أُلْفَة`, afraden `ثَنَى عَنْ` (less common verb), breien `حَاكَ بِالصِّنَّارَة`.
WEAK rate 9.5 per 100, below batches 2 to 5 (14.2, 10.7, 10.1, 14.2): opinion, time and culture words mostly have a plain MSA
term; the WEAK rows sit where an A1/A2 row already holds the plain word.

## Rows the writer is least sure of (UNVERIFIED: no Arabic reader checked any row)
asociaal, nuchter, eerlijkheid, toespraak, afraden, gezelligheid, onderscheid, namiddag, tijdig, rooster; among the FIT rows:
sympathiek `لَطِيفُ الْمَعْشَر` (register), irriteren `أَغَاظَ` (stronger "vex"), mededeling `إِشْعَار` (may read as an app
notification), ironisch `سَاخِر` (closer to "sarcastic"), juichen `هَتَفَ` (also "chant"), bijwonen `حَضَرَ` (also "came, was
present"), zeilen `أَبْحَرَ بِالشِّرَاع`, sporter `لَاعِبٌ رِيَاضِيّ` (plain `رِيَاضِيّ` avoided: also "mathematical"), and the
spellings `كُومِيدْيَا`, `كَرْنَفَال`, `مَارَاثُون`, `رُوتِين`.

## Sensitive words (fit check item 6)
kroeg `حَانَة` (a drinking place) and gokken `قَامَرَ` (gambling) are neutral glosses of neutral Dutch words; schelden `شَتَمَ`
("to swear at") names the act without a swear word. None is offensive.

## Notes for later batches
- Taken here, so the later word needs another text: optimist (noun) not plain `مُتَفَائِل`; aantrekkelijk (if it comes) not
  `جَذَّاب`; schaamteloos (B2) against schaamte `خَجَل` and verlegen `خَجُول`; realistisch (B1) may take `وَاقِعِيّ` (left free);
  fotografie (B1) may take `فَنُّ التَّصْوِير` (free); kansspel (B2) may take `قِمَار` (free; gokken `قَامَرَ`); nalatigheid (B2) may
  take `إِهْمَال` (slordig `مُهْمِل`, another skeleton); speelfilm (B1) against film `فِيلْم`.
- Checked and blocked here, for every later word: `خِطَاب` (brief), `قَاسٍ` (twin of meten), `بَالَغَ` (twin of volwassene), `مَارَسَ`
  (twin of maart), `صَمَتَ` (twin of stilte), `شِعْر` (twin of haar), `عَجَلَة` (wiel), `مُلْصَق` (etiket), `عَصْر` (first reads
  "late afternoon"; tijdperk took `حِقْبَة`).

## Files for the next steps (all in `review/`)
- `ar-b1-6-fit-in.csv` (`id,dutch,pos,category,ar,fit,note`, answer columns blank): the second editor's fit check.
- `ar-b1-6-blind-pivot-in.csv` (`id,dutch,pos,ar,en_back`) and `ar-b1-6-blind-nl-in.csv` (`id,dutch,pos,ar_blind_nl,article_guess`):
  the blind sheets, 169 rows each, answer columns blank. Agent wording: as recorded in `review/ar-b1-2.findings.md`.

## Checks (writer step)
`npm run typecheck` clean; `npm test`: 564 tests, 563 pass, 0 fail, 1 skipped; `npm run validate`: content and audio valid,
`ar B1: 995 translated, 0 reviewed (0 by round trip) / 1164 words`, `ar B2: 0 translated`, 5 `ar` vowel-only warnings (the same 5 as
on `main`, none new). A pre-write script outside the repository compared every new text with all `ar` words and titles and with the
other new texts: 0 exact and 0 vowel-only twins. The first draft had four (toespraak `خِطَاب` = brief; wreed `قَاسٍ` ~ meten `قَاسَ`;
overdrijven `بَالَغَ` ~ volwassene `بَالِغ`; beoefenen `مَارَسَ` ~ maart `مَارِس`), all rewritten as above. Every new text is NFC, fully
vowelled (one script check per letter; the only unmarked letters besides long vowels, `ة`, `آ` and the pausal last letter are a
sun-letter lam after the article), without tatweel or bidirectional controls. DeepL: not read (`DEEPL_API_KEY` not set; advisory
only).

## Not done here
No import, no `reviewed` or `review_source` change, no earlier `ar` row changed; `manifest.json`, `release/**`, `scripts/**`,
`data/words*.json` and the other translation files untouched; `ar` stays excluded.

## Agent instructions used and validation of the three outputs (PM)
Same wording and layout as batch 2 (recorded under "Agent instructions used" in `review/ar-b1-2.findings.md`); scratch folders `/tmp/ar-b1-6/{fit,blind-pivot,blind-nl}/` outside the repository, one input sheet each. `validate-blind-pass`: blind pivot valid (169 rows); blind Dutch valid (169 rows); fit check valid (169 rows) on a copy with the `note` column emptied (`--answers fit`). Fit check: 158 FIT, 11 WEAK (nuchter, slordig, irriteren, kalmeren, afraden, uitwisselen, omschrijving, beoefenen, beklimmen, schema, gokken), 0 WRONG; only the 11 WEAK rows have a note. Outputs copied unchanged into `review/` before any comparison.

# Compare step (batch 6, 2026-12-19)

**Inputs** (committed in 1ddd204 before any comparison; validated by the PM step, see above): `review/ar-b1-6-blind-pivot-out.csv`
(sonnet), `review/ar-b1-6-blind-nl-out.csv` (sonnet, with `article_guess`; empty for verbs and adjectives), `review/ar-b1-6-fit-out.csv`
(second editor, strongest model, writer marks blanked: 158 FIT, 11 WEAK, 0 WRONG), writer marks `review/ar-b1-6-writer-fit.csv` (153 FIT,
16 WEAK). Compare editor: a new agent that wrote neither the batch nor the fit check.
**Outputs:** result sheet `review/ar-b1-6-result.csv`, `review/ar-b1-6.findings.csv` (one row per word, `verdict` OK / WEAK /
WRONG / UNSURE; `severity` `unsure` for UNSURE, `style` for WEAK, blank for OK), owner sheet `review/ar-b1-6-owner.csv`, spot check
`review/ar-b1-6-spot-check.csv`.
**DeepL: not run** (`DEEPL_API_KEY` not set); `deepl` / `deepl_same` are blank, so every finding row goes to the owner.

## Counts
- **Pivot pass** (our Arabic back to English, against en and tr): 163 match, 6 close, 0 mismatch. Close: asociaal ("inconsiderate of
  others", between en antisocial and tr görgüsüz), nuchter ("sober-minded"), rooster ("schedule of appointments"), beoefenen ("to
  practice a hobby"), omschrijving ("written description"), zeuren ("to grumble"). A reading that equals tr counts as match (braaf
  "obedient" = uslu, brutaal "insolent" = küstah, discussiëren "to discuss" = tartışmak, kletsen "to chatter", toneel "theater",
  opinie "point of view" = görüş). afraden: the pivot read the old text ("to dissuade" = tr caydırmak).
- **Blind Dutch pass** (the blind writer's Arabic against ours): 108 match, 59 close, 2 mismatch. Match includes case endings and
  hamza or wasla variants (hopeloos, wachttijd) and a missing governed preposition (toegeven, aanraden, uitdrukken, overdrijven,
  instemmen, betwijfelen; the bare forms of overdrijven and betwijfelen are a vowel-only twin of volwassene and the text of twijfelen).
  Close: 26 rows where the blind text is taken by another row (exact text of meten, leuk, bezorgd, storen, nerveus, brief, reclame,
  mening, ruilen, bespreken, afspraak, wiel, jaar, middag, annuleren, tabel x2, fotograferen, theater, klimmen, glas, etiket;
  vowel-only twins of geloven, beschrijven, haar, maart), the rest bare heads of our qualified text or synonyms; afraden is close
  against the old text (the blind text is the applied text). Mismatch: doordeweeks (the blind writer wrote "weekly", the text of
  wekelijks) and entree (the blind writer took the other sense, "entrance", the text of ingang).
- **Article check** (94 nouns): 0 disagreements.
- **Close/close rows** (6): nuchter to the owner; asociaal, rooster, zeuren kept (OK); beoefenen, omschrijving kept (WEAK, a settled
  rule blocks the readers' text).
- **Verdicts (findings sheet):** 156 OK, 8 WEAK (slordig, irriteren, kalmeren, uitwisselen, omschrijving, beoefenen, beklimmen,
  gokken), 0 WRONG, 5 UNSURE (nuchter, afraden, schema, doordeweeks, entree). Result sheet: 164 `OK`, 5 `owner`.
- **Three readers (ADR-019):** `npm run three-readers -- --lang ar --result review/ar-b1-6-result.csv --findings
  review/ar-b1-6.findings.csv --deepl <header-only file id,lang,dutch,mt> --dry-run`: 0 with a reading, 0 eligible, **0 released**,
  5 held (class: nuchter, afraden, schema, doordeweeks, entree). Released ids: none.

## Fixes applied to `data/translations/ar.json` (1 row, `reviewed` left `false`)
| id | was | now | the two readers |
|---|---|---|---|
| verb-afraden | ثَنَى عَنْ | نَصَحَ بِعَدَم | second editor (WEAK: ours is "to dissuade", afraden is "to advise against", the mirror of aanraden نَصَحَ بِ; suggests نَصَحَ بِعَدَم) and the blind Dutch writer (wrote نَصَحَ بِعَدَمِ, the same text before the pause form); the writer marked ours WEAK too (rare verb, ثَنَى alone reads "to fold") |

The text: no other ar row or title shares its letters (exact or vowel-only), NFC, fully vowelled, pause form on the last word (rule 2),
masculine past verb (rule 8), part of speech and category unchanged; en "to advise against". tr caydırmak ("to dissuade") names
another aspect of the act, not a wider or narrower sense, so rule 18 does not hold the old text (the writer listed no rule 18 row).
`npm run validate` after the change: same 5 vowel-only warnings. It stays an owner row ("accept the fix"): the pivot read the old text,
as neerslag and aanmaken in batch 4.

Considered and **not applied** although two readers agree:
- irriteren `أَزْعَجَ` (second editor, blind Dutch): exact text of storen (A2), rules 10 and 15.
- uitwisselen `تَبَادَلَ` (second editor, blind Dutch): exact text of ruilen (A2), rules 10 and 15 (batch 5 note).
- beklimmen `تَسَلَّقَ` (second editor, blind Dutch): exact text of klimmen (A2), rule 15.
- beoefenen `مَارَسَ` (second editor, blind Dutch; writer WEAK too): vowel-only twin of maart `مَارِس`, rule 14.
- omschrijving `وَصْف` (second editor, blind Dutch; writer WEAK too): vowel-only twin of beschrijven `وَصَفَ`, rules 10 and 15.
  Optional text from the compare editor only: `تَعْرِيف` ("definition", = tr tanım, free).
- kalmeren `هَدَّأَ` (second editor, blind Dutch; free): en "to calm down" and tr sakinleşmek are both intransitive, as ours `هَدَأَ`
  (rule 11); the transitive form would leave the en/tr sense. Optional suggestion.
- nuchter `وَاقِعِيّ` (second editor, blind Dutch; writer WEAK too; free today): it is the plain text of realistisch (B1, later in the
  list, left free for it by the writer), and en down-to-earth and tr ayık name different senses; a decision, so an owner row.
- schema `مُخَطَّط` (second editor, blind Dutch; free): closeness to rooster is a decision (PM), and `مُخَطَّط` reads "plan, diagram",
  away from en schedule and tr program; owner row, recommended keep.

## How the readers were weighed
- Writer vs second editor: both FIT 146, both WEAK 4, writer only 12, second editor only 7.
- Both WEAK (4): nuchter to the owner; afraden fixed (owner row, accept the fix); beoefenen, omschrijving kept as WEAK (a settled rule
  blocks the readers' text).
- Second editor only (7): schema to the owner; slordig, irriteren, kalmeren, uitwisselen, beklimmen, gokken kept as WEAK (one reader,
  a settled rule, or the en/tr sense). gokken: the second sense "to guess" is `خَمَّنَ`, the text of raden; en, tr and the category name
  the gambling sense.
- Writer only (12): all OK (onhandig, asociaal, gespannen, gezelligheid, eerlijkheid, toespraak, onderscheid, tijdig, namiddag, rooster,
  breien) except doordeweeks (owner row for the blind Dutch mismatch, recommended keep); the second editor and the pivot read them as
  meant.
- Sensitive words: kroeg `حَانَة` (tr birahane), gokken `قَامَرَ`, schelden `شَتَمَ` are neutral glosses of neutral words. None is
  offensive; no owner row.

## Owner rows (`review/ar-b1-6-owner.csv`, 5 lines; tier in the question)
- **Tier 1, must read (1):** nuchter (recommended keep "level-headed"; or "realistic", then realistisch needs another text).
- **Tier 2, accept unless he objects (4):** afraden (accept the applied fix "to advise against"), schema (keep "time schedule"),
  doordeweeks (keep "on workdays"), entree (keep "entrance fee").
- **Tier 3, skip:** not listed: the 8 WEAK rows (optional suggestions in the findings sheet) and the rule rows listed under "Rows on
  rules 13 to 18 and rule 10"; settled rules answer them.
- No priority guide here: it is written once per owner-sheet group (G3 = batches 6 and 7) by the business analyst.

## Spot check (ADR-019) and native read
- **Draw:** `npm run spot-check -- draw --lang ar --seed 20261219 --result review/ar-b1-6-result.csv`: pool 164 (`OK` rows),
  0 released, the tally does not force 50.
- **Sheet** `review/ar-b1-6-spot-check.csv`: 20 initial and 30 extension rows with en, our Arabic, the pivot reading and the blind
  Dutch Arabic; DeepL not read. Initial 20: egoïstisch, optimistisch, schaamte, uitdrukking, namiddag, sceptisch, wanhopig,
  gelijktijdig, toelichting, schuldgevoel, uitdrukken, ontevreden, toneel, kalenderjaar, loyaal, danser, tijdig, onderscheid,
  objectief, redeneren.
- **Rule:** 0 errors pass; 1 error adds the 30; 2 or more in the 20 fail. The read needs someone who reads Arabic; none is named.

## Notes for later batches
- realistisch (B1, later): `وَاقِعِيّ` stays free until the owner answers nuchter; if he takes it for nuchter, realistisch needs
  another text.
- Free and named here: `مُخَطَّط`, `خُطَّةٌ زَمَنِيَّة`, `فَوْضَوِيّ`, `غَيْرُ مُرَتَّب`, `تَعْرِيف`, `هَدَّأَ` (only as a change of kalmeren).
  Taken now: `نَصَحَ بِعَدَم` (afraden).

## Not done here
No import (`import-roundtrip` / `import-review`), no `reviewed` or `review_source` change; in `ar.json` only the afraden text changed;
`manifest.json`, `release/**`, `scripts/**` and the other translation files untouched; `ar` stays excluded.

## How long the owner needs
5 lines (1 to read, 4 to accept): about 3 minutes. The 20-word native read: about 20 minutes, 30 more only after one error; it
needs someone who reads Arabic.
