# T-483d blind passes, mt-check, three-readers, import (B1 batch 4, 150 rows)

Sheets (regenerated from the current data after the fit check, filtered to the 150 batch ids, `noun-marktaandeel` to `noun-wifi`; no sentence changed in the fit check):
`review/sentences-b1d-{tr,en}-blind-{nl,pivot}.csv`. Regenerate with `npm run export-review -- --stage sentences B1`, then
keep only the batch ids and rename `sentences-b1-` to `sentences-b1d-` (the export writes the whole B1 level).

## The four blind passes
Each pass is a separate agent run (sonnet, ADR-012). Give each run ONE sheet copied into an empty scratch folder, not the repo.
The answer key is `data/sentences/translations/{tr,en}.json` (the text under test); it stays in the repo, which no reader sees.
Readers do not see each other's output; commit all four outputs before anyone compares.

| Pass | Reader sees | Reader writes | Output file |
|---|---|---|---|
| tr, Dutch pass | `sentences-b1d-tr-blind-nl.csv` (`id,dutch`) | Turkish translation of the Dutch sentence | `review/sentences-b1d-tr-blind-nl-out.csv` (`id,dutch,tr_blind_nl`) |
| tr, pivot pass | `sentences-b1d-tr-blind-pivot.csv` (`id,dutch,english`) | Turkish text made from the Dutch and English sentence | `review/sentences-b1d-tr-blind-pivot-out.csv` (`id,dutch,english,tr_blind_pivot`) |
| en, Dutch pass | `sentences-b1d-en-blind-nl.csv` (`id,dutch`) | English translation of the Dutch sentence | `review/sentences-b1d-en-blind-nl-out.csv` (`id,dutch,en_blind_nl`) |
| en, pivot pass | `sentences-b1d-en-blind-pivot.csv` (`id,dutch,turkish`) | English text made from the Dutch and Turkish sentence | `review/sentences-b1d-en-blind-pivot-out.csv` (`id,dutch,turkish,en_blind_pivot`) |

Instruction for every reader: "Each row has an id and a Dutch sentence (pivot sheets also a sentence in another language).
Write one natural translation per row into <Turkish|English>, one sentence, keep the row order and the id column, change
nothing else, do not look at any other file. Output a CSV with the columns named above."

## After the passes (editor)
Per language compare each output with the stored text by meaning (match / close / mismatch) and write
`review/sentences-b1d-<lang>-result.csv` with columns `id,class,class_nl,verdict` (`class` = pivot pass, `class_nl` = Dutch pass;
verdict `OK` or `FLAG`; any mismatch, both close, or an article or sense doubt is `FLAG`). Findings of the flagged rows go to
`review/sentences-b1d-<lang>.findings.csv` (`id,dutch,field,current,suggestion,reason,severity`).

## Commands
Let `FLAGGED` be the comma-separated ids with verdict `FLAG` (needs `DEEPL_API_KEY` in `.env`; never print or commit it):
```
npm run mt-check -- --stage sentences --ids FLAGGED        # writes review/mt-check/<date>-sentences-rows.csv
npm run three-readers -- --lang tr --result review/sentences-b1d-tr-result.csv --findings review/sentences-b1d-tr.findings.csv --deepl review/mt-check/<date>-sentences-rows.csv [--hold id,id]
npm run three-readers -- --lang en --result review/sentences-b1d-en-result.csv --findings review/sentences-b1d-en.findings.csv --deepl review/mt-check/<date>-sentences-rows.csv [--hold id,id]
npm run export-review -- --stage sentences B1 --result tr=review/sentences-b1d-tr-result.csv --result en=review/sentences-b1d-en-result.csv   # owner sheet; delete the non-batch rows if any
npm run spot-check -- draw --stage sentences --lang tr --level B1 --seed <draw date YYYYMMDD>   # and --lang en
npm run import-roundtrip -- --stage sentences --lang tr review/sentences-b1d-tr-result.csv
npm run import-roundtrip -- --stage sentences --lang en review/sentences-b1d-en-result.csv
```
Run the import only in the PR the owner merges, after the spot check; it is the only thing that sets `reviewed`.
