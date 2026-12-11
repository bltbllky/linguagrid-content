# T-483e B1 batch 5: compare step and owner notes (149 rows, tr and en)

Date 2026-12-11. No `reviewed` flag was set; neither `import-review` nor `import-roundtrip` has run.

| | tr | en |
|---|---|---|
| written | 149 | 149 |
| accepted by both blind passes (OK) | 145 | 147 |
| flagged (owner) | 4 | 2 |
| pivot pass: match / close / mismatch | 145 / 4 / 0 | 147 / 2 / 0 |
| Dutch pass: match / close / mismatch | 141 / 8 / 0 | 143 / 6 / 0 |
| findings: wrong / unsure / style | 0 / 1 / 3 | 0 / 1 / 1 |
| DeepL-read | 4 | 2 |
| released by three-readers | 0 | 0 |

Owner sheet: `review/sentences-b1e-owner.csv`, 6 rows (6 ids, none in both languages). Write `OK` or the new text in
`decision`. The reasons and suggested texts are in `review/sentences-b1e-{tr,en}.findings.csv`.
Flagged ids, tr: balie, mixen, airfryer, uitlachen. En: stoer, knuffelen.
**Recommended for all 6 rows: take the finding's suggested text** (the readers' word; DeepL agrees on 4 of 6 and gives a
third wording on the other 2, see below).

## Method (read this first)
- Range from the data: items 601 to 750 of the B1 list without the pilot ids, `verb-scannen` to `adj-somber` (150 words;
  149 rows, `noun-uitvaart` skipped as sensitive). Writer's notes: `review/sentences-b1e-writer-notes.md`.
- **Not independent.** This run had no tool to start separate agents. The fit check (`review/sentences-b1e-fit-check.md`)
  and the four blind passes were done by the writer in the same run, each pass written from its own sheet only and
  committed (`b379a79`) before the compare step. A reader who wrote the texts carries them in memory, so "accepted by
  both passes" here is weaker than in batches 1 to 4. One trace of that: the tr Dutch pass first held a line for
  `afrekenen`, a pilot word that was in an early draft and is not in the sheet (found by the line count, removed before
  the output was written).
- One certain fix was applied to the data after the passes, before the compare step: tr `noun-jarige` mixed two persons
  ("şarkı söylüyor ve pasta yiyoruz"); now "şarkı söyleyip pasta yiyoruz" (the tr pivot reading word for word).

## Patterns
- The word gloss carried into the sentence, and both readers chose another word (all 6 flagged rows, as in batches 3 and
  4). tr: `balie` ("danışma masası" where a hotel key desk is "resepsiyon"), `mixen` ("mikserle karıştırmak" where soup
  is blended: "blenderdan geçirmek"), `airfryer` ("yağsız fritöz" plus "yağ kullanmadan" says "without oil" twice),
  `uitlachen` ("alay etmek" where laughing at someone who falls is "birine gülmek"). en: `stoer` ("tough" where "looks
  cool" is meant), `knuffelen` ("cuddle" where "hug" is natural after "I missed you"). If the owner takes a suggestion,
  the word gloss in `data/translations/{tr,en}.json` may need the same look (not touched here).
- Not flagged, the readers chose another word but the stored text is correct and as exact: tr kargoya vermek / göndermek
  (`verzenden`), hesaplı / uygun (`voordelig`), kitabevi / kitapçı, kıyafet / giysi (`kledingstuk`), hoş geldin demek /
  karşılamak (`verwelkomen`), bozulmaz / dayanır (`houdbaar`), acılı / acı (`pittig`), "internetten film izlemek"
  (`streamen`; both readers dropped "internetten", which carries the stream sense); en front desk / reception desk,
  nutrition / eating, food (`voeding`), luxurious / luxury, item / piece of clothing.
- One reader only (row OK): tr `sieraad` (Dutch reader "takı alıyor", which can read as "buys"; the stored "hediye
  olarak" keeps "receives"), `vrijblijvend` (Dutch reader "ücretsiz", free of charge, a different sense; the stored text
  is right), `hekel` (Dutch reader "nefret", stronger), `frustratie` (Dutch reader "hayal kırıklığı"); en `shirt` (Dutch
  reader "shirt" for the T-shirt), `ketting` ("chain"), `kleuter` (Dutch reader "toddler", which is `peuter`; the stored
  "preschooler" is right), `hekel` ("hate").
- English spelling is British throughout (colour, jumper, till, DIY store, neighbours); readers' American forms (line,
  checkout, couch, movie) were not counted as differences.

## DeepL (advisory, ADR-015 and ADR-019)
Run: `npm run mt-check -- --stage sentences --ids <6 flagged ids>` (238 characters per language; the report
`review/mt-check/2026-12-11-sentences-rows.csv` is git-ignored; the readings are in the owner sheet column
`deepl_advisory`, only the flagged language's reading per row).
- tr: sides with the readers on `balie` (resepsiyondan); third wording on `mixen` ("karıştıracağım", no device) and
  `airfryer` ("hava fritözü", one "yağsız"); on `uitlachen` "dalga geçmeyin" (to mock), nearer to the stored "alay etmek".
- en: sides with the readers on both: `stoer` ("looks really cool"), `knuffelen` ("give you a hug").
- `three-readers -- --stage sentences` (T-551/T-552) ran with `--dry-run` for both languages: 0 eligible, 0 released;
  held for `style` severity tr `balie`, `airfryer`, `uitlachen` and en `knuffelen`, held for a close class tr `mixen`
  and en `stoer`. The result sheets keep the README's four columns.

## Spot check (seed 20261211)
`review/sentences-b1e-{tr,en}-spot-check.md`: 20 initial and 30 extension ids per language, drawn from the OK rows of
the result sheets (`--from-result`), each with its Dutch sentence and text so they can be read in place. The tally asks
for 20 per language (`spot-check -- tally`: "draw"). Released ids (ADR-019): none.

## Questions for the owner (each with a recommendation)
### (a) Sensitive skip: `noun-uitvaart` (funeral)
Skipped under the reading the owner kept on 2026-12-11 (death of a person: `omkomen`, `verdrinken`; `overlijden` at A1).
**Recommended: keep it skipped.** The alternative is a neutral sentence such as "De uitvaart is op vrijdag" (written in
batch 6 if wanted).

### (b) Touchy words written with a neutral sentence (11); name any to drop
`pesten` (a school rule), `bedriegen` (not telling the truth), `haat` (no love any more), `kwetsen` (words), `gemeen`
(laughing at children), `uitlachen` (when I fall), `vijandig` (a meeting), `tatoeage`, `flirten`, `daten`, `adopteren`.
None names a victim; none is on the owner sheet except `uitlachen` (for its wording). **Recommended: keep all 11**, as
the owner kept every such word in batches 2 to 4.

### (c) `cloze: false`
No candidate in this batch: every frame has a clean set after the fit check. **Recommended: none.**

### (d) Same-kind distractor sets kept against a stated fact
In-law and generation definitions (`kleinzoon`, `schoonzoon`, `schoonvader`, `schoonmoeder`), age frames (`kleuter`,
`puber`, `peuter`), `plagen` (`pesten` after "hij is niet gemeen") and `romantisch` (`somber`, `vijandig`, `gemeen` after
"hij geeft haar rozen"). **Recommended: keep them**, as the owner ruled for batch 4's same-kind sets on 2026-12-11.

### (e) The method deviation (for the PM, then the owner)
The fit check and the blind passes were not independent (see "Method"). **Recommended: before the import, the PM has
the four blind passes and the fit check re-run by independent Sonnet agents** (the README gives the instruction; about
150 rows each, a small job); the compare step and the owner sheet are then redone, and this sheet replaced if it changes.
The alternative is to accept this run as is and read more than 20 spot-check rows per language (the 50 that are drawn).

## Owner time
About 20 minutes: 6 decision rows (about 4), 40 spot-check rows (20 per language, about 12) and the five questions
(about 4). If (e) is answered with "accept as is and read 50 per language", add about 15 minutes.
