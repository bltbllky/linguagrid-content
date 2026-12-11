# T-483b: B1 batch 2, writer's notes (150 words, 140 rows written)

Date 2026-12-08. Writer only; the independent fit check, the four blind passes, DeepL and the import have not run.
All rows are `reviewed: false`, no `review_source`. Stacked on batch 1 (`content/T-483a-b1-batch1`, PR #149); no row of
batch 1 or of the pilot was changed (the diff against that branch has additions only).

## Range and order
The order is batch 1's: the B1 words of `data/words-own.json` in file order, minus the pilot ids. Batch 2 is items 151 to
300 of that list: `noun-matras` to `noun-wijkagent` (5 housing-contracts, 95 health-care, 50 government-law; the batch ends
on the category border). **Batch 3 starts at `noun-tabel`, `noun-diploma`, `noun-begeleiding`** (education-courses).

## Numbers
| Measure | Value |
|---|---|
| Words in the range | 150 |
| Rows written | 140: 81 de-nouns, 23 het-nouns, 16 verbs, 20 adjectives (88 health-care, 47 government-law, 5 housing-contracts) |
| Skipped as sensitive | 10 (list below) |
| "No suitable sentence" | 0 |
| `cloze: false` | 0 (the fit check may add some; candidates below) |
| Token check, first pass | 114 of 140 (81%) |
| After rewrites | 140 of 140; 25 rows took one rewrite, `noun-diagnose` took two; none is left for a human |
| Length | 5 to 9 tokens, at most 58 characters |
| Distractor cap | no word above 7 uses over the B1 rows; at 7 now: `ambassade`, `stempel`, `rechtszaal`, `celstraf`, `overtreden`, `erfelijk`, `doof`, `gebit`, `wang`, `verkoudheid`, `smelten` |

First-pass rejects were all unknown tokens: `alles`, `sinds`, `onderzoek`, `nooit`, `niemand` (2), `rug`, `stellen`, `nare`,
`beter`, `weinig`, `wandelen`, `niets`, `direct`, `steeds`, `rechter` (5 rows), `gevangenis`, `iedereen` (2), `regering`,
`parlement`, `politiebureau`, `stal`, `straf`, `gisteren`, `kent`, `bijna`. `rechter` is in no word list, which is why the
law rows use `jurist` and `aanklager` as the people in court.

## Skipped as sensitive (owner's rule 10 of 2026-12-04: the named words "and similar")
| word_id | reason |
|---|---|
| noun-tumor, noun-diarree, adj-depressief, noun-moordenaar | named in the owner's rule |
| noun-depressie | the noun of the named `depressief` |
| noun-kanker, noun-hartaanval, noun-dementie | serious illness, the same kind as `tumor` |
| verb-mishandelen, noun-misbruik | violence and abuse against a person |

The four named words are the owner's decision. The other six are my reading of "and similar"; the owner may want some
of them written (`noun-hartaanval` and `noun-dementie` are the closest calls).

Written with a neutral sentence, although the topic is crime, addiction or the body (the owner may prefer to drop some):
`noun-verslaving` (smoking), `adj-verslaafd` (phone), `adj-dronken`, `noun-handicap`, `noun-trauma`, `noun-nier`,
`verb-plassen`, `noun-celstraf`, `noun-veroordeling`, `verb-overvallen`, `verb-beroven`, `noun-overval`, `noun-inbraak`,
`verb-inbreken`, `noun-dief`, `noun-misdadiger`, `noun-oplichter`, `noun-strafblad`.

## Distractors
B1 only, same part of speech, same article for nouns, same field as the target (health for health, law for law) except
where noted. Because an illness fits most illness frames, illness targets get body parts, people and objects of the
health field as distractors, and body parts get other body parts.

For the fit check, the rows I think are weakest:
1. Plausible on purpose (wrong by meaning only through the rest of the sentence): `noun-geheugen` (gehoor, gebit after
   "Ik vergeet veel"), `noun-gehoor`, `noun-gebit` (gehoor, geheugen after "De tandarts"), `noun-overtreding` (diefstal),
   `noun-ambassade` (rechtszaal), `noun-dierenarts` (psycholoog), `noun-vermoeidheid` (ontspanning).
2. Easy to spot (a thing where a person is wanted, or the reverse): `noun-hulpverlener`, `noun-chirurg`, `noun-psychiater`,
   `noun-mantelzorger`, `noun-aanklager`, `noun-jurist`, `noun-oplichter`, `noun-misdadiger`, `noun-wijkagent`,
   `noun-minderjarige`.
3. Bare mass-noun slots, filled with mass or abstract nouns of the same article: `noun-herrie`, `noun-zuurstof`,
   `noun-geneeskunde`, `noun-verzorging`, `noun-hygiëne`, `noun-adem`, `noun-voorlichting`, `noun-preventie`,
   `noun-ontspanning`, `noun-vermoeidheid`, `noun-beterschap`, `noun-goedkeuring`, `noun-bewustzijn`, `noun-letsel`,
   `noun-overgewicht`. Check `noun-beterschap` (bloeddruk after "veel") and `noun-goedkeuring` (celstraf, a count noun).
4. Verbs. Intransitive body verbs fit each other's frames, so `verb-plassen`, `verb-zweten`, `verb-niezen`, `verb-ademen`
   and `verb-inbreken` borrow from other fields (`bloeien`, `smelten`, `afstuderen`, `inbreken`); these five are the
   `cloze: false` candidates if no clean set is found. Transitive law frames use `overtreden` and `verstrekken`, which
   cannot take a person as object, plus `vaccineren`, `zaaien`, `blussen`; check `verb-uitschrijven` and
   `verb-verstrekken`.
5. Adjectives: health adjectives for a person (`doof`, `dronken`, `verkouden`, `verslaafd`) against ones for an illness
   (`erfelijk`, `chronisch`, `besmettelijk`, `giftig`). Law adjectives borrow `erfelijk` twice (`adj-strafbaar`,
   `adj-opzettelijk`) because the field has only six. Check `adj-levenslang` (adverb slot before "geldig") and
   `adj-lichamelijk` (attributive slot).
6. `noun-nagel` uses the plural form `nagels` with plural distractors `nieren`, `spieren`, `heupen`.
7. Other-field distractors: housing rows 1 to 5 use housing nouns; `zaaien`, `blussen`, `bloeien`, `smelten`,
   `afstuderen` as said above. Nothing else is borrowed.

## Translations
Written by the writer, no machine translation. They follow the stored word glosses where the sentence allows it. Places
where the sentence text departs from the gloss or is a choice the blind passes may read differently:
- `noun-koopwoning`: tr "satılık bir ev" (the gloss), en "a home to buy".
- `noun-herrie`: en "a lot of noise" (gloss "racket").
- `noun-inspectie`: tr "Denetim kurumu", en "The inspectorate" (the body, not the act).
- `noun-conditie`: en "in good shape" (gloss "fitness").
- `noun-beterschap`: tr "çok geçmiş olsun", en "a good recovery" (a wish, no one-word match).
- `verb-overvallen`: tr follows the gloss "silahlı soygun yapmak"; the Dutch sentence does not say "armed".
- `noun-stadsdeel`: tr "ilçe" (the gloss); a Dutch `stadsdeel` is smaller than a Turkish `ilçe`.
- `noun-voorziening`: tr "tesis" (the gloss "olanak, tesis").

## Checks (run in the worktree)
- `npm run sentence-check -- --file data/sentences/sentences.json`: 390 of 390 pass (100 pilot + 150 batch 1 + 140).
- `npx tsx scripts/cli/validate.ts --stage sentences`: valid; 390 sentences, tr and en 290 translated, 0 reviewed.
- `npm run typecheck`: clean. `npm run validate`: content and audio valid. `npm test`: 483 of 483 pass, coverage 99.84% lines.

## Next steps (not the writer's)
Fit check on all 140 rows, then the blind sheets `review/sentences-b1b-{tr,en}-blind-{nl,pivot}.csv` (export as
`review/sentences-b1a-README.md` says, filtered to this batch's ids), the four blind passes, the compare step, DeepL and
the owner sheet.
