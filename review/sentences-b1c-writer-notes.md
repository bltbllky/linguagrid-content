# T-483c: B1 batch 3, writer's notes (150 words, 144 rows written)

Date 2026-12-08. Writer only; the independent fit check, the four blind passes, DeepL and the import have not run.
All rows are `reviewed: false`, no `review_source`. Stacked on batch 2 (`content/T-483b-b1-batch2`, PR #151, itself on
#149; owner's exception of 2026-12-08); no row of the pilot, batch 1 or batch 2 was changed (the diff against that
branch has additions only).

## Range and order
The order is batch 1's: the B1 words of `data/words-own.json` in file order, minus the pilot ids. Batch 3 is items 301 to
450 of that list: `noun-tabel` to `noun-recessie` (57 education-courses, 34 media-news, 41 society-politics, 18
economy-business; the batch ends inside economy-business). **Batch 4 starts at `noun-marktaandeel`, `noun-staatsschuld`,
`verb-concurreren`.**

## Numbers
| Measure | Value |
|---|---|
| Words in the range | 150 |
| Rows written | 144: 77 de-nouns, 25 het-nouns, 28 verbs, 14 adjectives (57 education-courses, 28 media-news, 41 society-politics, 18 economy-business) |
| Skipped as sensitive | 6 (list below) |
| "No suitable sentence" | 0 |
| `cloze: false` | 0 (candidates for the fit check below) |
| Token check, first pass | 139 of 144 (97%) |
| After rewrites | 144 of 144; 5 rows took one rewrite; none is left for a human |
| Length | 5 to 9 tokens, at most 58 characters |
| Distractor cap | no word above 7 uses over the B1 rows (script over all 534 rows); this batch brought no word to 7. At 6 after this batch: `driehoek`, `komma`, `inleveren`, `optellen`, `lesgeven`, `afstuderen`, `vermist`, `binnenland`, `ondertitel`, `herkomst`, `bevrijding`, `recessie` |

First-pass rejects: `monteurs` (unknown token; now `medewerkers`), three sentences of 10 tokens (`noun-grafiek`,
`noun-schandaal`, `noun-slavernij`), and `noun-migratie` ("Het woord migratie" reads as an article mismatch). Tokens that
are in no list and were avoided while writing: `docent`, `Nederlands`, `Nederland`, `kennis`, `kennen`, `klimaat`,
`cultuur`, `partij`, `regering`, `minister`, `wet`, `eerst`, `vanavond`, `onderwerp`, `gedrag`,
`vluchteling`, `stijgen`, `kat` (hence `leraar`, `poes`, "dit land"). Three more rows were rewritten for content, not
for the check: `noun-episode` (the first frame let other media nouns half fit), `noun-immigratie` (it had the same
"betekent" frame as `noun-migratie`), `noun-herkomst` (`pak` is "suit" in our list, now `verpakking`).

## Skipped as sensitive (owner's rule 10 of 2026-12-04)
| word_id | reason |
|---|---|
| noun-schietpartij, noun-ontvoering | named in the owner's rule |
| noun-terrorist | a person who kills, the same kind as the named `moordenaar` |
| noun-terrorisme | the noun of `terrorist` (as batch 2 treated `depressie` beside `depressief`) |
| verb-omkomen, verb-verdrinken | death of a person (as `verb-overlijden` at A1) |

The two named words are the owner's decision. The other four are my reading of "and similar"; `noun-terrorisme` and
`verb-verdrinken` are the closest calls. None of the six is used as a distractor.

Touchy, written with a neutral sentence, may be dropped (the owner has not yet ruled on batch 2's list):
`verb-ontploffen` (a gas bottle), `noun-ontploffing` (broken windows), `noun-dreiging` (a closed station),
`verb-instorten` (an old building), `verb-evacueren`, `adj-vermist` (a cat), `adj-gewelddadig` (a film),
`adj-schokkend`, `noun-censuur`, `adj-racistisch` (a joke), `noun-onrust`, `noun-slavernij`, `noun-corruptie`,
`adj-corrupt`, `noun-agressie` (a shop), `noun-dakloze`, `noun-asiel`, `noun-statushouder`, `noun-opvang`,
`noun-godsdienst`, `noun-immigratie`, `noun-migratie`, `noun-minderheid`, `noun-integratie`, `verb-inburgeren`.

## Distractors
B1 only, same part of speech, same article for nouns (checked by script against `data/words*.json` and
`data/annotations.json`), same field as the target except the 27 borrowed ones listed below. After batch 2's fit check I
picked distractors that fail inside the clause of the gap; no set is "plausible on purpose". The price is that many sets
are easy (a thing where a person, a place or a school subject is wanted).

Borrowed from another field (27 distractors in 16 rows), because the field has too few words of that kind:
- media-news has 4 adjectives: `telefonisch`, `oneens` (opinion-communication) in `adj-actueel`, `adj-vermist`,
  `adj-gewelddadig`, `adj-schokkend`.
- society-politics has 3 adjectives: `vermist` (media-news) and `telefonisch` in `adj-racistisch`, `adj-corrupt`,
  `adj-progressief`.
- economy-business has 2 adjectives, 2 het-nouns and 5 verbs: `contant`, `netto`, `bruto`, `saldo`, `tarief`,
  `bezuinigen`, `uitbetalen`, `vergoeden` (money-banking) in `adj-innovatief`, `noun-filiaal`, `verb-importeren`,
  `verb-exporteren`.
- media-news has 4 usable verbs: `fluisteren`, `kletsen` (opinion-communication) in `verb-instorten`.
- Bare mass het-noun slots: `stemrecht`, `taalgebruik` in `noun-binnenland`, `noun-nepnieuws`; `binnenland`,
  `nepnieuws` in `noun-onrecht`, `noun-asiel`, `noun-stemrecht`.

For the fit check, the rows I think are weakest:
1. The other clause or a "dus" carries the exclusion: `adj-corrupt` ("..., dus hij is corrupt": racistisch, progressief),
   `adj-progressief` ("Wie de wereld wil veranderen, is vaak ...": corrupt, racistisch), `adj-mondeling` (schriftelijk,
   excluded by "dus je schrijft niet"), `adj-onregelmatig`, `noun-nepnieuws` ("..., het is nepnieuws").
2. Opposites or near neighbours, wrong inside the clause: `adj-schriftelijk` (mondeling after "Stuur"),
   `noun-welvaart` (inflatie, recessie, staatsschuld after "Door de ... kunnen veel mensen een auto kopen"),
   `noun-slavernij` (gelijkheid, solidariteit after "Tijdens de ... waren veel mensen niet vrij"), `noun-corruptie`
   (vooruitgang, a definition frame), `noun-psychologie`, `noun-biologie`, `noun-scheikunde`, `noun-geografie`
   (other school subjects; the sentence names what the subject is about), `noun-buurland` (stembureau, buurthuis after
   "op vakantie naar een").
3. "Door de ..." and "Tijdens ..." frames (batch 2 pattern 2), given objects and people, not events: `noun-dreiging`,
   `noun-ontploffing`, `noun-censuur`, `noun-recessie`.
4. Verbs. The education verbs fit each other's frames (`corrigeren`, `nakijken`, `markeren`, `opschrijven`,
   `voorlezen`), so those rows use `opleiden`, `afstuderen`, `lesgeven`, `opletten`, `optellen`, `aftrekken`,
   `inleveren`; several are intransitive in a transitive slot. Society has 6 verbs and all rows draw on the same five:
   check `verb-inburgeren` (protesteren), `verb-integreren` (emigreren), `verb-aftreden` (inburgeren). Media verbs:
   `verb-citeren`, `verb-evacueren`, `verb-ontploffen` use each other; `verb-instorten` borrows. These are the
   `cloze: false` candidates if no clean set is found: `verb-inburgeren`, `verb-integreren`, `verb-instorten`.
5. Bare mass-noun slots: `noun-onrecht`, `noun-asiel`, `noun-stemrecht`, `noun-nepnieuws`, `noun-vooruitgang`,
   `noun-solidariteit`, `noun-agressie`, `noun-gelijkheid`, `noun-immigratie`, `noun-migratie`, `noun-opvang`,
   `noun-corruptie`, `noun-marketing`, `noun-ondertitel` (after "Zonder"; rubriek, blog, doorbraak are count nouns).
6. Person rows with things as distractors: `noun-klasgenoot`, `noun-verslaggever`, `noun-raadslid`,
   `noun-lijsttrekker`, `noun-nieuwkomer`, `noun-partijleider`, `noun-dakloze`, `noun-statushouder`,
   `noun-leverancier`, `noun-investeerder`, `noun-econoom`, `noun-zakenman`.
7. Read with care: `noun-rubriek` (podcast after "de ... sport"), `noun-agressie` (vooruitgang), `noun-referendum`
   (vooroordeel after "houdt een"), `verb-toetsen` (voorlezen), `noun-concentratie` (master).

For batch 4: economy-business continues with few spare words (`recessie` at 6; `inflatie`, `boekhouding` at 4), and its
adjectives, het-nouns and verbs will keep borrowing from money-banking.

## Translations
Written by the writer, no machine translation. They follow the stored word glosses where the sentence allows it. Places
where the sentence text departs from the gloss or is a choice the blind passes may read differently:
- `adj-geslaagd`: tr "sınavını geçti", en "has passed" (a verb for the gloss "successful (exam)").
- `verb-weglaten`: tr "cümleden çıkarabilirsin" (gloss "dışarıda bırakmak").
- `verb-inleveren`: `opdracht` is tr "ödev", en "assignment" here (word gloss "görev", "task").
- `adj-actueel`: en "up to date" (gloss "topical").
- `noun-binnenland`: tr "yurt içinden çok haber", en "a lot of domestic news".
- `noun-opvang`: tr "barınma yeri", en "reception places" (gloss "barındırma", "reception (of refugees)").
- `noun-immigratie` and `noun-migratie`: both tr "göç" (the glosses "göç (ülkeye)" and "göç").
- `noun-herdenking`: tr "anma töreni" (gloss "anma").
- `noun-asiel`: tr "sığınma talebinde bulunuyor", en "applies for asylum" (`asiel aanvragen`).
- `verb-integreren`: tr "topluma uyum sağlamalı"; `verb-inburgeren`: tr "uyum sürecinden geçmek", en "do civic integration" (the glosses).
- `noun-ondertitel`: en "Without subtitles" (plural for the Dutch singular).
- `noun-meervoud`: the Dutch words `kind` and `kinderen` stay Dutch in tr and en.
- `wijk` is tr "mahalle", en "neighbourhood", as in batch 2 (word gloss "semt", "district").

## Checks (run in the worktree)
- `npm run sentence-check -- --file data/sentences/sentences.json`: 534 of 534 pass (100 pilot + 150 batch 1 + 140 batch 2 + 144).
- `npx tsx scripts/cli/validate.ts --stage sentences`: valid; 534 sentences, tr and en 434 translated, 0 reviewed.
- `npm run typecheck`: clean. `npm run validate`: content and audio valid. `npm test`: 483 of 483 pass, coverage 99.84% lines.
- `git diff origin/content/T-483b-b1-batch2...HEAD --numstat`: additions only in the three data files, 0 deletions.

## Next steps (not the writer's)
Fit check on all 144 rows, then the blind sheets `review/sentences-b1c-{tr,en}-blind-{nl,pivot}.csv` (export as
`review/sentences-b1a-README.md` says, filtered to this batch's ids), the four blind passes, the compare step, DeepL and
the owner sheet.
