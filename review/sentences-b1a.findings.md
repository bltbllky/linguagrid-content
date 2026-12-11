# T-483a B1 batch 1: compare step (150 rows, tr and en)

| | tr | en |
|---|---|---|
| written | 150 | 150 |
| accepted by both blind passes (OK) | 141 | 143 |
| flagged (owner) | 9 | 7 |
| findings: wrong / unsure / style | 1 / 5 / 3 | 0 / 4 / 3 |
| DeepL-read | 9 | 7 |
| released by three-readers | 0 | 0 |

Flagged ids are the union of 13 words (16 owner rows): afwezigheid, instructie, leiderschap, medewerking, vacature, doorzetten,
werkvloer, afhandelen, vergoeding (tr); bijstand, krediet, bijlage, vergoeding, afhandelen, leiderschap, comfort (en).
Owner sheet: `review/sentences-b1a-owner.csv` (16 rows).

Patterns: sense of vergoeding (reimbursement, not "tazminat"/"compensation"); werkvloer lost its shop-floor sense in tr;
medewerking (cooperation vs contribution) and bijlage (enclosure vs attachment) are sense calls; a few stored texts are stiff
(leiderschap, comfort, afhandelen). The other unsure words (expertise, onderdak, beleggen, werkloze, polis, toeslag, schilder,
werkgroep) were read hard and both passes agreed in meaning; they are OK.

DeepL (advisory, `review/mt-check/2026-12-04-sentences-rows.csv`, git-ignored; readings are in the owner sheet column `deepl_advisory`):
`three-readers` released 0 rows in tr and en: every flagged row has a close/mismatch class, a non-unsure severity or a question shared with the
other language (vergoeding). DeepL leans with the readers on instructie ("kullanım"), vacature ("iş ilanı"), doorzetten ("pes etmemelisin"),
bijstand ("social security benefits"), krediet ("loan", supports stored), medewerking ("işbirliği", supports stored), vergoeding
("karşılanması", reimbursement; en "travel allowance").

Spot check (seed 20261204, from the OK rows of the result sheets): `review/sentences-b1a-{tr,en}-spot-check.md`, 20 initial + 30 extension ids each.
