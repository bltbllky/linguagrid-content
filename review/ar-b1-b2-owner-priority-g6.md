# ar B2: owner priority guide, group G6 (2 owner rows, batches 14 to 17)

A reading guide for `review/ar-b2-7-owner.csv` (batch 14, 1 row), `review/ar-b2-8-owner.csv` (batch 15, 1 row), `review/ar-b2-9-owner.csv` (batch 16, header only, 0 rows) and `review/ar-b2-10-owner.csv` (batch 17, header only, 0 rows). It changes no text, fills no `decision` column and sets no `reviewed` flag. Nothing is imported. It follows the form of `review/ar-b1-b2-owner-priority-g5.md`.
The sheet names `ar-b2-7` to `ar-b2-10` are the stems of run plan batches 14 to 17 (the B2 batches counted within the level). "2E" = second editor (fit check); "blind NL" = blind Dutch-to-Arabic writer; "pivot" = blind Arabic-to-English reader. DeepL was not read in any of the four batches (`DEEPL_API_KEY` unset), so every finding row comes to you. You read English only (ADR-032); the Arabic in the tables is for the record, the English next to it is what you judge. The six global rules (R1 to R6) were answered with G1 and are not asked again; no G6 row needs a new rule.

## The one applied fix
One of the two rows is a fix already applied to `ar.json` text: huisman (batch 14). For it you are asked only to accept the fix or to restore the previous text ("head of the household", Arabic رَبُّ مَنْزِل). No Arabic reader has checked it: the second editor and the blind Dutch writer are agents, and no human who reads Arabic has seen it (UNVERIFIED until a native spot-check read). The other row, zalig, changes nothing in `ar.json`.

## What to answer (about 1 minute, then the native reads)
Reply in one message, for example: "Tier 1: yes. Tier 2: all accept." I fill the CSV `decision` columns and the import files from that.

Decision tokens, as the sheets' `recommended` column spells them (no script checks the `decision` text; your own wording also works):
- `keep` = keep the current text (no change); `accept the fix` = the fix already applied stays.
- Word rows: `yes` = take the proposal as the row's "proposal" says; `no` = the opposite (for a fix: restore the previous text; for a keep: take the other text named); or name another text.

| Tier | Rows | What it holds | Honest time |
|---|---|---|---|
| 1 must read | 1 | huisman: the only row marked `TIER 1 (read)`; an applied fix after a WRONG verdict, the first WRONG of B2 | about 1 min |
| 2 accept unless you object | 1 | zalig: a keep row, en "blissful" against tr "enfes" | under 1 min |
| 3 style, skip for now | 0 | none: no owner row in G6 is style-only | 0 |

Honest total: about 1 minute (the plain count is 2 x 0.74 = 1.5 minutes). The pace is the A2 pace, not measured on B2: UNVERIFIED. Batches 16 and 17 have no owner rows, so nothing is asked from them. The spot-check native reads are separate: `review/ar-b2-7-spot-check.csv`, `review/ar-b2-8-spot-check.csv`, `review/ar-b2-9-spot-check.csv` and `review/ar-b2-10-spot-check.csv`, each 50 rows (20 words plus 30 extension words, as G1). Reading time is UNVERIFIED for B2 (A2 figure: 10-15 minutes per sample for someone who reads Arabic; none is named). One error in a 20 adds the 30; two errors fail that batch (ADR-019).

## Ranking logic
1. Tier 1 holds a row marked `TIER 1 (read)` in its sheet `question` column. Only huisman has that mark. The zalig row is marked `TIER 2 (accept unless you object)`; I kept the label.
2. Order inside a tier: sheet order (batch 14, 15).
3. In Tier 2 "yes" means the proposal stands: the keep stays.

## Tier 1: must read (1 row)
Read this one before answering. "Yes" means the applied fix stays.

| # | sheet | id | Dutch | current Arabic | proposal | evidence | yes means |
|---|---|---|---|---|---|---|---|
| 1.1 | batch 14 | noun-huisman | huisman (en "house husband") | رَجُلٌ مُتَفَرِّغٌ لِشُؤُونِ الْبَيْت ("man devoted to the household") | accept the fix (was "head of the household", Arabic رَبُّ مَنْزِل) | the 2E marked the old text WRONG (it reads as the master or head of the house, not a stay-at-home husband) and suggested the current text; the blind NL wrote رَجُلٌ يَقُومُ بِأَعْمَالِ الْبَيْت ("man who does the housework"), the same point with other words; the pivot read the old text as "househusband (man of the house)"; housewife (huisvrouw) keeps its text | fix stays; no: restore "head of the household" |

## Tier 2: accept unless you object (1 row)
Say "Tier 2: accept" or name the number you object to. "Yes" always means the proposal stands.

| # | sheet | id | Dutch | current Arabic | proposal | evidence | yes means |
|---|---|---|---|---|---|---|---|
| 2.1 | batch 15 | adj-zalig | zalig (en "blissful") | هَانِئ ("blissful, content") | keep | English says blissful, Turkish says enfes (exquisite, delicious); the 2E (WEAK: رَائِعٌ جِدًّا or مُبْهِج) and the writer call the text weak because "lovely, delicious" is missing; the blind NL wrote هَنِيء, a near form of ours; the pivot read "blissful", which is the English; the sheet's alternative is "delightful" | keep "blissful"; no: the text changes to "delightful" |

## Tier 3: style, skip for now
None. The other WEAK rows of batches 14 to 17 (2E marks: 14 in batch 14, 8 in batch 15, 12 in batch 16, 25 in batch 17) are not owner rows; they stay optional suggestions in the findings sheets.

## Counts
| Tier | batch 14 | batch 15 | batch 16 | batch 17 | total |
|---|---|---|---|---|---|
| 1 | 1 | 0 | 0 | 0 | 1 |
| 2 | 0 | 1 | 0 | 0 | 1 |
| 3 | 0 | 0 | 0 | 0 | 0 |
| all | 1 | 1 | 0 | 0 | 2 |

## B2 complete: what is still open
B2 is fully written: 1572 of 1572 translated, 0 reviewed (`npm run validate`: `ar B2: 1572 translated, 0 reviewed`; `ar B1: 1164 translated, 0 reviewed`). Nothing is imported and `ar` stays excluded. Groups G4, G5 and G6 are not yet answered. The B2 words below have a text that depends on an owner row that is still open (list: `review/ar-b2-10.findings.md`). Each row carries the recommendation stated in its owner sheet; I decide nothing for you.

Owner rows with a text question (16):

| word | current Arabic | owner row asks | recommendation |
|---|---|---|---|
| draagkracht | قُدْرَةٌ عَلَى الدَّفْع | text | keep |
| consultatie | اِسْتِشَارَة | applied fix | accept the fix |
| verzwaren | شَدَّدَ | applied fix | accept the fix |
| oogmerk | قَصْد | applied fix | accept the fix |
| afschrijven | شَطَبَ مِنَ الْحِسَابَات | text | keep |
| vrijwaren | أَعْفَى مِنَ الْمَسْؤُولِيَّة | text | keep |
| staatsbezoek | زِيَارَةُ دَوْلَة | applied fix | accept the fix |
| oneigenlijk | خَارِجٌ عَنِ الْغَرَض | text | keep |
| bezwijken | مَاتَ مُتَأَثِّرًا بِالْمَرَض | text | keep |
| toxisch | مُسَمِّم | text | keep |
| afmelden | سَجَّلَ الْخُرُوج | text | keep |
| knus | دَافِئٌ وَمُرِيح | applied fix | accept the fix |
| poppodium | قَاعَةُ مُوسِيقَى | text (tier 1; change suggested to قَاعَةُ حَفَلَاتِ الْبُوب, not applied) | see the G5 guide, row 1.1 |
| knooppunt | عُقْدَةُ مُوَاصَلَات | text | keep |
| huisman | رَجُلٌ مُتَفَرِّغٌ لِشُؤُونِ الْبَيْت | applied fix (this guide, 1.1) | accept the fix |
| zalig | هَانِئ | text (this guide, 2.1) | keep |

Owner rows on the article only, text not in question (5): portfolio (het), incasso (het), cholesterol (de), reuma (de), wederhoor (de).

Two texts were chosen around a row that is still open:

| word | current Arabic | depends on | if the owner moves that row |
|---|---|---|---|
| zwichten | اِسْتَسْلَمَ | bezwijken (G5, `ar-b2-4-owner.csv`): the text is free only while bezwijken keeps its dying sense | if bezwijken changes to "to give in, surrender", zwichten needs a new text |
| gewaagd | مُجَازِف | stoer (B1 tier 1 row, `ar-b1-5-owner.csv`; suggestion قَوِيُّ الْمَظْهَر): gewaagd was chosen because stoer holds جَرِيء | if stoer moves, جَرِيء is free and fits gewaagd better |

The open sense questions (aarde, attractie, broodje) change no B2 text.

Sources: `review/ar-b2-7-owner.csv`, `review/ar-b2-8-owner.csv`, `review/ar-b2-9-owner.csv`, `review/ar-b2-10-owner.csv`, `review/ar-b2-7.findings.md`, `review/ar-b2-8.findings.md`, `review/ar-b2-9.findings.md`, `review/ar-b2-10.findings.md`, `review/ar-b1-b2-rules.md`, `review/ar-b1-b2-owner-priority-g5.md` (format).
