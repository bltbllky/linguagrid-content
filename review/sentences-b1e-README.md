# T-483e blind passes, mt-check, three-readers, import (B1 batch 5, 149 rows)

Sheets (exported after the fit check, 149 batch ids, `verb-scannen` to `adj-somber` without the skipped `noun-uitvaart`):
`review/sentences-b1e-{tr,en}-blind-{nl,pivot}.csv`. Regenerate with
`npm run export-review -- --stage sentences --batch b1e --ids <ids.txt> --only blind b1` (one id per line; the ids are the
`id` column of `review/sentences-b1e-tr-result.csv`, which `--ids` also accepts).

## The four blind passes
Each pass gets ONE sheet and writes one output; no pass sees the text under test (`data/sentences/translations/{tr,en}.json`)
or another pass's output; all four outputs are committed before the compare step.

| Pass | Reader sees | Reader writes | Output file |
|---|---|---|---|
| tr, Dutch pass | `sentences-b1e-tr-blind-nl.csv` (`id,dutch`) | Turkish translation of the Dutch sentence | `review/sentences-b1e-tr-blind-nl-out.csv` (`id,dutch,tr_blind_nl`) |
| tr, pivot pass | `sentences-b1e-tr-blind-pivot.csv` (`id,dutch,english`) | Turkish text made from the Dutch and English sentence | `review/sentences-b1e-tr-blind-pivot-out.csv` (`id,dutch,english,tr_blind_pivot`) |
| en, Dutch pass | `sentences-b1e-en-blind-nl.csv` (`id,dutch`) | English translation of the Dutch sentence | `review/sentences-b1e-en-blind-nl-out.csv` (`id,dutch,en_blind_nl`) |
| en, pivot pass | `sentences-b1e-en-blind-pivot.csv` (`id,dutch,turkish`) | English text made from the Dutch and Turkish sentence | `review/sentences-b1e-en-blind-pivot-out.csv` (`id,dutch,turkish,en_blind_pivot`) |

**How this batch ran them:** the writer's run had no tool to start separate agents, so it first wrote the four passes
itself (commit `b379a79`). On 2026-12-11 the PM re-ran them as four independent Sonnet runs, one sheet each in an empty
folder, and their outputs replaced the writer's (commit `2ec5e23`) before the compare step was redone by an editor who
wrote none of the rows (see `review/sentences-b1e-owner-notes.md`, "Method"). To re-run them again, give each
Sonnet run one sheet in an empty scratch folder with the instruction: "Each row has an id and a Dutch sentence (pivot
sheets also a sentence in another language). Write one natural translation per row into <Turkish|English>, one sentence,
keep the row order and the id column, change nothing else, do not look at any other file. Output a CSV with the columns
named above." Then redo the compare step below.

## After the passes (editor)
Per language, compare each output with the stored text by meaning (match / close / mismatch) and write
`review/sentences-b1e-<lang>-result.csv` (`id,class,class_nl,verdict`; `class` = pivot pass, `class_nl` = Dutch pass;
verdict `OK` or `FLAG`; any mismatch, both close, or an article or sense doubt is `FLAG`). Findings of the flagged rows are
in `review/sentences-b1e-<lang>.findings.csv` (`id,dutch,field,current,suggestion,reason,severity`).

## Commands
`FLAGGED` = the comma-separated ids with verdict `FLAG` (needs `DEEPL_API_KEY` in `.env`; never print or commit it):
```
npm run mt-check -- --stage sentences --ids FLAGGED        # writes review/mt-check/<date>-sentences-rows.csv (git-ignored)
npm run three-readers -- --stage sentences --lang tr --result review/sentences-b1e-tr-result.csv --findings review/sentences-b1e-tr.findings.csv --deepl review/mt-check/<date>-sentences-rows.csv --pivot-out review/sentences-b1e-tr-blind-pivot-out.csv --blind-out review/sentences-b1e-tr-blind-nl-out.csv [--hold id,id] [--dry-run]
npm run three-readers -- --stage sentences --lang en ... (same with en)
npm run export-review -- --stage sentences --batch b1e --ids <ids.txt> --only owner --result tr=review/sentences-b1e-tr-result.csv --result en=review/sentences-b1e-en-result.csv b1
npm run spot-check -- draw --stage sentences --lang tr --level B1 --seed <draw date YYYYMMDD> --from-result review/sentences-b1e-tr-result.csv   # and --lang en
npm run import-review -- ...                         # the owner's decisions, in the PR the owner's review is recorded in
npm run import-roundtrip -- --stage sentences --lang tr review/sentences-b1e-tr-result.csv
npm run import-roundtrip -- --stage sentences --lang en review/sentences-b1e-en-result.csv
```
Run the imports only in the PR the owner merges, after the spot check; they are the only thing that sets `reviewed`.
The owner sheet `review/sentences-b1e-owner.csv` has the column `deepl_advisory` added by hand after the export (as in
batch 4).
