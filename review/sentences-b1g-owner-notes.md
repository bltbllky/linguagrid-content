# T-483g B1 batch 7: compare step and owner notes (164 rows, tr and en)

Date 2026-12-12. No `reviewed` flag was set; neither `import-review` nor `import-roundtrip` has run.

| | tr | en |
|---|---|---|
| written | 164 | 164 |
| accepted by both blind passes (OK) | 163 | 161 |
| flagged (owner) | 1 | 3 |
| pivot pass: match / close / mismatch | 162 / 2 / 0 | 161 / 3 / 0 |
| Dutch pass: match / close / mismatch | 161 / 3 / 0 | 161 / 3 / 0 |
| findings: wrong / unsure / style | 0 / 0 / 1 | 0 / 1 / 2 |
| DeepL-read | 0 of 1 (no key) | 0 of 3 (no key) |
| released by three-readers | 0 | 0 |

Owner sheet: `review/sentences-b1g-owner.csv`, 4 rows (1 tr, 3 en). Each row has a `recommended` column; write `OK`, the
recommended text or your own text in `decision`. The reasons are in `review/sentences-b1g-tr.findings.csv` and
`review/sentences-b1g-en.findings.csv`.
Flagged ids, tr: soepel. En: profiteren, vastzitten, losmaken.
**Recommended: take the `recommended` column as it stands** (3 rows take the readers' word, `vastzitten` keeps the stored
text, `OK`).

## Method (read this first)
- Range from the data: items 901 to 1,064 of the B1 list without the pilot ids, `noun-trofee` to `verb-tegenvallen` (164
  words, the rest of the B1 pool, 164 rows, none skipped). Writer's notes: `review/sentences-b1g-writer-notes.md`.
- **Two editors.** The writer (content-editor run 1) wrote the rows, the tr and en texts and the four blind sheets, and
  nothing after them. A second content-editor run (Opus) that wrote none of the rows did the **independent fit check**
  (`review/sentences-b1g-fit-check.md`, commit `dfe3dae`: 0 FIT, 8 WEAK in 6 rows replaced, en `netjes` and `vastzitten`
  reworded, tr pivot sheet re-exported) before the passes, and a second-editor run (Opus) did this compare step, the
  owner sheet and the spot-check draws.
- **Four independent Sonnet blind passes**, run by the PM on the final sheets, one per sheet, each in an empty folder
  that held only its one sheet (tr Dutch pass, tr pivot pass, en Dutch pass, en pivot pass). No pass saw the stored text
  under test or another pass's output. Their outputs (164 rows each; ids, order, Dutch sentences and the pivot column
  checked against `review/sentences-b1g-ids.txt`, `data/sentences/sentences.json` and the stored texts) were committed
  unchanged in `b4a2fed` before any comparison.
- Classes are by meaning: `match` = same meaning (another synonym or word order counts as match), `close` = the key
  word shifts the sense or register, `mismatch` = another sense. Verdict `FLAG` for any mismatch or close in both passes
  (README "After the passes"). No fix was applied to the data in this step.

## Patterns
- Both readers left the stored word (3 rows, the stored word is a near sense): tr `soepel` ("kıvrak", nimble, for a
  dancer's suppleness; both readers "esnek", and en "supple" matched in both en passes), en `profiteren` ("benefit from"
  the nice weather reads like a report; both readers "take advantage of"), en `losmaken` ("loosen" a knot, where
  "losmaken" is to untie it; both readers "undo", and tr "çözer misin" is untie too). If the owner takes them, the word
  glosses of `soepel` (tr) and `losmaken` (en) in `data/translations/` may need the same look (not touched here).
- en `vastzitten`: flagged for the class only. Both readers wrote "the bus stays stuck", the word-for-word reading of
  "blijft"; "blijft vastzitten" is the event (gets stuck), as the tr text "sıkışıp kalıyor" says and the fit check
  decided. Keep it.
- Not flagged, the readers chose another word but the stored text is correct and as exact (both readers): tr `fris`
  ("hava çok temiz", the set phrase "temiz hava" for fresh air; readers "ferah"), `speelfilm` ("sinema filmi"; readers
  "uzun metrajlı film", which with "uzun" gives "uzun bir uzun metrajlı"), `cruciaal` ("çok kritik"; readers the
  weaker "çok önemli"), `spectaculair` ("göz alıcı"; readers "muhteşem"), `schudden` ("sallamak"; readers "çalkalamak",
  the label word, both used for a bottle), `bewaken` ("korumak"; readers "beklemek", the guard-dog idiom), `weggeven`
  ("bedavaya vermek"; readers plain "vermek"), `tegenvallen` ("beklediğimden kötü geçmez"; readers "hayal kırıklığı
  yaratmaz", same meaning), `elegant` ("zarif" / "şık"), `krap` ("sıkışık" / "dar"), `schattig` ("şirin" / "tatlı"),
  `ouderwets` ("eski moda" / "eski usul"); en `heftig` ("fierce" / "violent"), `passend` ("fitting" / "suitable"),
  `gaaf` ("awesome" / "cool"), `glijden` ("slide" / "glide"), `uitkiezen` ("pick out" / "choose").
- One reader only (row OK): tr `informeel` (pivot reader "samimi", warm rather than informal), `nauwkeurig` (Dutch reader
  "dikkatli", careful rather than exact), `vlot` (Dutch reader "akıcı", the gloss calqued onto a journey).
- The passes' unsure rows were all read with care: `meevallen` (all four readings say "better or easier than
  expected"), `gaaf`, `vasthouden` ("sıkıca tutmak" / "hold tightly", all match), `checken` ("kontrol etmek" / "göz
  atmak"), `slap` ("açık çay" in both tr readings, "weak" in both en readings), `bewaken` (above), `vernielen`
  ("tahrip etmek"; pivot reader "yıkıp harap etmek"; en "wreck" / "destroy"). None is flagged.
- `oma` and `opa`: the stored "büyükanne" and "dede" let the reader choose no side of the family; readers' "anneanne"
  and "büyükbaba" were not counted as differences. English spelling is British throughout (theatre, colour, till, flat,
  biscuits, grandad); readers' American forms ("cookies", "apartment", "checkout", "grandpa") were not counted.

## DeepL (advisory, ADR-015 and ADR-019)
**DeepL not read.** No `DEEPL_API_KEY` is available in this worktree (no `.env`), and the owner's `linguagrid-content`
checkout is off limits, so `mt-check` was not run. The `deepl_advisory` column says "DeepL not read" on all 4 rows; they
go to the owner as under ADR-012. The PM can add the readings with
`npm run mt-check -- --stage sentences --ids adj-soepel,verb-profiteren,verb-vastzitten,verb-losmaken`
and re-run `three-readers`; none of the 4 could be released anyway (below).
- `three-readers -- --stage sentences --dry-run` ran for both languages on the result sheets as they are (no scratch
  copy was needed this time) with a header-only DeepL file outside the repo: tr 0 eligible, 0 released, held for `style`
  severity `soepel`; en 0 eligible, 0 released, held for `style` severity `profiteren`, `losmaken` and for a close class
  `vastzitten`.

## Spot check (seed 20261212)
`review/sentences-b1g-{tr,en}-spot-check.md`: 20 initial and 30 extension ids per language from the OK rows
(`--from-result`), each with its Dutch sentence and text. Seed = the draw date, 20261212, as batches 5 and 6. The tally
asks for 20 per language (`spot-check -- tally`: "draw"). Released ids (ADR-019): none.

## Questions for the owner (each with a recommendation)
### (a) Sensitive skips
None. The range has no word of the kind rule 10 names or of the readings the owner kept (serious illness, death of a
person, terror, abuse); `tragisch` is written about the story of a film, not about a death. **Recommended: no skip.**

### (b) Touchy words written with a neutral sentence (7); name any to drop
`gokken` (he does not want to gamble with his money), `verraden` (a good friend will not give away a secret),
`vernielen` (a storm can wreck the roof, not vandalism), `betrappen` (the police try to catch the thief in the act),
`achtervolgen` (the police chase the thief's car), `onveilig` (a park in the dark), `tragisch` (the story of a film).
None names a victim or a group; none is on the owner sheet. **Recommended: keep all 7**, as the owner kept every such
word in batches 2 to 6.

### (c) `cloze: false`
No candidate: every frame has a clean set after the fit check. **Recommended: none.**

### (d) Same-kind distractor sets kept against a stated fact
`skiën` (`zeilen`, `juichen` after "in de winter ... in de bergen"; the fit check replaced `breien`), `kamperen` (`skiën`
after "in de zomer ... met een tent"), `atletiek` (`fotografie` after "loopt heel snel"). The fit check left them OK.
**Recommended: keep them**, as the owner ruled for batches 4 to 6.

## Coverage (T-483g criterion, all seven batches)
Every one of the 1,164 B1 words now has a sentence row or a listed reason: 1,147 rows (100 pilot, 1,047 in batches 1 to
7) and 17 skipped as sensitive (batches 2, 3 and 5); counted from `data/words-own.json` and `data/sentences/` on this
branch. But the 100 pilot rows have no tr or en text. So if every row of this batch is accepted, B1 words with a
reviewed sentence and tr and en texts reach **at most 1,047 of 1,164 (89.9%)**, below the 95% release floor (1,106
words). The 100 pilot rows (task T-563, merged plan #852) still need tr and en texts and the round trip before T-486;
at least 59 of them must pass to reach the floor.

## Owner time
About 15 minutes: 4 decision rows (about 3), 40 spot-check rows (20 per language, about 10) and the four questions
(about 2).

## Owner decisions (2026-12-12)
Owner 2026-12-12 11:40 via coordinator: "Onay" (the PM's recommendation for batch 7 accepted).
- Owner sheet: `decision` = the `recommended` text for 3 rows (tr `soepel` "kıvrak" -> "esnek"; en `profiteren` "benefit
  from" -> "take advantage of"; en `losmaken` "loosen" -> "undo") and `OK` for en `vastzitten` (stored text kept);
  imported with `import-review` (tr: ok 0, corrected 1, pending 0; en: ok 1, corrected 2, pending 0), then
  `import-roundtrip` accepted tr 163 and en 161 (human rows overwritten: 0).
- Spot check (seed 20261212): the 20 tr and 20 en ids accepted, 0 errors (tallied).
- (a) No sensitive skip. (b) All 7 touchy words kept as written. (c) No `cloze: false`. (d) The same-kind distractor sets
  stay as the fit check left them.
- Follow-up outside this task: the word glosses of `soepel` (tr) and `losmaken` (en) in `data/translations/` may need the
  same look (not touched here). B1 stays below the 95% release floor until the pilot rows are done (T-563).
