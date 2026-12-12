# T-563 blind passes, fit check, mt-check, three-readers, import (B1 pilot rows, 100 rows)

The 100 rows of the T-482 B1 pilot had a Dutch sentence and distractors but no tr or en text, so they counted for nothing
at the release floor (T-563 card). This round gives them texts and runs them through the batch method of T-483a to
T-483g. Model: `review/sentences-b1g-README.md` (batch 7); the steps below are the same, only the batch name differs.

Sheets (exported by the writer on 2026-12-12, 100 ids, `noun-mand` to `adj-eenmalig`, none skipped):
`review/sentences-b1-pilot-{tr,en}-blind-{nl,pivot}.csv`. The ids are in `review/sentences-b1-pilot-ids.txt` (one per
line, item order = the first 100 rows of `data/sentences/sentences.json`). Regenerate with
`npm run export-review -- --stage sentences --batch b1-pilot --ids review/sentences-b1-pilot-ids.txt --only blind b1`.
Writer's notes (rewritten pilot rows, word senses, translation choices): `review/sentences-b1-pilot-writer-notes.md`.
Re-exported by the second editor on 2026-12-12 after the fit check (`noun-regenbui` rewritten, tr `noun-spier` and
`verb-tanken` reworded; `review/sentences-b1-pilot-fit-check.md`); the blind passes run on these final sheets.

## The pilot ids (the rows of `sentences.json` with no tr and no en entry before this branch)
59 nouns (46 de, 13 het), 24 verbs, 17 adjectives; 5 rows are `cloze: false` (marked *).

Nouns: noun-mand, noun-aanbieding, noun-verpakking, noun-laars, noun-speeltuin, noun-tent, noun-melodie,
noun-hoofdletter, noun-aantekening, noun-leerkracht, noun-modder, noun-droogte, noun-geur, noun-vijver, noun-regenbui,
noun-glimlach, noun-slager, noun-kers, noun-pannenkoek, noun-zalm, noun-inbreker, noun-spier, noun-elleboog, noun-heup,
noun-emmer, noun-schakelaar, noun-verf, noun-redacteur, noun-munt, noun-creditcard, noun-toespraak, noun-kleindochter,
noun-zwager, noun-buitenlander, noun-activist, noun-printer, noun-tablet, noun-handleiding, noun-koptelefoon,
noun-volgorde, noun-planning, noun-navigatie, noun-presentatie, noun-receptie, noun-router, noun-kopie,
noun-abonnement, noun-carnaval, noun-certificaat, noun-werkwoord, noun-zonnepaneel, noun-deksel, noun-tarief,
noun-misverstand, noun-account, noun-wiel, noun-visum, noun-rooster, noun-pretpark.

Verbs: verb-afrekenen, verb-opzeggen, verb-beklimmen, verb-smelten, verb-plakken, verb-scheuren, verb-inpakken,
verb-aanzetten, verb-verven, verb-vegen, verb-lekken, verb-vergoeden, verb-doorsturen, verb-inloggen, verb-instappen,
verb-oversteken, verb-afslaan, verb-tanken, verb-langskomen*, verb-samenwonen*, verb-discussiëren, verb-inplannen,
verb-opschieten, verb-bezichtigen.

Adjectives: adj-tweedehands, adj-zelfgemaakt, adj-rauw, adj-zoet, adj-bewolkt, adj-nuttig, adj-waardevol,
adj-onhandig*, adj-ontevreden*, adj-schadelijk, adj-schuin, adj-verwarrend, adj-begrijpelijk, adj-alleenstaand*,
adj-ongeldig, adj-oneerlijk, adj-eenmalig.

## Who does what (the batch 5 lesson)
The writer wrote the tr and en texts, three pilot-row rewrites (writer's notes) and these sheets, and nothing after
them. The four blind passes are run by the PM as four independent Sonnet runs; the fit check, the compare step,
mt-check, three-readers, the owner sheet and the spot-check draws are done by a second content-editor who wrote none of
the texts (ADR-012 independence).

**Order:** the fit check may run in parallel with the blind passes, because a distractor change does not touch the
sheets (they hold only the Dutch sentence and the texts). If the fit check changes the wording of a Dutch sentence, that
row's tr and en text is re-checked by the writer's rules, the four sheets are exported again, and the passes for the
changed ids are re-run before the compare step.

## The four blind passes
Each pass gets ONE sheet and writes one output; no pass sees the text under test (`data/sentences/translations/{tr,en}.json`)
or another pass's output; all four outputs are committed before the compare step.

| Pass | Reader sees | Reader writes | Output file |
|---|---|---|---|
| tr, Dutch pass | `sentences-b1-pilot-tr-blind-nl.csv` (`id,dutch`) | Turkish translation of the Dutch sentence | `review/sentences-b1-pilot-tr-blind-nl-out.csv` (`id,dutch,tr_blind_nl`) |
| tr, pivot pass | `sentences-b1-pilot-tr-blind-pivot.csv` (`id,dutch,english`) | Turkish text made from the Dutch and English sentence | `review/sentences-b1-pilot-tr-blind-pivot-out.csv` (`id,dutch,english,tr_blind_pivot`) |
| en, Dutch pass | `sentences-b1-pilot-en-blind-nl.csv` (`id,dutch`) | English translation of the Dutch sentence | `review/sentences-b1-pilot-en-blind-nl-out.csv` (`id,dutch,en_blind_nl`) |
| en, pivot pass | `sentences-b1-pilot-en-blind-pivot.csv` (`id,dutch,turkish`) | English text made from the Dutch and Turkish sentence | `review/sentences-b1-pilot-en-blind-pivot-out.csv` (`id,dutch,turkish,en_blind_pivot`) |

Give each Sonnet run one sheet in an empty scratch folder with the instruction: "Each row has an id and a Dutch sentence
(pivot sheets also a sentence in another language). Write one natural translation per row into <Turkish|English>, one
sentence, keep the row order and the id column, change nothing else, do not look at any other file. Output a CSV with the
columns named above."

## Fit check (second editor)
The T-482 independent fit check stays valid, but the T-563 card asks for a re-run: run the README "Distractor fit check"
(`data/sentences/README.md`) on all 100 rows, same scale as `review/sentences-b1g-fit-check.md` (FIT / WEAK / OK), and
write `review/sentences-b1-pilot-fit-check.md`. Read the three rewritten rows (`noun-kers`, `noun-deksel`,
`verb-tanken`) with care; their distractors were kept, but the frames changed. Replacements keep the rules: same part of
speech, same article for nouns, level at most B1, same field where one fits, at most 7 uses over the B1 rows (the
distractor-cap list of `review/sentences-b1g-writer-notes.md` holds). Note: the pilot rows use A1/A2 distractors (the
policy before the owner's B1-distractor ruling for the batches); the card does not ask to change that, so a distractor is
replaced only when it is FIT or WEAK in its frame. The 5 `cloze: false` rows keep `distractors: []`.

## After the passes (second editor)
Per language, compare each output with the stored text by meaning (match / close / mismatch) and write
`review/sentences-b1-pilot-<lang>-result.csv` (`id,class,class_nl,verdict`; `class` = pivot pass, `class_nl` = Dutch
pass; verdict `OK` or `FLAG`; any mismatch, both close, or an article or sense doubt is `FLAG`). Findings of the flagged
rows go to `review/sentences-b1-pilot-<lang>.findings.csv` (`id,dutch,field,current,suggestion,reason,severity`), and the
notes to `review/sentences-b1-pilot-owner-notes.md` (model: `review/sentences-b1g-owner-notes.md`), with the B1
coverage line of `npm run validate` or the `npm run release` dry run after the import (the floor is 1,106 of 1,164).

## Commands
`FLAGGED` = the comma-separated ids with verdict `FLAG` (needs `DEEPL_API_KEY` in `.env`; never print or commit it):
```
npm run mt-check -- --stage sentences --ids FLAGGED        # writes review/mt-check/<date>-sentences-rows.csv (git-ignored)
npm run three-readers -- --stage sentences --lang tr --result review/sentences-b1-pilot-tr-result.csv --findings review/sentences-b1-pilot-tr.findings.csv --deepl review/mt-check/<date>-sentences-rows.csv --pivot-out review/sentences-b1-pilot-tr-blind-pivot-out.csv --blind-out review/sentences-b1-pilot-tr-blind-nl-out.csv [--hold id,id] [--dry-run]
npm run three-readers -- --stage sentences --lang en ... (same with en)
npm run export-review -- --stage sentences --batch b1-pilot --ids review/sentences-b1-pilot-ids.txt --only owner --result tr=review/sentences-b1-pilot-tr-result.csv --result en=review/sentences-b1-pilot-en-result.csv b1
npm run spot-check -- draw --stage sentences --lang tr --level B1 --seed <draw date YYYYMMDD> --from-result review/sentences-b1-pilot-tr-result.csv   # and --lang en
npm run import-review -- ...                         # the owner's decisions, in the PR the owner's review is recorded in
npm run import-roundtrip -- --stage sentences --lang tr review/sentences-b1-pilot-tr-result.csv
npm run import-roundtrip -- --stage sentences --lang en review/sentences-b1-pilot-en-result.csv
```
Known gaps from batches 2 to 7: `three-readers` may reject the sentence result sheet ("Not a round-trip sheet") and then
runs on a scratch copy with the extra columns (dry run); `export-review` may also rewrite the whole-level sheets
`review/sentences-b1-*-blind-*.csv` (delete them again; the writer's export of this round did not). The owner sheet
`review/sentences-b1-pilot-owner.csv` gets the column `deepl_advisory` by hand after the export. Run the imports only in
the PR the owner merges, after the spot check; they are the only thing that sets `reviewed`. The import also sets
`reviewed: true` on the pilot rows of `sentences.json`; check that no row of batches 1 to 7 changes.
