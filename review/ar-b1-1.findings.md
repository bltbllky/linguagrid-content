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
