# T-483c B1 batch 3: compare step and owner notes (144 rows, tr and en)

Date 2026-12-08. The compare editor wrote none of the rows. No `reviewed` flag was set and `import-roundtrip` has not run.

| | tr | en |
|---|---|---|
| written | 144 | 144 |
| accepted by both blind passes (OK) | 139 | 142 |
| flagged (owner) | 5 | 2 |
| pivot pass: match / close / mismatch | 136 / 8 / 0 | 140 / 4 / 0 |
| Dutch pass: match / close / mismatch | 137 / 7 / 0 | 140 / 4 / 0 |
| findings: wrong / unsure / style | 0 / 4 / 1 | 0 / 1 / 1 |
| DeepL-read | 5 | 2 |
| released by three-readers | 0 | 0 |

Owner sheet: `review/sentences-b1c-owner.csv`, 7 rows (7 ids, no id in both languages). Write `OK` or the new text in
`decision`. The reasons and suggested texts are in `review/sentences-b1c-{tr,en}.findings.csv`.
Flagged ids, tr: nakijken, klaslokaal, herkomst, corrupt, recessie. En: opvang, inburgeren.

## Patterns
- Word gloss carried into a sentence where both readers chose another word (all 5 tr rows): `nakijken` ("gözden
  geçirmek" for a teacher's marking), `klaslokaal` ("sınıf odası", not a Turkish word for the room), `herkomst` ("köken"
  for the origin of meat on a label), `corrupt` ("rüşvetçi", narrower than corrupt), `recessie` ("resesyon", the
  loanword). If the owner changes one, the word gloss in `data/translations/tr.json` may need the same look.
- en: `opvang` "reception places" (the gloss "reception (of refugees)") and `inburgeren` "do civic integration" are
  correct in meaning but not everyday English; both readers wrote "shelter" and "complete ... integration".
- `corrupt` and `corruptie` have two roots in tr ("rüşvetçi", "yolsuzluk"); en keeps one.
- `immigratie` and `migratie` are both "Göç" in tr (the writer's note); the sentences differ and both readers also wrote
  "Göç", so the rows are OK. Neither row has the other word as a distractor.
- Not flagged, the readers agreed in meaning with a synonym or the stored text is the more exact one: tr eğitmek /
  yetiştirmek, hâkim olmak / ustalaşmak, öğretim yılı / okul yılı, soru formu / anket (`vragenlijst`; `enquête` is
  "anket"), atılım / çığır açan, oy verme yeri / sandık, liste başı aday / liste başkanı, oturum izinli mülteci / statü
  sahibi mülteci, şiddet içeriyor / şiddetli; en up to date / current, sign-up / registration, mark / check,
  recognised refugee / status holder.
- Minor English style, not flagged (both readers differ only in an article or a preposition): `censuur` "Because of the
  censorship" and `welvaart` "Thanks to the prosperity" (the readers drop "the"), `integreren` "integrate in" (the readers
  write "into").
- No plain typo was found; no data row was changed.

## DeepL (advisory, ADR-015 and ADR-019)
Run: `npm run mt-check -- --stage sentences --ids <7 flagged ids>` (351 characters per language; the report
`review/mt-check/2026-12-08-sentences-rows.csv` is git-ignored; the readings are in the owner sheet column
`deepl_advisory`, only the flagged language's reading per row).
- tr, DeepL sides with the readers on 4 of 5: nakijken (kontrol etmek), klaslokaal (sınıfımızda), herkomst (menşei),
  recessie (ekonomik durgunluk). On corrupt it gives a third word (yozlaşmış). It supports the stored text on 0.
- en, DeepL gives a third wording on 2 of 2: opvang (accommodation, nearer to the readers' "shelter" than to the stored
  "reception places"), inburgeren ("must integrate").
- `three-readers` released 0 rows in tr and en: 5 rows are held for a close class (tr nakijken, klaslokaal, herkomst,
  corrupt; en opvang) and 2 for their `style` severity (tr recessie, en inburgeren). As in batch 2 the script reads word
  round-trip sheets only, so it ran with `--dry-run` on a scratch copy of the result sheets outside the repository; the
  committed result sheets keep the README's four columns.

## Spot check (seed 20261208)
`review/sentences-b1c-{tr,en}-spot-check.md`: 20 initial and 30 extension ids per language, drawn from the OK rows of the
result sheets (`--from-result`). No row was released, so none of the 20 comes from released rows.
Released ids (ADR-019): none.

## Questions for the owner
### (a) Sensitive words skipped (6, from the writer's notes)
- Named in the owner's rule: `noun-schietpartij`, `noun-ontvoering`. No question.
- The writer's reading of "and similar": `noun-terrorist`, `noun-terrorisme`, `verb-omkomen`, `verb-verdrinken`. Confirm
  the skip, or name the ones to write (`terrorisme` and `verdrinken` are the closest calls). None of the six is used as a
  distractor.

### (b) Touchy words written with a neutral sentence (25); name any to drop
`ontploffen` (a gas bottle), `ontploffing` (broken windows), `dreiging` (a closed station), `instorten` (an old
building), `evacueren`, `vermist` (a cat), `gewelddadig` (a film), `schokkend`, `censuur`, `racistisch` (a joke), `onrust`,
`slavernij`, `corruptie`, `corrupt`, `agressie` (a shop), `dakloze`, `asiel`, `statushouder`, `opvang`, `godsdienst`,
`immigratie`, `migratie`, `minderheid`, `integratie`, `inburgeren`.
Three of them are also on the owner sheet for their wording (`corrupt` tr, `opvang` en, `inburgeren` en); a drop makes
that row's decision unnecessary. The owner has not yet ruled on batch 2's list either.

### (c) From the fit check (`review/sentences-b1c-fit-check.md`)
1. `cloze: false` candidates, not set: `verb-inburgeren` and `adj-progressief`. Both sets are clean but easy after the
   replacements (distractors borrowed from other fields that fail by grammar or kind). Keep them as cloze questions, or
   set `cloze: false`?
2. A judgement call: 7 same-kind distractors were left OK in the four school-subject rows (`noun-psychologie`,
   `noun-biologie`, `noun-scheikunde`, `noun-geografie`: other school subjects) and in `noun-migratie` and
   `noun-immigratie` (`integratie`). The sentence names what the subject or word is about, so the distractor is false by
   its own meaning; these are the hardest questions of the batch. If the owner reads "same kind" as WEAK, the 7 are
   swapped for words of another kind (`grammatica`, `spelling`, `herkomst`) in one pass.

## Owner time
About 25 minutes: 7 decision rows (about 5), 40 spot-check rows (20 per language, about 12) and the three questions
(about 8).

## Tooling: what did not work as the README says (the same gaps as batch 2)
- `three-readers` rejects the sentence result sheet ("Not a round-trip sheet"): it needs the columns `<lang>_existing`, the
  two reading columns, `article_check` for tr, the verdict `owner` instead of `FLAG`, and the findings field `english` for
  en. It ran on a scratch copy with those columns added (dry run, nothing written back).
- `spot-check draw --stage sentences` needs `--from-result review/sentences-b1c-<lang>-result.csv` before the import.
- `export-review` also wrote the four whole-level blind sheets `review/sentences-b1-*-blind-*.csv`; they were deleted
  again and the owner sheet was renamed to `sentences-b1c-owner.csv` with the `deepl_advisory` column added (the export
  already held only batch 3 rows).

## Owner decisions (2026-12-11)
Owner 2026-12-11 06:15 via coordinator: "decision lar gayet anlamlı ve uygun görünüyor" (all proposed decisions accepted).
- Owner sheet: each `decision` holds the finding's suggested text (tr 5, en 2); imported with `import-review`, then
  `import-roundtrip` accepted tr 139 and en 142.
- Spot check (seed 20261208): the 20 tr and 20 en ids accepted, 0 errors (tallied).
- (a) The four "similar" sensitive skips stay skipped. (b) Touchy words: all 25 kept as written (none dropped).
- (c) `cloze: false` not set for `verb-inburgeren` and `adj-progressief` (the fit check's position: clean as written);
  the 7 same-kind distractors stay as the fit check left them.
- Follow-up outside this task: the tr word glosses of `nakijken`, `klaslokaal`, `herkomst`, `corrupt`, `recessie` may
  need the same look (`data/translations/tr.json`, not touched here).
