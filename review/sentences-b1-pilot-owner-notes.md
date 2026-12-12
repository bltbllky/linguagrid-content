# T-563 B1 pilot rows: compare step and owner notes (100 rows, tr and en)

Date 2026-12-12. No `reviewed` flag was set; neither `import-review` nor `import-roundtrip` has run.

| | tr | en |
|---|---|---|
| written | 100 | 100 |
| accepted by both blind passes (OK) | 99 | 99 |
| flagged (owner) | 1 | 1 |
| pivot pass: match / close / mismatch | 99 / 1 / 0 | 99 / 1 / 0 |
| Dutch pass: match / close / mismatch | 98 / 2 / 0 | 98 / 2 / 0 |
| findings: wrong / unsure / style | 0 / 1 / 0 | 0 / 1 / 0 |
| DeepL-read | 0 of 1 (no key) | 0 of 1 (no key) |
| released by three-readers | 0 | 0 |

Owner sheet: `review/sentences-b1-pilot-owner.csv`, 2 rows (1 tr, 1 en). Each row has a `recommended` column; write `OK`,
the recommended text or your own text in `decision`. The reasons are in `review/sentences-b1-pilot-tr.findings.csv` and
`review/sentences-b1-pilot-en.findings.csv`.
Flagged ids, tr: emmer. En: discussiëren.
**Recommended: take the `recommended` column as it stands** (tr `emmer` takes the readers' "sıcak su"; en
`discussiëren` keeps the stored text, `OK`).

## Method (read this first)
- Range: the 100 rows of the T-482 B1 pilot that had no tr and no en text (`review/sentences-b1-pilot-ids.txt`,
  `noun-mand` to `adj-eenmalig`, 59 nouns, 24 verbs, 17 adjectives, 5 `cloze: false`), none skipped.
- **Writer and second editor.** The writer (content-editor run 1) wrote the tr and en texts, three pilot-row rewrites
  (`kers`, `deksel`, `tanken`) and the four blind sheets, and nothing after them
  (`review/sentences-b1-pilot-writer-notes.md`). A second content-editor run (Opus) that wrote none of the texts did the
  **independent fit check** (`review/sentences-b1-pilot-fit-check.md`, commit `860439c`: 0 FIT, 1 WEAK distractor
  replaced, `regenbui` Dutch rewritten, tr `spier` and `tanken` reworded, four sheets re-exported) before the passes. A
  second-editor run (Opus) that wrote none of the texts did this compare step, the owner sheet and the spot-check draws.
- **Four independent Sonnet blind passes**, run by the PM on the final sheets, one per sheet, each in an empty folder that
  held only its one sheet (tr Dutch pass, tr pivot pass, en Dutch pass, en pivot pass). No pass saw the stored text under
  test or another pass's output. Their outputs (100 rows each; ids and order checked by the PM; the pivot columns checked
  here against the stored texts, all 100 equal) were committed in `75867fa` before any comparison.
- **Format repair (disclosed by the PM).** In the two Turkish outputs, an unquoted comma inside the Turkish text (for
  example "O, arkadaşı için ...") split the text into two CSV fields: 4 rows of the tr Dutch pass (`toespraak`,
  `buitenlander`, `misverstand`, `ontevreden`) and 2 rows of the tr pivot pass (`buitenlander`, `misverstand`). The PM
  rejoined the extra fields with a comma and re-wrote both files with every field quoted; the text of the passes is
  unchanged. The repaired files are the ones committed; the untouched originals were not committed.
- Classes are by meaning: `match` = same meaning (another synonym, word order or tense counts as match), `close` = the
  key word shifts the sense or register, `mismatch` = another sense. Verdict `FLAG` for any mismatch or close in both
  passes (README "After the passes"). No fix was applied to the data in this step.

## Patterns
- Both readers left the stored word (2 rows, flagged): tr `emmer` ("ılık su", lukewarm, for Dutch "warm water"; both
  readers "sıcak su", and the list itself glosses `adj-lauw` as "ılık" and `adj-warm` as "sıcak"); en `discussiëren`
  ("have a discussion about"; both readers "argue about"). For `discussiëren` the stored text is the better one: "argue"
  is the en gloss of `verb-argumenteren` and adds the quarrel of `verb-ruziën`, while the word's gloss is "to debate".
- Not flagged, the readers chose another word but the stored text is correct and as exact (both readers): tr `laars`
  ("çizme", the word gloss, rain boots; readers "bot"), `router` ("modem", the word gloss and the everyday Turkish name
  of the home box; readers the loanword "router"), `pretpark` ("eğlence parkı" / "lunapark"), `kopie` ("kopyasını
  çıkarıyorum", the key-copy idiom; readers "yaptırıyorum", have it made, a world-knowledge addition), `vegen` (initial
  "Daha ... süpürmem gerekiyor", colloquial "still"; readers "hâlâ"), `spier` (readers the literal "her kasım", which the
  fit check replaced with the idiom "bütün kaslarım"), `oneerlijk` ("hiç adil değil" / "çok adaletsiz"), `deksel`
  ("kapağını kapat" / "kapağı üstüne koy"), `bezichtigen` ("gezip görmek" / "görmek"); en `navigatie` ("sat nav" /
  "navigation system"), `tanken` ("get petrol" / "fill up with petrol"), `schuin` ("at an angle" / "slanted"),
  `pretpark` ("theme park" / "amusement park"), `printer` ("out of paper" / "has no paper"), `eenmalig` ("a one-off" /
  "one-time only", "a one-time offer").
- One reader only (row OK): `alleenstaand` in both languages. The Dutch readers wrote "bekâr" and "single"; the pivot
  readers kept "yalnız yaşıyor" and "lives alone" (en pivot: "is single and lives alone"). The stored texts follow the word
  glosses ("yalnız yaşayan", "single (living alone)") and describe the same person; class `close` in the Dutch pass only.
- The passes' unsure rows were all read with care: `alleenstaand` (above), `eenmalig` (all four readings say one-time),
  `aanbieding` ("kampanya" in all tr readings, "special offer" in all en readings), `kers` (all match the plural),
  `pannenkoek` ("krep" and "pancake" in all readings), `kopie` (above), `heup` ("kalça" / "hip", all match), `zwager`
  (tr "eniştem" in both readers; "kayınbiraderim" would also have counted as a match, per the writer's notes; en
  "brother-in-law"), `emmer` (flagged, above), `vegen` (above). Only `emmer` is flagged.
- Not counted as differences: en tense (the readers' simple present for the stored "is ...ing"), the readers' "cross the
  street" and "wifi" against the batch convention ("cross the road", "Wi-Fi"), "Kız kardeşim" / "Ablam" for `zus`, a reader's
  added subject "O," in Turkish, and the tr Dutch reader's typo "Gazeye" for "Gazeteye" (`abonnement`).

## DeepL (advisory, ADR-015 and ADR-019)
**DeepL not read.** No `DEEPL_API_KEY` is available in this worktree (no `.env`), and the owner's `linguagrid-content`
checkout is off limits, so `mt-check` was not run. The `deepl_advisory` column says "DeepL not read" on both rows; they
go to the owner as under ADR-012. The PM can add the readings with
`npm run mt-check -- --stage sentences --ids noun-emmer,verb-discussiëren`
and re-run `three-readers`; neither row could be released anyway (both are held for a close class in both passes).
- `three-readers -- --stage sentences --dry-run` ran for both languages on the result sheets as they are (no scratch copy
  was needed) with a header-only DeepL file outside the repo: tr 0 with a reading, 0 eligible, 0 released, 1 held (class:
  `emmer`); en 0 with a reading, 0 eligible, 0 released, 1 held (class: `discussiëren`).

## Spot check (seed 20261212)
`review/sentences-b1-pilot-{tr,en}-spot-check.md`: 20 initial and 30 extension ids per language from the OK rows
(`--from-result`), each with its Dutch sentence and text. Seed = the draw date, 20261212, as batches 5 to 7. The tally
asks for 20 per language (`spot-check -- tally`: tr and en each 190 words, 2 errors, about 1.1%, under 2%). Released
ids (ADR-019): none.

## Questions for the owner (each with a recommendation)
### (a) Sensitive skips
None. No pilot word is of the kinds rule 10 names (serious illness, death of a person, terror, abuse); T-482 already
left `moordenaar`, `tumor`, `diarree`, `schietpartij`, `ontvoering` and `depressief` out of the pilot. **Recommended: no
skip.**

### (b) Touchy words written with a neutral sentence (3); name any to drop
`inbreker` (the burglar climbs in through the window), `buitenlander` (the foreigner asks the way to the station; tr "O
yabancı", en "The foreigner", no group named), `activist` (talks about the future). None names a victim or a group; none
is on the owner sheet, and all four readers rendered them neutrally. **Recommended: keep all 3**, as the owner kept every
such word in batches 2 to 7.

### (c) `cloze: false` (5 rows)
`langskomen`, `samenwonen`, `onhandig`, `ontevreden`, `alleenstaand` stay `cloze: false` with `distractors: []`, as T-482
set them; the fit check read them (Dutch natural, tr and en faithful) and kept them. All four readers matched their texts
(`alleenstaand`: one reader close, above). **Recommended: keep the 5 as `cloze: false`.**

### (d) Same-kind distractor sets
None kept against a stated fact: the pilot rows use A1/A2 distractors (the T-482 policy, which the T-563 card keeps), the
fit check found 0 FIT and 1 WEAK (`verpakking` kast, replaced by `reclame`). **Recommended: keep the distractors as the
fit check left them.**

## Coverage (release floor, T-563 and T-486)
Batches 1 to 7 give 1,047 of 1,164 B1 words with a reviewed sentence and reviewed tr and en texts (89.9%); `npx tsx
scripts/cli/validate.ts --stage sentences` on this branch: tr and en each 1,147 translated, 1,047 reviewed. The 95%
floor is 1,106 words, so at least 59 of the 100 pilot rows must pass. The round trip accepts 99 tr and 99 en rows; the 98
rows OK in both languages already give 1,145 of 1,164 (98.4%). If the owner decides the 2 owner rows and the spot checks
pass, all 100 pass: **1,147 of 1,164 (98.5%)**. The remaining 17 are the sensitive skips of batches 2, 3 and 5.

## Owner time
About 10 minutes: 2 decision rows (about 1), 40 spot-check rows (20 per language, about 8) and the four questions (about
1).

## Owner decisions (2026-12-12)
Owner 2026-12-12 22:15 via coordinator: "Onay" (the PM's recommendation for the pilot rows accepted).
- Owner sheet: `decision` = the `recommended` text for tr `emmer` ("ılık su" -> "Kovayı sıcak suyla dolduruyorum.") and
  `OK` for en `discussiëren` (stored text kept); imported with `import-review` (tr: ok 0, corrected 1, pending 0; en: ok 1,
  corrected 0, pending 0), then `import-roundtrip` accepted tr 99 and en 99 (human rows overwritten: 0).
- Spot check (seed 20261212): the 20 tr and 20 en ids accepted, 0 errors (tallied).
- (a) No sensitive skip. (b) The 3 touchy words (`inbreker`, `buitenlander`, `activist`) kept as written. (c) The 5 rows
  stay `cloze: false`. (d) The distractors stay as the fit check left them.
- Result: all 100 pilot rows reviewed in tr and en; stage tr 1147/1147 and en 1147/1147 reviewed. `buildRelease` in
  memory with the stage promoted (no real release): B1 sentences 1,147 of 1,164 (98.5%), above the 95% floor, no
  "Sentences: B1 left out" line. No row outside the pilot ids changed.
