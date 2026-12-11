# T-483e B1 batch 5: compare step and owner notes (149 rows, tr and en)

Date 2026-12-11. No `reviewed` flag was set; neither `import-review` nor `import-roundtrip` has run.
This sheet replaces the writer's version of the same day: the four blind passes and the fit check were re-done
independently (see "Method"), and the compare step, the owner sheet and the spot-check draws were redone on them.

| | tr | en |
|---|---|---|
| written | 149 | 149 |
| accepted by both blind passes (OK) | 144 | 146 |
| flagged (owner) | 5 | 3 |
| pivot pass: match / close / mismatch | 144 / 5 / 0 | 146 / 3 / 0 |
| Dutch pass: match / close / mismatch | 138 / 11 / 0 | 146 / 3 / 0 |
| findings: wrong / unsure / style | 0 / 1 / 4 | 0 / 1 / 2 |
| DeepL-read | 4 of 5 | 2 of 3 |
| released by three-readers | 0 | 0 |

Owner sheet: `review/sentences-b1e-owner.csv`, 8 rows (8 ids, none in both languages). Write `OK` or the new text in
`decision`. The reasons and suggested texts are in `review/sentences-b1e-{tr,en}.findings.csv`.
Flagged ids, tr: balie, mixen, airfryer, bedriegen, uitlachen. En: stoer, knuffelen, hekel.
Against the writer's run: the same 6 rows, plus tr `bedriegen` and en `hekel` (both new readers chose another word; the
writer's own passes had matched the stored text).
**Recommended for all 8 rows: take the finding's suggested text** (the readers' word; of the 6 rows DeepL read it sides
with the readers on 3, gives a third wording on 2 and is nearer the stored text on 1, `uitlachen`; see below).

## Method (read this first)
- Range from the data: items 601 to 750 of the B1 list without the pilot ids, `verb-scannen` to `adj-somber` (150 words;
  149 rows, `noun-uitvaart` skipped as sensitive). Writer's notes: `review/sentences-b1e-writer-notes.md`.
- *2026-12-11, re-done independently.* The writer had no tool to start separate agents and wrote the fit check and the
  four blind passes in its own run (commit `b379a79`), which breaks ADR-012's independence. The PM then ran **four
  independent Sonnet blind passes**, one per sheet, each in an empty folder that held only its one sheet (tr Dutch pass,
  tr pivot pass, en Dutch pass, en pivot pass). Their outputs replaced the writer's in commit `2ec5e23`, before any
  comparison. A separate content-editor run (Opus) that wrote none of the rows did the **independent fit check** (new
  section in `review/sentences-b1e-fit-check.md`: 0 FIT, 6 WEAK in 5 rows, all replaced in the data) and this compare
  step. The writer's earlier passes are in the git history only.
- One certain fix by the writer, before its passes: tr `noun-jarige` ("şarkı söyleyip pasta yiyoruz"); both independent
  readers wrote the same verb forms.

## Patterns
- The word gloss carried into the sentence, and both readers chose another word (all 8 flagged rows, as in batches 3
  and 4). tr: `balie` ("danışma masası" where a key desk is "resepsiyon"), `mixen` ("mikserle karıştırmak" where soup is
  blended: "blenderdan geçirmek"), `airfryer` ("yağsız fritöz" plus "yağ kullanmadan" says "without oil" twice),
  `bedriegen` ("beni aldatmak" first reads as "cheats on me" in Turkish; both readers wrote "kandırmak"), `uitlachen`
  ("alay etmek" where laughing at someone who falls is "birine gülmek"). en: `stoer` ("tough" where "looks cool" is
  meant), `knuffelen` ("cuddle" where "hug" is natural after "I missed you"), `hekel` ("dislike" where "een hekel hebben
  aan" is "hate", "cannot stand"). If the owner takes a suggestion, the word gloss in `data/translations/{tr,en}.json`
  may need the same look (not touched here).
- Not flagged, the readers chose another word but the stored text is correct and as exact: tr kargoya vermek / göndermek
  (`verzenden`), hesaplı / uygun (`voordelig`), kitabevi / kitapçı, kıyafet / giysi (`kledingstuk`), bozulmaz / dayanır
  (`houdbaar`), acılı / acı (`pittig`), içki içmek / bir şeyler içmek (`borrel`), karamsar / kasvetli (`somber`; the
  stored word is the more natural one for a feeling), "internetten" kept in `uploaden` and `streamen`; en T-shirt / shirt
  (`shirt`, `katoen`: Dutch "shirt" is usually a T-shirt, the stored text is the more exact), nutrition / food
  (`voeding`), much loved / popular (`geliefd`), quarrel / argue (`ruziën`), dispatch / send, till / checkout, item /
  piece of clothing, astonishment / surprise.
- One reader only (row OK): tr `sieraad` (Dutch reader "mücevher alıyor", which can read as "buys"; the stored "hediye
  olarak" keeps "receives"), `plagen` (Dutch reader "dalga geçmek", harsher), `daten` (Dutch reader "flört etmek"),
  `spontaan` (Dutch reader "birden", suddenly), `hekel` (Dutch reader "nefret", stronger; the pivot reader matched the
  stored "hiç hoşlanmam"), `frustratie` (Dutch reader "hayal kırıklığı").
- English spelling is British throughout (colour, jumper, till, DIY store, neighbours); readers' American forms were not
  counted as differences.

## DeepL (advisory, ADR-015 and ADR-019)
No `DEEPL_API_KEY` was reachable in this run (no `.env` in the worktree or the app repository; the owner's
`linguagrid-content` checkout is off limits). The readings of the 6 rows the writer had flagged come from the writer's
mt-check run of the same day on the same Dutch sentences (`review/mt-check/2026-12-11-sentences-rows.csv`, git-ignored,
both languages). **tr `bedriegen` and en `hekel` have no DeepL reading** (the column says "not read"); both go to the
owner as under ADR-012. The PM can add them with `npm run mt-check -- --stage sentences --ids verb-bedriegen,noun-hekel`.
- tr: sides with the readers on `balie` (resepsiyondan); third wording on `mixen` ("karıştıracağım", no device) and
  `airfryer` ("hava fritözü", one "yağsız"); on `uitlachen` "dalga geçmeyin" (to mock), nearer to the stored "alay etmek".
- en: sides with the readers on both: `stoer` ("looks really cool"), `knuffelen` ("give you a hug").
- `three-readers -- --stage sentences` ran with `--dry-run` for both languages: 0 eligible, 0 released; held for `style`
  severity tr `balie`, `airfryer`, `bedriegen`, `uitlachen` and en `knuffelen`, `hekel`; held for a close class tr
  `mixen` and en `stoer`.

## Spot check (seed 20261211)
`review/sentences-b1e-{tr,en}-spot-check.md`: redrawn after this compare step (the result sheets changed), 20 initial and
30 extension ids per language from the OK rows (`--from-result`), each with its Dutch sentence and text. The tally asks
for 20 per language (`spot-check -- tally`: "draw"). Released ids (ADR-019): none.

## Questions for the owner (each with a recommendation)
### (a) Sensitive skip: `noun-uitvaart` (funeral)
Skipped under the reading the owner kept on 2026-12-11 (death of a person: `omkomen`, `verdrinken`; `overlijden` at A1).
**Recommended: keep it skipped.** The alternative is a neutral sentence such as "De uitvaart is op vrijdag" (written in
batch 6 if wanted).

### (b) Touchy words written with a neutral sentence (11); name any to drop
`pesten` (a school rule), `bedriegen` (not telling the truth), `haat` (no love any more), `kwetsen` (words), `gemeen`
(laughing at children), `uitlachen` (when I fall), `vijandig` (a meeting), `tatoeage`, `flirten`, `daten`, `adopteren`.
None names a victim. `uitlachen` and `bedriegen` are also on the owner sheet for their tr wording. **Recommended: keep
all 11**, as the owner kept every such word in batches 2 to 4.

### (c) `cloze: false`
No candidate: every frame has a clean set after both fit checks. `adj-geliefd` now has two borrowed adjectives
(`onbeperkt`, `houdbaar`): clean but easy. **Recommended: none.**

### (d) Same-kind distractor sets kept against a stated fact
In-law and generation definitions (`kleinzoon`, `schoonzoon`, `schoonvader`, `schoonmoeder`), age frames (`kleuter`,
`puber`, `peuter`, `grootouder`), `plagen` (`pesten` after "hij is niet gemeen"), `romantisch` (`somber`, `vijandig`,
`gemeen` after "hij geeft haar rozen") and the shop pair `boekhandel` / `bouwmarkt` (a dictionary; paint and wood). Both
fit checks left them OK. **Recommended: keep them**, as the owner ruled for batch 4's same-kind sets on 2026-12-11.

## Owner time
About 20 minutes: 8 decision rows (about 5), 40 spot-check rows (20 per language, about 12) and the four questions
(about 3).

## Owner decisions (2026-12-11)
Owner 2026-12-11 22:00 via coordinator: "ikisi de onay" (all proposed decisions accepted; the second item of that answer,
three word-gloss changes, is handled outside this task).
- Owner sheet: each `decision` holds the finding's suggested text (tr 5, en 3); imported with `import-review` (corrected
  tr 5, en 3, pending 0), then `import-roundtrip` accepted tr 144 and en 146 (human rows overwritten: 0).
- Spot check (seed 20261211): the 20 tr and 20 en ids accepted, 0 errors (tallied).
- (a) `noun-uitvaart` stays skipped. (b) All 11 touchy words kept as written. (c) No `cloze: false`. (d) The same-kind
  distractor sets stay as both fit checks left them.
- Follow-up outside this task: the word glosses of `balie`, `mixen`, `airfryer`, `bedriegen`, `uitlachen` (tr) and
  `stoer`, `knuffelen`, `hekel` (en) may need the same look (`data/translations/`, not touched here).
