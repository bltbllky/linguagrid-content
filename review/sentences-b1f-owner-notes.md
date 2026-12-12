# T-483f B1 batch 6: compare step and owner notes (150 rows, tr and en)

Date 2026-12-11. No `reviewed` flag was set; neither `import-review` nor `import-roundtrip` has run.

| | tr | en |
|---|---|---|
| written | 150 | 150 |
| accepted by both blind passes (OK) | 144 | 150 |
| flagged (owner) | 6 | 0 |
| pivot pass: match / close / mismatch | 143 / 7 / 0 | 149 / 1 / 0 |
| Dutch pass: match / close / mismatch | 137 / 12 / 1 | 148 / 2 / 0 |
| findings: wrong / unsure / style | 0 / 2 / 4 | 0 / 0 / 0 |
| DeepL-read | 0 of 6 (no key) | none flagged |
| released by three-readers | 0 | 0 |

Owner sheet: `review/sentences-b1f-owner.csv`, 6 rows (all tr). Each row has a `recommended` column; write `OK`, the
recommended text or your own text in `decision`. The reasons are in `review/sentences-b1f-tr.findings.csv`;
`review/sentences-b1f-en.findings.csv` is empty (header only).
Flagged ids, tr: fanatiek, asociaal, beledigen, uitwisselen, zang, juichen. En: none.
**Recommended: take the `recommended` column as it stands** (5 rows take the readers' word, `asociaal` keeps the stored
text, `OK`).

## Method (read this first)
- Range from the data: items 751 to 900 of the B1 list without the pilot ids, `noun-eenzaamheid` to `noun-komedie` (150
  words, 150 rows, none skipped). Writer's notes: `review/sentences-b1f-writer-notes.md`.
- **Two editors.** The writer (content-editor run 1) wrote the rows, the tr and en texts and the four blind sheets, and
  nothing after them. A second content-editor run (Opus) that wrote none of the rows did the **independent fit check**
  (`review/sentences-b1f-fit-check.md`, commit `352e2a0`: 1 FIT, 3 WEAK in 3 rows replaced, tr `omschrijving` reworded,
  en pivot sheet re-exported) before the passes, and a second-editor run (Opus) did this compare step, the owner sheet
  and the spot-check draws.
- **Four independent Sonnet blind passes**, run by the PM on the final sheets, one per sheet, each in an empty folder
  that held only its one sheet (tr Dutch pass, tr pivot pass, en Dutch pass, en pivot pass). No pass saw the stored text
  under test or another pass's output. Their outputs (150 rows each, ids, order and Dutch sentences checked against the
  sheets and `data/sentences/sentences.json`) were committed unchanged in `ae34ec0` before any comparison.
- Classes are by meaning: `match` = same meaning (another synonym or word order counts as match), `close` = the key
  word shifts the sense or register, `mismatch` = another sense. Verdict `FLAG` for any mismatch or close in both passes
  (README "After the passes"). No fix was applied to the data in this step.

## Patterns
- tr, both readers left the stored word (5 rows, all the writer's gloss carried into the sentence, as in batches 3 to 5):
  `fanatiek` ("fanatik" reads as a zealot in Turkish; readers "tutkulu", "hırslı"), `beledigen` ("hakaret etmek", a
  deliberate insult, is heavy after "I did not want to ... with that joke"; readers "incitmek", "gücendirmek"),
  `uitwisselen` ("numaralarımızı değişelim" can read as "let us change our numbers"; readers "paylaşalım", "değiş tokuş
  edelim"), `zang` ("şarkı dersi" where the term is "şan dersi"; both readers), `juichen` ("tezahürat" is supporters'
  chanting; both readers "sevinç çığlıkları atıyor"). If the owner takes them, the word glosses of `fanatiek`,
  `beledigen` and `juichen` in `data/translations/tr.json` may need the same look (not touched here).
- tr `asociaal`: flagged for a sense doubt only. The Dutch reader wrote "asosyalce", the false friend "unsociable", which
  the writer ruled out; the pivot reader wrote the clinical "toplum karşıtı bir davranış". The stored "görgüsüzlük" is
  the B1 sense (inconsiderate). Keep it.
- Not flagged, the readers chose another word but the stored text is correct and as exact (both readers): tr `oordeel`
  (stored "görüş" for an opinion of a film; readers "yargı", the gloss, which sounds legal), `compromis` ("orta yol" /
  "uzlaşma"), `zeuren` ("mızmızlanmak" fits a child; readers "dırdır etmek", nagging), `irriteren` ("sinirlendirmek" /
  "rahatsız etmek"), `loyaal` ("kulübünün yanında" / "kulübünde kalıyor"), `zeilen` ("yelken açmak" / "yelken
  yapmak"), `omschrijving` ("anlat" / "tarif et"; the fit check moved away from "tarif" on purpose), `compliment`
  ("ceket" / "mont" for `jas`, not the target word); en `zwijgen` ("keep silent" / "be quiet").
- One reader only (row OK): tr `verward` (Dutch reader "şaşkın"), `nuchter` ("gerçekçi"; pivot reader "mantıklı",
  near the stored "aklı başında"), `relevant` (pivot reader "geçerli"), `ironisch` ("alaycı"), `namiddag` ("öğleden
  sonra"; stored "ikindi vakti" is the gloss), `kroeg` ("meyhane"; pivot reader "birahane", the gloss; stored "bar" is
  the everyday word and matches `gezelligheid`'s "barın"), `hoofdpersoon` ("başrol"), `etmaal` (the Dutch reader left
  "etmal" untranslated; the pivot reader matched "bir gün gece gündüz"); en `beledigen` (Dutch reader "offend"),
  `oordeel` ("opinion"), `sprookje` (the pivot reader dropped "aloud", following the tr text "okuyor").
- The passes' unsure rows were all read with care: `etmaal`, `doordeweeks`, `namiddag`, `zang`, `beoefenen`,
  `onterecht`, `gerust`, `mentaliteit`, `sympathiek`, `nuchter`, `kroeg`, `juichen`, `asociaal`, `oordeel`,
  `gezelligheid`. Only `zang`, `juichen` and `asociaal` are flagged; the rest matched in both passes or in one.
- English spelling is British throughout (colours, criticise, sceptical, neighbours, jumper, grandad, practise); the
  readers' American forms ("sweater", "anymore") were not counted as differences.

## DeepL (advisory, ADR-015 and ADR-019)
**DeepL not read.** No `DEEPL_API_KEY` is available in this worktree (no `.env`), and the owner's `linguagrid-content`
checkout is off limits, so `mt-check` was not run. The `deepl_advisory` column says "DeepL not read" on all 6 rows; they
go to the owner as under ADR-012. The PM can add the readings with
`npm run mt-check -- --stage sentences --ids adj-fanatiek,adj-asociaal,verb-beledigen,verb-uitwisselen,noun-zang,verb-juichen`
and re-run `three-readers`; none of the 6 could be released anyway (below).
- `three-readers -- --stage sentences --dry-run` ran for both languages with a header-only DeepL file: tr 0 eligible,
  0 released, held for `style` severity `fanatiek`, `beledigen`, `zang`, `juichen` and for a close class `asociaal`,
  `uitwisselen`; en 0 held, 0 released.

## Spot check (seed 20261211)
`review/sentences-b1f-{tr,en}-spot-check.md`: 20 initial and 30 extension ids per language from the OK rows
(`--from-result`), each with its Dutch sentence and text. Seed = the draw date, 20261211, as batch 5. The tally asks for
20 per language (`spot-check -- tally`: "draw"). Released ids (ADR-019): none.

## Questions for the owner (each with a recommendation)
### (a) Sensitive skips
None. The range has no word of the kind rule 10 names or of the readings the owner kept (serious illness, death of a
person, terror, abuse); `eenzaamheid` is written about old people, not about a death. **Recommended: no skip.**

### (b) Touchy words written with a neutral sentence (9); name any to drop
`leugenaar` (he often lies), `wreed` (hurting an animal is cruel), `beledigen` (a joke, "I did not want to"),
`schelden` (so angry he started swearing), `asociaal` (loud music at midnight), `kroeg` (the pub after work), `woede`
(throws a glass), `jaloezie` (a new bike), `schaamte` (red face). None names a victim or a group. `beledigen` and
`asociaal` are also on the owner sheet for their tr wording. **Recommended: keep all 9**, as the owner kept every such
word in batches 2 to 5.

### (c) `cloze: false`
No candidate: every frame has a clean set after the fit check. **Recommended: none.**

### (d) Same-kind distractor sets kept against a stated fact
`etmaal` (`halfjaar`, `kalenderjaar` after "twee keer twaalf uur"), `kalenderjaar`, `halfjaar`; personality rows where
the frame states a behaviour (`braaf`, `nuchter`, `optimistisch`, `tolerant`); `opluchting` (after "ik ben geslaagd");
`amateur` (`gids`, `wielrenner`, `sponsor` after "niet voor geld"). The fit check left them OK. **Recommended: keep
them**, as the owner ruled for batches 4 and 5 on 2026-12-11.

## Owner time
About 18 minutes: 6 decision rows (about 4), 40 spot-check rows (20 per language, about 12) and the four questions
(about 2).

## Owner decisions (2026-12-12)
Owner 2026-12-12 06:40 via coordinator: "1- Onay" (the PM's recommendation for batch 6 accepted; the other items of that
answer are handled outside this task).
- Owner sheet: `decision` = the `recommended` text for the 5 tr rows (`fanatiek` "çok tutkulu", `beledigen`
  "gücendirmek", `uitwisselen` "paylaşalım", `zang` "şan ve piyano dersi", `juichen` "sevinç çığlıkları atıyor") and `OK`
  for `asociaal` (stored text kept); imported with `import-review` (tr: ok 1, corrected 5, pending 0; en: no rows), then
  `import-roundtrip` accepted tr 144 and en 150 (human rows overwritten: 0).
- Spot check (seed 20261211): the 20 tr and 20 en ids accepted, 0 errors (tallied).
- (a) No sensitive skip. (b) All 9 touchy words kept as written. (c) No `cloze: false`. (d) The same-kind distractor sets
  stay as the fit check left them.
- Follow-up outside this task: the word glosses of `fanatiek`, `beledigen` and `juichen` in `data/translations/tr.json`
  may need the same look (not touched here).
