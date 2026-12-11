# T-483b B1 batch 2: compare step and owner notes (140 rows, tr and en)

Date 2026-12-08. The compare editor wrote none of the rows. No `reviewed` flag was set and `import-roundtrip` has not run.

| | tr | en |
|---|---|---|
| written | 140 | 140 |
| accepted by both blind passes (OK) | 129 | 138 |
| flagged (owner) | 11 | 2 |
| findings: wrong / unsure / style | 0 / 11 / 0 | 0 / 1 / 1 |
| DeepL-read | 11 | 2 |
| released by three-readers | 0 | 0 |

Owner sheet: `review/sentences-b1b-owner.csv`, 13 rows (13 ids, no id in both languages). Write `OK` or the new text in
`decision`. The reasons and suggested texts are in `review/sentences-b1b-{tr,en}.findings.csv`.
Flagged ids, tr: matras, koopwoning, acuut, therapie, preventie, verstrekken, overvallen, aanklacht, stadsdeel, inbraak,
voorziening. En: huiseigenaar, psychiater.

## Patterns
- Word gloss carried into a sentence where it does not fit: `koopwoning` ("satılık ev"), `overvallen` ("silahlı soygun",
  the Dutch says nothing about arms), `stadsdeel` ("ilçe"), `voorziening` ("tesis"), en `huiseigenaar` ("homeowner" asking
  for rent). If the owner changes `stadsdeel` or `voorziening`, the word gloss may need the same look.
- Confusable: `inbraak` and `overval` are both "soygun" in tr; a burglary is not a robbery. `overvallen` and `beroven`
  are both "soymak" / "to rob", in different sentences (bank, tourist), which is fine.
- Loanword or learned word where both readers chose the everyday one: `acuut` (akut), `therapie` (terapi), `matras`
  (şilte), `verstrekken` (temin etmek), `aanklacht` (suçlama against iddianame).
- Unnatural: `preventie` "İyi önleme".
- Not flagged, both passes agreed in meaning with a synonym: enjeksiyon / iğne, nabız / kalp atışı, ruhsal / psikolojik,
  yükümlülük / görev, belediye sarayı / binası; en legal expert / lawyer, violation / offence, city hall / town hall,
  flu jab / flu shot.
- No plain typo was found; no data row was changed.

## DeepL (advisory, ADR-015 and ADR-019)
Run: `npm run mt-check -- --stage sentences --ids <13 flagged ids>` (560 characters per language; the report
`review/mt-check/2026-12-08-sentences-rows.csv` is git-ignored; the readings are in the owner sheet column `deepl_advisory`).
- tr, DeepL sides with the readers on 7 of 11: matras (yatak), acuut (şiddetli), therapie (tedavi), overvallen (bankayı
  soymak), aanklacht (iddianame), stadsdeel (semt), inbraak (hırsızlık). It supports the stored text on 3: koopwoning
  (satılık ev), voorziening (tesis), preventie (önleme). On verstrekken it gives a third word (sağlamak).
- en, DeepL sides with the readers on 2 of 2: huiseigenaar (landlord), psychiater (anxiety).
- `three-readers` released 0 rows in tr and en: 12 rows are held for a close class and `noun-psychiater` (en) for its
  `style` severity. The script reads word round-trip sheets only, so it ran with `--dry-run` on a scratch copy of the
  result sheets (see "Tooling" below); the committed result sheets keep the README's four columns.

## Spot check (seed 20261208)
`review/sentences-b1b-{tr,en}-spot-check.md`: 20 initial and 30 extension ids per language, drawn from the OK rows of the
result sheets (`--from-result`). No row was released, so none of the 20 comes from released rows.
Released ids (ADR-019): none.

## Question for the owner: sensitive words (from the writer's notes)
1. Skipped as sensitive beyond the four words the rule names (`tumor`, `diarree`, `depressief`, `moordenaar`): the writer
   read "and similar" as `noun-depressie`, `noun-kanker`, `noun-hartaanval`, `noun-dementie`, `verb-mishandelen`,
   `noun-misbruik`. Confirm the skip, or name the ones to write (`hartaanval` and `dementie` are the closest calls).
2. Written with a neutral sentence although the topic is touchy; name any to drop: `verslaving`, `verslaafd`, `dronken`,
   `handicap`, `trauma`, `nier`, `plassen`, `celstraf`, `veroordeling`, `overvallen`, `beroven`, `overval`, `inbraak`,
   `inbreken`, `dief`, `misdadiger`, `oplichter`, `strafblad`.

## Owner time
About 25 to 30 minutes: 13 decision rows, 40 spot-check rows (20 per language) and the sensitive-word question.

## Tooling: what did not work as the README says
- `three-readers` rejects the sentence result sheet ("Not a round-trip sheet"): it needs the columns `<lang>_existing`, the
  two reading columns, `article_check` for tr, the verdict `owner` instead of `FLAG`, and the findings field `english` for en.
  It ran on a scratch copy with those columns added (dry run, nothing written back).
- `spot-check draw --stage sentences` without `--from-result` stops with "pool has 0 ids" before the import; the draw used
  `--from-result review/sentences-b1b-<lang>-result.csv`, as batch 1 did.
- `export-review` also rewrote the four whole-level blind sheets `review/sentences-b1-*-blind-*.csv`; they were deleted
  again and the owner sheet was renamed to `sentences-b1b-owner.csv` with the `deepl_advisory` column added.

## Owner decisions (2026-12-11)
Owner 2026-12-11 06:15 via coordinator: "decision lar gayet anlamlı ve uygun görünüyor" (all proposed decisions accepted).
- Owner sheet: each `decision` holds the finding's suggested text (tr 11, en 2); imported with `import-review`, then
  `import-roundtrip` accepted tr 129 and en 138.
- Spot check (seed 20261208): the 20 tr and 20 en ids accepted, 0 errors (tallied).
- Sensitive skips: the six "similar" skips stay skipped. Touchy words: all kept as written (none dropped).
- Follow-up outside this task: the word glosses of `stadsdeel` ("ilçe") and `voorziening` ("tesis") may need the same
  look (`data/translations/tr.json`, not touched here).
