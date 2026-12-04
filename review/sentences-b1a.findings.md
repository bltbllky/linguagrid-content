# T-483a B1 batch 1: compare step (150 rows, tr and en)

| | tr | en |
|---|---|---|
| written | 150 | 150 |
| accepted by both blind passes (OK) | 141 | 143 |
| flagged (owner) | 9 | 7 |
| findings: wrong / unsure / style | 1 / 5 / 3 | 0 / 4 / 3 |
| DeepL-read | 0 | 0 |
| released by three-readers | 0 | 0 |

Flagged ids are the union of 13 words (16 owner rows): afwezigheid, instructie, leiderschap, medewerking, vacature, doorzetten,
werkvloer, afhandelen, vergoeding (tr); bijstand, krediet, bijlage, vergoeding, afhandelen, leiderschap, comfort (en).
Owner sheet: `review/sentences-b1a-owner.csv` (16 rows).

Patterns: sense of vergoeding (reimbursement, not "tazminat"/"compensation"); werkvloer lost its shop-floor sense in tr;
medewerking (cooperation vs contribution) and bijlage (enclosure vs attachment) are sense calls; a few stored texts are stiff
(leiderschap, comfort, afhandelen). The other unsure words (expertise, onderdak, beleggen, werkloze, polis, toeslag, schilder,
werkgroep) were read hard and both passes agreed in meaning; they are OK.

Not done, and why:
- DeepL read and `three-readers`: `mt-check --stage sentences` reads the live A1/A2 sentence files (`data/sentences.json`),
  not the B1 stage (`data/sentences/`), so it fails with "Unknown word id". No stored text was changed.
- `spot-check draw`: the pool is reviewed roundtrip rows of the level, which exist only after the import; it fails with
  "pool has 0 ids, need 50". Draw after the import, seed 20261204.
