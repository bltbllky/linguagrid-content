# T-483d B1 batch 4: compare step and owner notes (150 rows, tr and en)

Date 2026-12-08. The compare editor wrote none of the rows. No `reviewed` flag was set and `import-roundtrip` has not run.

| | tr | en |
|---|---|---|
| written | 150 | 150 |
| accepted by both blind passes (OK) | 146 | 148 |
| flagged (owner) | 4 | 2 |
| pivot pass: match / close / mismatch | 146 / 4 / 0 | 144 / 6 / 0 |
| Dutch pass: match / close / mismatch | 143 / 7 / 0 | 147 / 3 / 0 |
| findings: wrong / unsure / style | 0 / 2 / 2 | 0 / 0 / 2 |
| DeepL-read | 4 | 2 |
| released by three-readers | 0 | 0 |

Owner sheet: `review/sentences-b1d-owner.csv`, 6 rows (6 ids, no id in both languages). Write `OK` or the new text in
`decision`. The reasons and suggested texts are in `review/sentences-b1d-{tr,en}.findings.csv`.
Flagged ids, tr: bevriezen, bewolking, drukte, wifi. En: bedrijfstak, storing.

## Patterns
- Word gloss carried into a sentence where both readers chose another word (all 6 rows, as in batch 3). tr: `bevriezen`
  ("buz tutmak", to ice over, for water that freezes), `drukte` ("kalabalık", a crowd, for traffic on the road),
  `bewolking` ("bulutluluk", the weather-report term), `wifi` ("kablosuz internet"). en: `bedrijfstak` ("branch of
  industry"), `storing` ("malfunction" for an internet outage). If the owner changes one, the word gloss in
  `data/translations/{tr,en}.json` may need the same look; for `drukte` the gloss fits the word and only the sentence is
  about traffic.
- `drukte` is the one row with a sense question: the English pivot reader, who had the Dutch sentence and the stored
  Turkish, wrote "crowds on the road". The stored English ("heavy traffic") is right and stays OK.
- Not flagged, both readers chose another word but the stored text is correct and as exact or more exact. tr: ısı /
  sıcaklık (`warmte`), teçhizat / cihazlar (`apparatuur`), batarya / akü (`accu`), internet sağlayıcı / operatör
  (`provider`), şehir planı / harita (`plattegrond`), hasat etmek / toplamak (`oogsten`), otlak / çayır (`weiland`),
  sollamak / geçmek (`inhalen`), yer sallanır / hareket eder (`aardbeving`), dünyanın ısınması / küresel ısınma
  (`opwarming`), çok uzun yaşayabilir / çok yaşlanabilir (`schildpad`), yolu uzatmak / dolambaçlı yoldan gitmek
  (`omweg`), geceyi geçirmek / kalmak (`overnachten`), video oyunu / oyun (`gamen`), uzun süreli kiralamak / kiralamak
  (`leasen`), skuter / scooter. en: collide with / crash into (`botsen`), stream / brook, bush / shrub, right of way /
  priority, crossroads / intersection, street map / map, fill up / get fuel.
- One reader only (row OK): tr `natuurgebied` (Dutch reader "doğa alanı"), `camper` (Dutch reader "karavan", which is
  also `caravan`), `leasen` (Dutch reader "işyerimde"); en `windmolen` (pivot reader "wind turbine"; the stored
  "windmill" follows the gloss, and a windmill that makes electricity is a wind turbine in English), `neerslag` (pivot
  reader "rainfall"), `drukte` (above), `leasen` (Dutch reader "At my work").
- Minor English style, not flagged: "very warm" where both readers wrote "very hot" (`woestijn`, `hittegolf`; Dutch
  "erg warm"); prepositions "the bookkeeping of my own shop" and "the password of my email" (the readers write "for"),
  "lies at the bank of the river" ("on"), "gives a lot of warmth" ("gives off").
- English spelling is British throughout (metres, grey, neighbourhood, centre, lorry, petrol station, motorway, number
  plate); both readers wrote American forms, which is not a difference in meaning.
- No plain typo was found; no data row was changed.

## DeepL (advisory, ADR-015 and ADR-019)
Run: `npm run mt-check -- --stage sentences --ids <6 flagged ids>` (248 characters per language; the report
`review/mt-check/2026-12-08-sentences-rows.csv` is git-ignored; the readings are in the owner sheet column
`deepl_advisory`, only the flagged language's reading per row).
- tr, DeepL sides with the readers on 4 of 4: bevriezen (donabilir), bewolking (bulutlar yüzünden), drukte (yollardaki
  yoğunluk), wifi (Wi-Fi şifresi). It supports the stored text on 0.
- en, DeepL gives a third wording on 2 of 2: bedrijfstak ("a major sector", nearer to the readers' "a major industry"
  than to the stored "branch of industry"), storing ("a technical fault"; the readers wrote "an outage").
- `three-readers` released 0 rows in tr and en: 2 rows are held for a close class (tr bevriezen, drukte) and 4 for their
  `style` severity (tr bewolking, wifi; en bedrijfstak, storing). As in batches 2 and 3 the script reads word round-trip
  sheets only, so it ran with `--dry-run` on a scratch copy of the result sheets outside the repository; the committed
  result sheets keep the README's four columns.

## Spot check (seed 20261208)
`review/sentences-b1d-{tr,en}-spot-check.md`: 20 initial and 30 extension ids per language, drawn from the OK rows of the
result sheets (`--from-result`). No row was released, so none of the 20 comes from released rows.
Released ids (ADR-019): none.

## Questions for the owner
### (a) Touchy words written with a neutral sentence (7); name any to drop
No word was skipped as sensitive in this batch (the range has none of the kind the owner's rule names).
`aardbeving` (a definition: the ground moves), `overstroming` (water in the street), `orkaan` (a definition), `botsing`
(a broken car), `botsen` ("Pas op, anders ..."), `hacker` (wants to steal a password), `kerncentrale` (supplies
electricity). None names a victim. None of the seven is on the owner sheet. The owner has not yet ruled on the lists of
batches 2 and 3 either.

### (b) `noun-filter`: keep `de` or change to `het`
Stored as `de filter`; the sentence says "Met deze filter zie je alleen goedkope hotels". Both articles are standard:
Team Taaladvies gives `de filter` as the usual form in Belgium and `het filter` as the usual form in the Netherlands and
asks only for consistency (https://www.vlaanderen.be/team-taaladvies/taaladviezen/filter-de-filter-het-filter). The row
is consistent as written. If the owner prefers the Netherlands norm, three things change together: the article in
`data/annotations.json`, the sentence ("Met dit filter ..."), and the distractor set (three het-nouns; the fit check
found that `account`, `wachtwoord` and `computerspel` do not fit the frame). tr and en texts stay as they are.

### (c) `cloze: false`, or keep the borrowed distractor sets
`adj-winstgevend`, `adj-draadloos`, `adj-virtueel` (2.0% of the batch; none is set). Their fields have two adjectives
each, so the sets are borrowed from other fields: clean, but easy (`contant`, `netto`, `bruto` for a company;
adjectives that cannot describe a headphone or a museum). Keep them as cloze questions, or set `cloze: false`?

### (d) Same-kind distractor sets kept as OK by the fit check
`noun-orkaan` (aardbeving, hittegolf, droogte), `noun-tijger` (geit, mier, duif), `noun-geit` (duif, teek, mier),
`noun-helikopter` (truck, veerboot, brommer). In each the sentence states a fact that the distractor's own core meaning
contradicts (a storm with very hard wind; a big animal that eats meat; milk; flies low above the city), so the fit
checker left them; they are the hardest questions of the batch. Five same-kind distractors of this batch that a learner
could defend were already replaced. If the owner reads "same kind" as WEAK here too, the four sets are swapped for
words of another kind in one pass (reason and the other same-kind rows: `review/sentences-b1d-fit-check.md`, pattern 1).

## Owner time
About 25 minutes: 6 decision rows (about 4), 40 spot-check rows (20 per language, about 12) and the four questions
(about 9).

## Tooling: what did not work as the README says (the same gaps as batches 2 and 3)
- `three-readers` rejects the sentence result sheet ("Not a round-trip sheet"): it needs the columns `<lang>_existing`, the
  two reading columns, `article_check` for tr, the verdict `owner` instead of `FLAG`, and the findings field `english` for
  en. It ran on a scratch copy with those columns added (dry run, nothing written back).
- `spot-check draw --stage sentences` needs `--from-result review/sentences-b1d-<lang>-result.csv` before the import.
- `export-review` also wrote the four whole-level blind sheets `review/sentences-b1-*-blind-*.csv`; they were deleted
  again and the owner sheet was renamed to `sentences-b1d-owner.csv` with the `deepl_advisory` column added (the export
  already held only batch 4 rows).

## Owner decisions (2026-12-11)
Owner 2026-12-11 06:15 via coordinator: "decision lar gayet anlamlı ve uygun görünüyor" (all proposed decisions accepted).
- Owner sheet: each `decision` holds the finding's suggested text (tr 4, en 2); imported with `import-review`, then
  `import-roundtrip` accepted tr 146 and en 148.
- Spot check (seed 20261208): the 20 tr and 20 en ids accepted, 0 errors (tallied).
- (a) Touchy words: all 7 kept as written. (b) `noun-filter`: kept as `de filter` ("deze filter"), as written; the notes
  and the fit check found the row consistent and safe, and no change was asked. (c) `cloze: false` not set for
  `adj-winstgevend`, `adj-draadloos`, `adj-virtueel` (the fit check's position: clean as written). (d) The four
  same-kind distractor sets stay as the fit check left them.
- Follow-up outside this task: the word glosses of `bevriezen`, `bewolking`, `drukte` (only if wanted), `wifi` (tr) and
  `bedrijfstak`, `storing` (en) may need the same look (`data/translations/`, not touched here).
