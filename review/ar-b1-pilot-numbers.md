# ar B1 pilot: measured numbers (T-616)

This is a pilot. It does not decide `AR:`. Only measured numbers are written here; "not known" where a number is not
available, "pending" where a later step fills it. The final step adds the table rows for the later steps, the projection
and the 10-line comparison with A2 batch 1.

## Batch
| measure | value |
|---|---|
| words | 150 (`noun-presentatie` .. `noun-brievenbus`, B1 positions 1-150 of 1,164) |
| mix | 107 nouns, 30 verbs, 13 adjectives |
| per 100 words | every count below is also given per 100 words (÷ 1.5) |

## Per step
| step | agent runs | model | wall clock | tokens | result |
|---|---|---|---|---|---|
| 1 writer | 1 | strongest (Opus) | 2026-12-15 12:32 to 12:40 CET (`date` at start and end), about 8 minutes (reading the card and the A2 files included) | not known (the writer agent sees no token count; the PM's session totals, if read, go here) | 150 word rows + 21 category titles written, all `reviewed: false`; writer marks 127 FIT / 23 WEAK (WEAK 15.3 per 100 words) |
| 2 fit check | pending | | | | |
| 3a blind pivot pass | pending | | | | |
| 3b blind Dutch pass | pending | | | | |
| 4 compare editor | pending | | | | |
| 5 three-readers | pending | | | | |
| 6 owner sheet and spot check | pending | | | | |

Rows written to `data/translations/ar.json`: 171 (150 words + 21 B1 titles); no A1 or A2 row changed. New vowel-only
warnings: 0.
