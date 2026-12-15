# ar B1 pilot: measured numbers (T-616)

This is a pilot. It does not decide `AR:`. Only measured numbers are written here; "not known" where a number is not
available. Estimates are marked "estimate" and shown as calculations.

## Batch
| measure | value |
|---|---|
| words | 150 (`noun-presentatie` .. `noun-brievenbus`, B1 positions 1-150 of 1,164) |
| mix | 107 nouns, 30 verbs, 13 adjectives |
| per 100 words | every count below is also given per 100 words (÷ 1.5); A2 batch 1 had 165 words (÷ 1.65) |

## Per step
| step | agent runs | model | wall clock | tokens | result |
|---|---|---|---|---|---|
| 1 writer | 1 | strongest (Opus) | 2026-12-15 12:32 to 12:40 CET (`date` at start and end), about 8 minutes (reading the card and the A2 files included) | not known (the writer agent sees no token count) | 150 word rows + 21 category titles written, all `reviewed: false`; writer marks 127 FIT / 23 WEAK (WEAK 15.3 per 100 words) |
| 2 fit check | 1 | strongest (Opus) | not known from the run; file times: input copied 12:54:03, output 12:55:48, summary 12:55:58 (start of the agent not recorded) | not known | 129 FIT / 21 WEAK / 0 WRONG (WEAK 14.0 per 100); WEAK by category: work-career 15 of 69, money 4 of 39, housing 2 of 42 |
| 3a blind pivot pass | 1 | sonnet | not known from the run; file times: input 12:54:03, output 12:54:32 | not known | 136 match / 14 close / 0 mismatch |
| 3b blind Dutch pass | 1 | sonnet | not known from the run; file times: input 12:54:03, output 12:54:49 | not known | 104 match / 46 close / 0 mismatch; article guesses 107, disagreements 0 |
| 4 compare editor | 1 | strongest (Opus) | about 12:55 to 13:05 CET (shell `date` and commit times), about 10 minutes | not known | verdicts 136 OK / 8 WEAK / 0 WRONG / 6 UNSURE; fixes applied 0 (pilot order: suggestions only) |
| 5 three-readers | 0 (script in step 4) | none | under a minute | none | 0 with a DeepL reading (DeepL not run, no key), 1 eligible, 0 released, 6 held |
| 6 owner sheet and spot check | 0 (part of step 4) | none | inside step 4 | none | owner sheet 11 lines (5 word rows, 6 rule questions); spot check 20 + 30 (seed 20261215, pool 144) |
| **all** | **5** (3 strongest, 2 sonnet) | | 12:32 to about 13:05, about 33 minutes of clock including about 14 minutes between the writer and the review steps | not known | |

Rows written to `data/translations/ar.json`: 171 (150 words + 21 B1 titles); no A1 or A2 row changed. New vowel-only
warnings: 0.

## Rates, pilot vs A2
A2 figures: **A2 batch 1** (165 words, `review/ar-a2-1.findings.md` and row 1 of `review/ar-a2-summary.md`) and **A2 all six
batches** (988 words, the "all" row of `review/ar-a2-summary.md`). Per 100 words in brackets.

| measure | pilot B1 (150) | A2 batch 1 (165) | A2 all (988) | A2 range per batch |
|---|---|---|---|---|
| writer marks (WEAK / marked rows) | 23 (15.3) | 16 marked (9.7): 13 unsure, 3 style | not recorded | not recorded |
| second editor WEAK | 21 (14.0) | 8 (4.8) | not in the summary | not in the summary |
| second editor WRONG | 0 (0) | 1 (0.6) | not in the summary | not in the summary |
| pivot match / close / mismatch | 136 / 14 / 0 (close 9.3) | 156 / 9 / 0 (close 5.5) | 931 / 57 / 0 (close 5.8) | close 6 to 14, mismatch 0 |
| blind Dutch match / close / mismatch | 104 / 46 / 0 (close 30.7, mismatch 0) | 136 / 26 / 3 (close 15.8, mismatch 1.8) | 784 / 193 / 11 (close 19.5, mismatch 1.1) | close 26 to 41, mismatch 1 to 3 |
| article disagreements | 0 of 107 nouns | 0 of 137 | 5 | 0 to 3 |
| fixes applied by the compare editor | 0 (pilot order); 5 suggested where two readers agree | 4 + 8 style | 44 + 8 style | 4 to 13 |
| findings WRONG / UNSURE / STYLE | 0 / 6 / 8 (0 / 4.0 / 5.3) | 1 / 11 / 8 (0.6 / 6.7 / 4.8) | 12 / 69 / 10 (1.2 / 7.0 / 1.0) | WRONG 1 to 5, UNSURE 5 to 15 |
| `OK` rows | 144 (96.0) | 153 (92.7) | 907 (91.8) | 143 to 159 |
| word rows to the owner | 6 (4.0) | 12 (7.3) | 81 (8.2) | 6 to 20 |
| rule questions to the owner | 6 | 1 (the style pattern, settled by the PM) | not counted | |

Read with care: one batch of 150 words; A2 batches 1 to 6 already differed from each other by several points (the range
column). The pilot's owner word rows count every suggested change (as A2 counted applied fixes as owner rows) but not the 6
rows both editors marked WEAK where the blind readers read our text as meant; if those went to the owner too, the pilot
would have 12 word rows (8.0 per 100).

## Owner and reader minutes
- **Owner sheet:** A2 pace = 81 rows in "about one hour" (`review/ar-a2-summary.md`) = about 0.74 minutes per row. Pilot:
  11 lines × 0.74 = **about 8 minutes** (5 yes/no word rows and 6 rule questions; the rule questions come once, not per
  batch, if the owner settles them now). Owner's own minutes: not known (not answered yet).
- **20-word native read:** 20 minutes, the A2 figure ("about 20 minutes each"), same sample size; 30 more words only after
  one error. Reader's own minutes: not known (no reader has read it). It needs someone who reads Arabic; none is named.

## Projection to 17 batches (option 1 of `docs/04-plan/drafts/arabic-b1-b2-and-release-9-plan.md`)
Assumptions: every batch behaves like this pilot (rates per 100 words held constant over 2,736 words, B1 and B2 alike,
although B2 is more abstract); 17 batches as in the plan (2,736 words are 18.2 batches of 150 or 16.6 of 165); the 6 rule
questions are not repeated; the owner pace is the A2 pace; one 20-word read per batch.

| measure | pilot × 17 batches (pilot rate × 2,736 words) | plan estimate (option 1) | side |
|---|---|---|---|
| agent runs | 85 (51 strongest, 34 sonnet); 91 at 18.2 batches of 150 | 85 (51 opus, 34 sonnet) | same |
| tokens | not known (no per-run count in either run) | about 0.5 to 0.8 million per batch, 8.5 to 13.5 million in all (estimate) | cannot be said |
| wall clock | about 33 minutes per batch one after the other (pilot clock), so about 9.5 hours for 17 | about 35 minutes per batch, about 10 hours | about the same |
| owner word rows | 4.0 per 100 × 2,736 = about 109 (about 219 if every both-editors-WEAK row went to the owner) | about 224 (8.2 per 100) | lower |
| owner minutes for the rows | 109 × 0.74 = about 81 minutes without a tier guide | about 2.8 hours without the guide, about 70 minutes with it | lower |
| 20-word reads | 17 × 20 = about 5.7 hours (6 reads, about 2 hours, under the plan's per-3-batch cut) | about 5.7 hours, or about 2 hours with cut B | same |
| second-editor WEAK rows kept unread by a native | 14.0 per 100 × 2,736 = about 383 flagged, of which (pilot share 15 of 21) about 274 kept as OK or WEAK | not estimated | new number |

## Comparison with A2 batch 1 (10 lines)
1. Word mix: pilot 107 nouns, 30 verbs, 13 adjectives (71 / 20 / 9 %); A2 batch 1 137 / 27 / 1 (83 / 16 / 1 %): more verbs and adjectives.
2. Second-editor WEAK: 21 of 150 (14.0 per 100) against 8 of 165 (4.8 per 100), about three times as many; 15 of the 21 are in `b1-work-career` (abstract work words).
3. Pivot mismatch: 0 against 0 (inside the A2 spread); pivot close 14 (9.3 per 100) against 9 (5.5 per 100), at the top of the A2 range of 6 to 14.
4. Blind Dutch mismatch: 0 against 3 (A2 range 1 to 3, the pilot is one word below it); blind Dutch close 46 (30.7 per 100) against 26 (15.8 per 100), above the A2 range of 26 to 41.
5. Article disagreements: 0 of 107 nouns against 0 of 137 (inside the A2 spread of 0 to 3).
6. WRONG findings: 0 against 1 (inside the A2 spread of 1 to 5); UNSURE 6 against 11.
7. Rows to the owner: 6 word rows (4.0 per 100) plus 6 rule questions against 12 (7.3 per 100), inside the A2 spread of 6 to 20; owner sheet about 8 minutes against about 10.
8. Agent runs and wall clock: 5 runs (3 strongest, 2 sonnet) in both; the pilot ran in about 33 minutes of clock from writer start to compare end; A2 batches merged about 15 minutes apart when pipelined (not the same measure).
9. Tokens: not known for the pilot and not recorded for A2, so the plan's estimate of 0.5 to 0.8 million per batch is still unmeasured.
10. For `AR:`: under `AR: 1` the pilot rate gives about 85 runs, about 109 owner word rows (about 81 minutes) and 17 native reads (about 5.7 hours, no reader named), with second-editor doubts about three times A2's; under `AR: 2` or `AR: 3` these 150 rows are kept or dropped as the owner says and nothing else in this file applies.
