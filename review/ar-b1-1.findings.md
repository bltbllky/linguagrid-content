# ar B1 batch 1, pilot (T-616, 2026-12-15): writer step

**Words:** the first 150 B1 words in file order of `data/words-own.json` (`data/words.json` is empty): `noun-presentatie`
(B1 position 1) to `noun-brievenbus` (position 150); the 151st, `noun-wachtlijst`, is not in the batch. B1 total read from
the content (`cefr === 'B1'`): 1,164. Mix: 107 nouns, 30 verbs, 13 adjectives. Categories: 69 `b1-work-career`, 39
`b1-money-banking`, 42 `b1-housing-contracts`.
**Also written:** the 21 B1 category titles (`b1-work-career` to `b1-everyday-verbs`), all in this batch, as A2 batch 1 wrote
all 16 A2 titles.
**State:** all 150 rows `reviewed: false`, no `review_source`. No fit check, blind pass, compare step or DeepL yet.

## Writing rule
The 12 rules of `review/ar-a2-summary.md` and the A2 writing rule (`review/ar-a2-1.findings.md`), unchanged: MSA, fully
vowelled, NFC, no tatweel; pausal citation form; nouns indefinite without `ال`; the first word of a noun-adjective or idafa
phrase carries its case vowel (`مَقَرٌّ رَئِيسِيّ`, `سُوقُ الْعَمَل`); a final noun object in the pause form (`كَتَبَ تَقْرِير`,
`عَقَدَ اِجْتِمَاع`); verbs 3rd person masculine singular past with the governed preposition (`تَبَرَّعَ بِ`, `تَعَاوَنَ مَعَ`);
adjectives masculine singular; defective forms in tanwin (`صَافٍ`), maqsur without tanwin (`مَأْوَى`).

## New rules (what B1 adds; for the PM or the owner to confirm)
1. **A text may start with `الْ` when the fixed term has no indefinite form.** One row: minimumloon
   `الْحَدُّ الْأَدْنَى لِلْأُجُور`. No earlier `ar` row starts with `ال` (rule 3 allows a definite term only inside a set
   phrase). Writer mark WEAK so the fit check looks at it.
2. **Rule 10 applied to verbs: the verb takes the qualifier.** Where the plain verb would be a vowel-only twin of an older
   noun, the verb gets a short complement: inschatten `قَدَّرَ بِالتَّقْرِيب` (pan `قِدْر`), boren `ثَقَبَ بِالْمِثْقَاب`
   (gat `ثَقْب`), verven `طَلَى بِالدِّهَان` (vet `دُهْن`). For noun/verb pairs inside B1 the noun takes it: isolatie
   `عَزْلٌ حَرَارِيّ` (isoleren `عَزَلَ`), medewerking `تَعَاوُنٌ مُتَبَادَل` (samenwerken `تَعَاوَنَ`). No new vowel-only
   warning: `npm run validate` prints the same 5 as on `main`.
3. **A B1 word whose A1/A2 neighbour holds the plain gloss gets a qualifier** (rule 10 across levels): factuur
   `فَاتُورَةٌ رَسْمِيَّة` (rekening `فَاتُورَة`), wand `جِدَارٌ دَاخِلِيّ` (muur `جِدَار`), ophangen `عَلَّقَ عَلَى الْجِدَار`
   (hangen `عَلَّقَ`), netto `صَافٍ بَعْدَ الضَّرَائِب` (helder `صَافٍ`), comfort `وَسَائِلُ الرَّاحَة` (rust `رَاحَة`),
   expertise `خِبْرَةٌ مُتَخَصِّصَة` (ervaring `خِبْرَة`), doelstelling `غَايَة` (doel `هَدَف`), uitbetalen
   `صَرَفَ الْمُسْتَحَقَّات` (betalen `دَفَعَ`).
4. **A final adverb keeps its tanwin.** Rule 5 (pause form) covers a noun object only; an adverbial accusative keeps tanwin,
   as A2 wegleggen `وَضَعَ جَانِبًا`: inhuren `وَظَّفَ مُؤَقَّتًا`.
5. **B1 category titles differ from the A1 and A2 titles** even where en, tr and uk reuse one title (Describing, Everyday
   verbs, Feelings and character), because exact text is unique across `ar` words and titles: describing `الصِّفَات`
   (A1 `الْوَصْف`, A2 `التَّوْصِيف`), everyday verbs `أَفْعَالُ الْحَيَاةِ الْيَوْمِيَّة` (A1 `أَفْعَالٌ يَوْمِيَّة`, A2
   `أَفْعَالٌ شَائِعَة`), feelings and character `الْعَوَاطِفُ وَالطِّبَاع` (A2 `الْمَشَاعِرُ وَالشَّخْصِيَّة`).
6. **Sense follows tr where en is wider or narrower** (rule 11): schilder `رَسَّام` (tr ressam first; house painter
   `دَهَّان` is the other sense), werkvloer `بِيئَةُ الْعَمَل` (tr çalışma ortamı, en shop floor), contant `نَقْدِيّ`
   (adjective, not the adverb `نَقْدًا`).

## Writer marks (`review/ar-b1-1-writer-fit.csv`: 127 FIT, 23 WEAK)
Same columns as the fit sheet (`id,dutch,pos,category,ar,fit,note`), with the writer's own mark and a reason on each WEAK
row. The independent fit check gets `review/ar-b1-1-fit-in.csv` with `fit` and `note` blank; it must not see the writer
sheet. WEAK rows: doelstelling, presteren, schilder, efficiënt, meewerken, zorgvuldig, medewerking, inhuren, motivatie,
klus, werkvloer, afhandelen, technicus, minimumloon, bijstand, netto, uitbetalen, factuur, isoleren, ophangen, comfort,
opknappen, bezichtigen. Patterns: a qualifier added only to stay apart from an older row (9: doelstelling, meewerken,
medewerking, bijstand, netto, uitbetalen, factuur, ophangen, comfort), a one-word gloss with a second common sense or an
approximate sense (8: efficiënt, zorgvuldig, motivatie, afhandelen, technicus, isoleren, opknappen, bezichtigen), a phrase
for a word with no one-word equivalent (3: presteren, inhuren, klus), a sense chosen between en and tr (2: schilder,
werkvloer), the definite start (1: minimumloon).

## Files for the next steps (all in `review/`)
- `ar-b1-1-fit-in.csv` (`id,dutch,pos,category,ar,fit,note`, answer columns blank): the second editor's fit check.
- `ar-b1-1-blind-pivot-in.csv` (`id,dutch,pos,ar,en_back`) and `ar-b1-1-blind-nl-in.csv`
  (`id,dutch,pos,ar_blind_nl,article_guess`): the blind sheets, 150 rows each, answer columns blank. The PM runs
  `npm run validate-blind-pass -- --input <in> --output <out>` on each output.

## Checks (writer step)
`npm run typecheck` clean; `npm test`: 548 tests, 547 pass, 0 fail, 1 skipped; `npm run validate`: content and audio valid,
`ar B1: 150 translated, 0 reviewed (0 by round trip) / 1164 words`, `ar B2: 0 translated`, 5 `ar` vowel-only warnings (all
5 already on `main`, none new). DeepL: not read (`DEEPL_API_KEY` not set; advisory only).

# Compare step (T-616 pilot, 2026-12-15)

**Inputs** (committed in 688ada6 before any comparison; both blind outputs checked by the PM step with
`npm run validate-blind-pass -- --input <in> --output <out>` (default form, no `--append` needed): `✔ blind sheet is valid
(150 rows)` each): `review/ar-b1-1-blind-pivot-out.csv` (sonnet), `review/ar-b1-1-blind-nl-out.csv` (sonnet, with
`article_guess`), `review/ar-b1-1-fit-out.csv` (second editor, opus, writer marks blanked: 129 FIT, 21 WEAK, 0 WRONG).
**Outputs:** result sheet `review/ar-b1-1-result.csv` (A2 column set), `review/ar-b1-1.findings.csv` (one row per word with
a `verdict` column: OK / WEAK / WRONG / UNSURE; `severity` is `unsure` for UNSURE, `style` for WEAK, blank for OK), owner
sheet `review/ar-b1-1-owner.csv`, spot check `review/ar-b1-1-spot-check.csv`.
**No data change:** by the PM's order for this pilot no `ar.json` text was changed; every fix is a suggestion in the sheets.
**DeepL: not run** (`DEEPL_API_KEY` not set); `deepl` / `deepl_same` are blank, so every finding row goes to the owner.

## Counts
- **Pivot pass** (our Arabic back to English, against en and tr): 136 match, 14 close, 0 mismatch. Close: zorgvuldig
  ("precise"), medewerking ("mutual cooperation"), motivatie ("motive"), inschatten ("roughly"), werkvloer ("work
  environment"), afhandelen ("to complete"), deskundig ("expert"), vergoeden ("to compensate"), isoleren ("to isolate"),
  ophangen ("on the wall"), verbouwing ("restoration"), isolatie ("thermal"), comfort ("amenities"), opknappen ("to renew").
  A qualifier that is also in the tr prompt counts as match (inhuren geçici, valuta döviz, factuur resmî, ladder seyyar).
- **Blind Dutch pass** (the blind writer's Arabic against ours): 104 match, 46 close, 0 mismatch. Match includes case
  endings and tanwin (the blind writer wrote full case endings on every row), ال, number (instructie) and kluis
  (`خِزْنَة` / `خَزْنَة`, both dictionary forms). Close: 19 rows where ours carries a qualifier and the blind writer wrote the
  bare word (most of them the qualifiers of new rules 2 and 3), 27 synonyms or near words (doelstelling هَدَف, vergaderen
  اِجْتَمَعَ, werkvloer مَوْقِعُ الْعَمَل, magazijn مَخْزَن, kantine كَافِيتِيرِيَا, polis بُولِيصَة, verf دِهَان, ...).
- **Article check** (107 nouns): 0 disagreements between `article_guess` and the stored article.
- **Close/close rows** (6): medewerking, inschatten, ophangen, isolatie, comfort set `OK` (the qualifier is the one of new
  rule 2 or 3; both readers read the meaning); werkvloer goes to the owner.
- **Verdicts (findings sheet):** 136 OK, 8 WEAK, 0 WRONG, 6 UNSURE. Result sheet: 144 `OK`, 6 `owner`.
- **Three readers (ADR-019):** `npm run three-readers -- --lang ar --result review/ar-b1-1-result.csv --findings
  review/ar-b1-1.findings.csv --deepl <header-only file> --dry-run`: 0 with a reading, 1 eligible, **0 released**, 6 held
  (5 class, 1 no reading). Released ids: none.

## How the readers were weighed
- Writer vs second editor: both FIT 117, both WEAK 11, writer only 12, second editor only 10.
- Both editors WEAK (11): 5 to the owner (doelstelling, zorgvuldig, motivatie, werkvloer, schilder), 6 kept as WEAK
  (efficiënt, meewerken, medewerking, afhandelen, technicus, opknappen): both blind readers read ours as meant, and three of
  the second editor's fixes are not usable (afhandelen عَالَجَ is the exact text of behandelen, opknappen رَمَّمَ is verbouwen,
  meewerken شَارَكَ فِي has the same preposition problem against meedoen شَارَكَ).
- Second editor only (10): vergaderen to the owner (the blind Dutch writer chose the same fix); deskundig and bruto WEAK;
  7 OK, because the twin it names is not in the word list or uses another text (vakantie عُطْلَة, discussie نِقَاش; budget,
  toename, beloning (B2, not written), instrument and materiaal not in the list), or tr supports ours (toeslag ek ödenek,
  verhoging artış/zam).
- Writer only (12): all OK; the second editor and both blind readers read them as meant. 9 of them are rule rows (rules 1 to 4).

## Owner rows (`review/ar-b1-1-owner.csv`, 11 lines)
- **Suggested, not applied (5), each where two independent readers agree:** doelstelling `هَدَفٌ مُحَدَّد`, zorgvuldig `حَرِيص`,
  motivatie `دَافِعِيَّة`, vergaderen `اِجْتَمَعَ`, werkvloer `مَوْقِعُ الْعَمَل`. Recommendation: change.
- **Rule questions (6):** the six new rules above, each with the rows it covers and the recommended answer (yes). schilder is
  answered inside rule 6 (recommended: keep `رَسَّام`; `دَهَّان` if the trade sense is wanted).
- Not owner rows: the 8 WEAK rows (optional suggestions in the findings sheet).

## Notes for later batches
- beloning (B2) needs a qualifier against bonus `مُكَافَأَة`; nauwkeurig (B1, later) needs `دَقِيق` (see zorgvuldig).
- The second editor flags a kasra on a mid-phrase hamzat al-wasl (`عَقَدَ اِجْتِمَاع`, `بِطَاقَةُ اِئْتِمَان`); that is the file's
  convention since A1 (A2 batch 1 compare step), not a finding.

## Spot check (ADR-019) and native read
- **Draw:** `npm run spot-check -- draw --lang ar --seed 20261215 --result review/ar-b1-1-result.csv`: pool 144 (`OK`
  rows), 0 released, the tally does not force 50.
- **Sheet** `review/ar-b1-1-spot-check.csv`: 20 initial and 30 extension rows with en, our Arabic, the pivot reading and the
  blind Dutch Arabic; DeepL not read. Initial 20: bespreking, hamer, huisvesting, sollicitatie, staking, huurwoning,
  transactie, haalbaar, saldo, krediet, bewaker, schroeven, evalueren, vegen, verhoging, baksteen, werkloosheid, bonus,
  werkwijze, financiering.
- **Rule:** 0 errors pass; 1 error adds the 30; 2 or more in the 20 fail.

## Not done here
No import (`import-roundtrip` / `import-review`), no `reviewed` or `review_source` change, no `ar.json` change in this step;
`manifest.json`, `release/**` and `src` untouched; `ar` stays excluded.

## How long the owner needs
11 lines (5 yes/no from English, 6 rule questions): about 8 minutes at the A2 pace (81 rows in about one hour). The 20-word
native read: about 20 minutes, 30 more only after one error; it needs someone who reads Arabic.

## Owner answer 2026-12-19
Owner answer 2026-12-19 (relayed by the coordinator): "Kurallar 1-6: evet. Tier 1: hepsi evet. Tier 2: hepsi kabul." Rules 13 to 18 (pilot rules 1 to 6) are yes; rule 18 reads schilder = artist. Changed in `data/translations/ar.json`: doelstelling `هَدَفٌ مُحَدَّد`, zorgvuldig `حَرِيص`, werkvloer `مَوْقِعُ الْعَمَل` (follows en; removed from rule 18's rows), motivatie `دَافِعِيَّة`, vergaderen `اِجْتَمَعَ`. Nothing imported; `reviewed` stays false.
