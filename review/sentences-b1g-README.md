# T-483g blind passes, fit check, mt-check, three-readers, import (B1 batch 7, the last, 164 rows)

Sheets (exported by the writer on 2026-12-12, 164 batch ids, `noun-trofee` to `verb-tegenvallen`, none skipped):
`review/sentences-b1g-{tr,en}-blind-{nl,pivot}.csv`. The ids are in `review/sentences-b1g-ids.txt` (one per line, item
order). Regenerate with
`npm run export-review -- --stage sentences --batch b1g --ids review/sentences-b1g-ids.txt --only blind b1`.
Writer's notes (range, numbers, sensitive and touchy words, word senses, translation choices):
`review/sentences-b1g-writer-notes.md`.

This batch is the remainder of the B1 list (164 words, the T-483g card's "about 164"), so it is larger than the
usual 150. No B1 word is left without a row or a listed reason after it.

## Who does what (the batch 5 lesson)
The writer wrote the rows, the tr and en texts and these sheets, and nothing after them. The four blind passes are run by
the PM as four independent Sonnet runs; the fit check, the compare step, mt-check, three-readers, the owner sheet and the
spot-check draws are done by a second content-editor who wrote none of the rows (ADR-012 independence).

**Order:** the fit check may run in parallel with the blind passes, because a distractor change does not touch the
sheets (they hold only the Dutch sentence and the texts). If the fit check changes the wording of a Dutch sentence, that
row's tr and en text is re-checked by the writer's rules, the four sheets are exported again, and the passes for the
changed ids are re-run before the compare step.

## The four blind passes
Each pass gets ONE sheet and writes one output; no pass sees the text under test (`data/sentences/translations/{tr,en}.json`)
or another pass's output; all four outputs are committed before the compare step.

| Pass | Reader sees | Reader writes | Output file |
|---|---|---|---|
| tr, Dutch pass | `sentences-b1g-tr-blind-nl.csv` (`id,dutch`) | Turkish translation of the Dutch sentence | `review/sentences-b1g-tr-blind-nl-out.csv` (`id,dutch,tr_blind_nl`) |
| tr, pivot pass | `sentences-b1g-tr-blind-pivot.csv` (`id,dutch,english`) | Turkish text made from the Dutch and English sentence | `review/sentences-b1g-tr-blind-pivot-out.csv` (`id,dutch,english,tr_blind_pivot`) |
| en, Dutch pass | `sentences-b1g-en-blind-nl.csv` (`id,dutch`) | English translation of the Dutch sentence | `review/sentences-b1g-en-blind-nl-out.csv` (`id,dutch,en_blind_nl`) |
| en, pivot pass | `sentences-b1g-en-blind-pivot.csv` (`id,dutch,turkish`) | English text made from the Dutch and Turkish sentence | `review/sentences-b1g-en-blind-pivot-out.csv` (`id,dutch,turkish,en_blind_pivot`) |

Give each Sonnet run one sheet in an empty scratch folder with the instruction: "Each row has an id and a Dutch sentence
(pivot sheets also a sentence in another language). Write one natural translation per row into <Turkish|English>, one
sentence, keep the row order and the id column, change nothing else, do not look at any other file. Output a CSV with the
columns named above."

## Fit check (second editor)
Run the README "Distractor fit check" (`data/sentences/README.md`) on all 164 rows, same scale as
`review/sentences-b1f-fit-check.md` (FIT / WEAK / OK), and write `review/sentences-b1g-fit-check.md`. Replacements keep
the rules: same part of speech, same article for nouns, B1 only, same field where one fits, at most 7 uses over the B1
rows. Twenty-nine distractor words are at 7 now (writer's notes, "Distractor cap"); a replacement must not use them. The
writer's list of rows to read with care is in the writer's notes.

## After the passes (second editor)
Per language, compare each output with the stored text by meaning (match / close / mismatch) and write
`review/sentences-b1g-<lang>-result.csv` (`id,class,class_nl,verdict`; `class` = pivot pass, `class_nl` = Dutch pass;
verdict `OK` or `FLAG`; any mismatch, both close, or an article or sense doubt is `FLAG`). Findings of the flagged rows go
to `review/sentences-b1g-<lang>.findings.csv` (`id,dutch,field,current,suggestion,reason,severity`), and the notes to
`review/sentences-b1g-owner-notes.md` (model: `review/sentences-b1f-owner-notes.md`). The owner notes of this batch also
carry the T-483g coverage count over all seven batches (see the writer's notes, "Coverage").

## Commands
`FLAGGED` = the comma-separated ids with verdict `FLAG` (needs `DEEPL_API_KEY` in `.env`; never print or commit it):
```
npm run mt-check -- --stage sentences --ids FLAGGED        # writes review/mt-check/<date>-sentences-rows.csv (git-ignored)
npm run three-readers -- --stage sentences --lang tr --result review/sentences-b1g-tr-result.csv --findings review/sentences-b1g-tr.findings.csv --deepl review/mt-check/<date>-sentences-rows.csv --pivot-out review/sentences-b1g-tr-blind-pivot-out.csv --blind-out review/sentences-b1g-tr-blind-nl-out.csv [--hold id,id] [--dry-run]
npm run three-readers -- --stage sentences --lang en ... (same with en)
npm run export-review -- --stage sentences --batch b1g --ids review/sentences-b1g-ids.txt --only owner --result tr=review/sentences-b1g-tr-result.csv --result en=review/sentences-b1g-en-result.csv b1
npm run spot-check -- draw --stage sentences --lang tr --level B1 --seed <draw date YYYYMMDD> --from-result review/sentences-b1g-tr-result.csv   # and --lang en
npm run import-review -- ...                         # the owner's decisions, in the PR the owner's review is recorded in
npm run import-roundtrip -- --stage sentences --lang tr review/sentences-b1g-tr-result.csv
npm run import-roundtrip -- --stage sentences --lang en review/sentences-b1g-en-result.csv
```
Known gaps from batches 2 to 6: `three-readers` may reject the sentence result sheet ("Not a round-trip sheet") and then
runs on a scratch copy with the extra columns (dry run); `export-review` may also rewrite the whole-level sheets
`review/sentences-b1-*-blind-*.csv` (delete them again; the writer's export of this batch did not). The owner sheet
`review/sentences-b1g-owner.csv` gets the column `deepl_advisory` by hand after the export. Run the imports only in the PR
the owner merges, after the spot check; they are the only thing that sets `reviewed`.
