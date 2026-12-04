# T-379 pilot findings: 100 A1 sentences

Date 2026-11-24. No `reviewed` flag is set; every row is `reviewed: false`. Translations (TR, EN) are staged unreviewed as well (the plan makes them optional for the pilot).

## Numbers

| Measure | Value |
|---|---|
| Rows | 100 (A1): 45 de-nouns, 19 het-nouns, 20 verbs, 16 adjectives (A1 list 262 / 82 / 64 of 408, so 64 / 20 / 16 per 100) |
| Categories | all 15 A1 categories (rows per category from 13 in a1-home to 1 in a1-feelings, which holds 4 words) |
| Token check, first pass | 99 of 100 passed (1 rejected: `betalen`, `unknown_token mag`) |
| Token check after rewrite | 100 of 100; no row needed a third attempt, none is left for a human |
| Rows rewritten | 7: 1 token-check reject (`betalen`), 3 distractor part-of-speech rejects (`werken`, `leren`, `wachten`), 3 pre-check naturalness rewrites (`bril`, `hand`, `koken`); `betalen` was rewritten twice |
| Length | 4 to 9 tokens (mean 6.1), at most 45 characters |
| `validate --stage sentences` | clean (with the local Ajv workaround below) |
| Time | about 40 minutes of agent time for writing 300 texts and fixing; not measured with a clock, an estimate |

Caveat for T-381: the 99% first-pass rate is a best case. I wrote with the A1 lemma list in front of me, picked words whose everyday sentence needs only A1 words, and silently dropped about 10 drafts (a sentence that repeated another row's idea, or used `boek`, `vandaag`, `Nederlands`) before the first file was written. Expect a lower rate for A2 targets and for abstract A1 words (`volwassene`, `huishouden`, `apparaat`).

## Seconds per row (owner spot check, T-383 planning; an estimate, not a measurement)

- A reader who knows Dutch A1 and Turkish: Dutch sentence + 3 distractors about 8 s, TR text about 7 s, EN text about 5 s: about 20 s per row for a clean row, about 45 s for a row with a question.
- 20 rows per language, same 20 sentences for both texts: 20 x 20 s = about 7 min per language plus a second look at about 3 rows, so 10 min per language, 20 min for TR and EN. The 30-row extension adds about 10 min per language.
- Sentences the owner cannot judge as a Dutch reader (naturalness) need the native read of ADR-026 rule 6 step 5; this pilot does not replace it.

## Patterns found

1. **Distractor fit.** Distractors of the same part of speech often fit the gap grammatically ("Ik speel van maandag tot vrijdag"). I chose meaning-incompatible forms where the sentence allowed it. Verbs are the weak case: only `werken` is left with an open question. Owner decides whether "same part of speech" is enough or distractors must be wrong by meaning.
2. **Distractor reuse.** `moe`, `ziek`, `bang` are the distractors of 10 adjective rows and `bakken`, `snijden`, `bouwen` of 7 verb rows; a learner can learn to exclude them. Fine for a pilot; vary them in the bulk.
3. **Distractor part-of-speech check and homographs.** `slaap` (also a noun) and `bak` failed `distractor_pos`; first-person verb forms that are also nouns are rejected. Workaround: use another verb.
4. **No cloze can rule out every synonym.** Rows where the target has a close synonym in the A1 list (`huis`/`woning`, `film`) were not given that synonym as a distractor.
5. **Plural targets** (`talen`, `ogen`, `schoenen`) keep the plural in the distractors.

## Function-word list and checker (PM asked me to flag problems)

- No wrong entry found in `function-words.json`; the extra adverbs and question words are fine. `zeer` is formal (B1) and `toen`, `terwijl`, `omdat` are A2 grammar; they are allowed for A1 targets by the list, so a sentence can still be too hard in grammar. I did not use them.
- **Missing:** `mag` (present of `mogen`, an A1 verb) is not resolved by the inflection rules: `unknown_token mag`. Suggest adding `"mag": "mogen"` to `irregular-forms.json` (`mocht` is there). `zal`, `zou` are unknown too (probably wanted for A2).
- **Missing common words** that would make A1 sentences more natural, all `UNKNOWN`: `vandaag`, `morgen`, `altijd`, `vaak`, `samen`, `veel`, `meer`, `elke`, `alle`, `thuis`, `buiten`, `weinig`. Owner decides; I worked around them.
- **Bug (not in my files, not fixed):** `scripts/sentence-stage.ts` line 55 calls `ajv.validate(schemaObject, rows)` once per translation file. The schema has a `$id`, so the second language fails with `schema with key or id "sentence-translations" already exists` and `validate --stage sentences` crashes as soon as `tr.json` and `en.json` both exist. Fix: compile the schema once outside the loop. I ran the validation locally with that one-line change and reverted it; the committed script is untouched. The developer must fix this before this PR's stage check can pass anywhere, CI included.
- **CI:** the stage check needs the OpenTaal wordlist (`.cache/b1/wordlist.txt`), absent in CI, so a non-empty stage exits 2 there. The PM adds the fetch step. I downloaded only the wordlist (not the whole `b1-pool --fetch`) into the ignored `.cache`.

## Rows for a human

None left after rewriting. Open questions for the owner: `noun-meisje` (diminutive as an A1 target), `verb-werken` (distractors can fit), and the missing-words list above.

## Per-row pre-check

Every row below passed the token check and the checks of ADR-026 rule 5: Dutch grammar, naturalness, tone, de/het (against the annotation), one idea, neutral topic, three same-part-of-speech distractors. Notes only where something was changed or is open.

| word_id | tokens | chars | pre-check | note |
|---|---|---|---|---|
| noun-moeder | 6 | 31 | ok |  |
| noun-vriend | 7 | 36 | ok |  |
| noun-kind | 7 | 33 | ok |  |
| noun-man | 6 | 29 | ok |  |
| noun-zus | 9 | 39 | ok |  |
| noun-buur | 6 | 32 | ok |  |
| noun-meisje | 6 | 33 | ok | diminutive (het by rule); owner may drop from A1 list as a diminutive |
| noun-verjaardag | 6 | 31 | ok |  |
| noun-naam | 4 | 17 | ok |  |
| noun-telefoon | 6 | 31 | ok |  |
| noun-taal | 4 | 21 | ok | plural form `talen`, distractors plural too |
| noun-woord | 5 | 26 | ok |  |
| noun-adres | 4 | 18 | ok |  |
| noun-huis | 6 | 30 | ok |  |
| noun-keuken | 6 | 32 | ok |  |
| noun-deur | 7 | 28 | ok |  |
| noun-tuin | 5 | 20 | ok |  |
| noun-bed | 6 | 27 | ok |  |
| noun-tafel | 7 | 31 | ok |  |
| noun-raam | 7 | 29 | ok |  |
| noun-sleutel | 7 | 38 | ok |  |
| noun-stoel | 7 | 32 | ok |  |
| noun-kamer | 6 | 31 | ok |  |
| noun-brood | 5 | 22 | ok |  |
| noun-koffie | 8 | 43 | ok |  |
| noun-kaas | 6 | 27 | ok |  |
| noun-appel | 5 | 22 | ok |  |
| noun-water | 5 | 22 | ok |  |
| noun-fles | 8 | 36 | ok |  |
| noun-week | 5 | 26 | ok |  |
| noun-maandag | 5 | 24 | ok |  |
| noun-zomer | 8 | 30 | ok |  |
| noun-avond | 4 | 16 | ok |  |
| noun-uur | 5 | 21 | ok | het uur confirmed |
| noun-jaar | 6 | 27 | ok |  |
| noun-school | 5 | 27 | ok |  |
| noun-les | 6 | 26 | ok |  |
| noun-werk | 8 | 34 | ok |  |
| noun-computer | 6 | 28 | ok |  |
| noun-auto | 6 | 33 | ok |  |
| noun-trein | 7 | 30 | ok |  |
| noun-fiets | 6 | 33 | ok |  |
| noun-station | 7 | 33 | ok |  |
| noun-straat | 6 | 30 | ok |  |
| noun-hond | 6 | 27 | ok |  |
| noun-zon | 9 | 35 | ok |  |
| noun-boom | 8 | 35 | ok |  |
| noun-dier | 5 | 21 | ok |  |
| noun-weer | 9 | 38 | ok |  |
| noun-hand | 6 | 25 | ok | pre-check rewrite: "ring aan mijn hand" -> "pijn in mijn hand" (a ring sits on a finger) |
| noun-hoofd | 4 | 21 | ok | health topic: a symptom, no advice (rule 5 ok) |
| noun-oog | 5 | 31 | ok | plural form `ogen`, distractors plural too |
| noun-neus | 5 | 22 | ok |  |
| noun-arts | 9 | 37 | ok | health topic, neutral; "dokter" is more usual but is not an A1 word |
| noun-ziekenhuis | 9 | 45 | ok | health topic, neutral (rule 5 ok) |
| noun-film | 7 | 33 | ok |  |
| noun-muziek | 6 | 36 | ok |  |
| noun-vakantie | 7 | 33 | ok |  |
| noun-winkel | 6 | 30 | ok |  |
| noun-geld | 8 | 38 | ok |  |
| noun-prijs | 7 | 33 | ok |  |
| noun-broek | 5 | 26 | ok |  |
| noun-schoen | 4 | 25 | ok | plural form `schoenen`, distractors plural too |
| noun-bril | 7 | 34 | ok | pre-check rewrite: "zonder bril" -> "zonder mijn bril" (natural) |
| verb-wonen | 6 | 28 | ok |  |
| verb-eten | 5 | 20 | ok |  |
| verb-drinken | 6 | 32 | ok |  |
| verb-werken | 6 | 32 | ok, unsure distractor | distractor rewrite (`slaap` failed `distractor_pos`). Open: "Ik loop/speel van maandag tot vrijdag" also parses (unsure) |
| verb-lezen | 7 | 32 | ok |  |
| verb-leren | 5 | 24 | ok | distractor rewrite (`bak` failed `distractor_pos`) |
| verb-rijden | 9 | 44 | ok |  |
| verb-slapen | 6 | 25 | ok |  |
| verb-kopen | 6 | 30 | ok |  |
| verb-spelen | 6 | 30 | ok |  |
| verb-zwemmen | 6 | 27 | ok |  |
| verb-kijken | 5 | 27 | ok |  |
| verb-wachten | 8 | 35 | ok | distractor rewrite (`bak` failed `distractor_pos`) |
| verb-bellen | 5 | 26 | ok |  |
| verb-koken | 6 | 28 | ok | pre-check rewrite: "Ik kan niet goed koken" had distractors that fit (zwemmen, rijden); context now "vis en groente" |
| verb-helpen | 7 | 32 | ok | "Kun je" is the correct inverted form (resolved by the inflection rules) |
| verb-zoeken | 5 | 29 | ok |  |
| verb-betalen | 4 | 20 | ok | REWRITTEN x2: token check `unknown_token mag` ("Mag ik hier met geld betalen?"), then "Kan ik ... met geld" was unnatural; now "Waar kan ik betalen?" |
| verb-luisteren | 5 | 29 | ok |  |
| verb-praten | 8 | 36 | ok |  |
| adj-groot | 7 | 31 | ok | distractors moe/ziek/bang reused (pattern, see summary) |
| adj-klein | 5 | 28 | ok |  |
| adj-nieuw | 5 | 27 | ok | inflected form `nieuwe` (een + het-word is "een nieuw", de-word "een nieuwe"; telefoon is de, ok) |
| adj-oud | 6 | 29 | ok |  |
| adj-lekker | 4 | 20 | ok | distractors moe/ziek/bang reused (pattern, see summary) |
| adj-koud | 4 | 18 | ok | distractors moe/ziek/bang reused (pattern, see summary) |
| adj-warm | 5 | 21 | ok | distractors moe/ziek/bang reused (pattern, see summary) |
| adj-duur | 5 | 21 | ok | distractors moe/ziek/bang reused (pattern, see summary) |
| adj-goedkoop | 5 | 27 | ok | distractors moe/ziek/bang reused (pattern, see summary) |
| adj-moe | 7 | 27 | ok |  |
| adj-ziek | 8 | 33 | ok | health topic, neutral |
| adj-gelukkig | 7 | 35 | ok |  |
| adj-snel | 5 | 27 | ok | distractors moe/ziek/bang reused (pattern, see summary) |
| adj-mooi | 5 | 22 | ok | distractors moe/ziek/bang reused (pattern, see summary) |
| adj-moeilijk | 4 | 23 | ok | distractors moe/ziek/bang reused (pattern, see summary) |
| adj-schoon | 4 | 19 | ok | distractors moe/ziek/bang reused (pattern, see summary) |

# T-482 B1 pilot findings: 100 B1 sentences

## B1 pilot

Date 2026-12-04. All 100 rows are `reviewed: false`; no translations were written (not part of the pilot). Rows are in `data/sentences/sentences.json` (the staged file; the A1/A2 sentences live in `data/sentences.json`).

### Numbers

| Measure | Value |
|---|---|
| Rows | 100 (B1): 45 de-nouns, 13 het-nouns, 24 verbs, 17 adjectives (B1 list 534 / 150 / 278 / 202 of 1164, so 46 / 13 / 24 / 17 per 100; one de-noun fewer than the proportion, one more adjective) |
| Categories | all 21 B1 categories (from 8 rows in consumer-shopping, environment-nature, food-cooking to 1 in media-news); the sample skips words that are mainly crime, violence or serious illness (see "Sensitive words") |
| Token check, first pass | 84 of 100 (first draft was 99 rows: 83 passed, 16 rejected; `noun-router`, added afterwards, passed at once) |
| Token check after rewrite | 100 of 100; every rejected row passed after one rewrite, none needed a third attempt, none is left for a human |
| Rows rewritten | 16 token-check rewrites (one each). Distractors: 72 swaps to keep a distractor word at 6 uses or fewer, then 9 manual fixes after a fit read (adjective colour and fullness words fit the frame, so object-frame adjectives now use feeling adjectives); 5 rows are `cloze: false` |
| Length | 4 to 9 tokens, at most 47 characters |
| `validate --stage sentences` | `Sentences stage is valid` (100 sentences) |
| Time | about 50 minutes of agent time for 100 sentences, 300 distractors and the fixes; an estimate, not a clock measurement. Per row about 30 s of writing, 15 s of fixing on average |

Token-check rejects, by cause (16): words that are not in any list (`tijdens`, `onderweg`, `binnen`, `eens`, `meer`, `hele`, `achteraan`, `anders`, `even`, `soms`, `beetje`, `boek`, `milieu`), the first-person forms `hou` (houden) and `log` (inloggen). The pilot did not need the function-word list changed; see the owner questions.

### Pre-check per row (Dutch grammar, naturalness, tone, de/het, one idea, neutral topic)

All 100 rows were read; article against the annotation is checked by the script (`article_mismatch` none). Rows with a note:

| word_id | note |
|---|---|
| noun-aantekening | "Ik schrijf in de les een aantekening": "maak" would be more usual, kept to avoid a 2nd verb confusable; style |
| noun-regenbui | "Op weg kreeg ik..." (the word `onderweg` is not in a list); natural enough |
| noun-toespraak | "voor haar vriend" is a little odd for a speech; style |
| noun-buitenlander | the word can sound dated or negative; neutral sentence; owner may drop it from sampling |
| noun-werkwoord | metalinguistic sentence ("Dit woord is een werkwoord") is the only way to keep it within B1 words |
| noun-account | fits a het-noun frame; distractors weer/brood/uur are nonsense here |
| noun-wiel | "een lek wiel" correct for a het-word |
| verb-instappen | "in de trein instappen" is slightly redundant; fine |
| verb-vegen | "de keuken vegen" is understood as sweeping the floor; fine |
| verb-afrekenen, verb-inplannen | natural but plain; fine |
| adj-onhandig, adj-ontevreden, adj-alleenstaand | `cloze: false`: all person-state adjectives fit the frame, no clean question |
| verb-langskomen, verb-samenwonen | `cloze: false`: any verb fits "bij ons ..." / "met haar vriend ..." |

All other rows: ok.

### Distractor fit check (README "Distractor fit check")

Done independently: see "B1 pilot — independent fit check" below. The writer's own self-read (9 fixes above) did not count. Expected weak spots: noun frames after "met/in/op" (`noun-hoofdletter`, `noun-melodie`), `verb-opzeggen` (zwemmen/koken/rijden are far from the frame, ok), `verb-vergoeden`.

### B1 pilot — independent fit check

Date 2026-12-04. Second reader (content-editor, did not write the rows), read blind to the writer's self-read: sentence with the gap plus 3 distractors, 100 rows, 300 distractors. FIT = also fits the gap; WEAK = gives the answer away by grammar (a noun with "een" that has no plural or count use, an intransitive verb after a direct object); OK = neither.

| Result | Distractors |
|---|---|
| FIT | 5 |
| WEAK | 22 |
| OK | 273 |
| Sentences with a wrong article or form | 0 |
| Sentences judged unnatural enough to change | 2 (style) |

All 27 FIT/WEAK distractors were replaced (same part of speech, same article for nouns, level at most B1, no distractor word above 7 uses; most used now 6 uses). `sentence-check` passes 100 of 100, `validate --stage sentences` is valid, `reviewed` stays `false`. The 5 `cloze: false` rows stay as they are (no clean set exists).

FIT (5): `noun-glimlach` ring ("Zeg het met een ring" is idiomatic), `noun-planning` tuin and fiets ("de tuin/fiets voor volgende week is klaar" is sensible; deur also replaced as too close), `verb-opschieten` slapen, `adj-bewolkt` verdrietig ("Het is verdrietig" is a normal Dutch clause).

WEAK (22): `noun-werkwoord` and `noun-zonnepaneel` geld ("een geld" is not grammatical here); verb frames with a direct object where the distractor is intransitive, so grammar alone gives the answer: `verb-opzeggen` zwemmen, rijden; `verb-plakken` douchen, werken; `verb-scheuren` wonen, wachten; `verb-inpakken` wonen, werken; `verb-aanzetten` wonen; `verb-verven` lopen; `verb-vegen` wachten; `verb-vergoeden` slapen, wonen; `verb-doorsturen` dansen, vliegen, huilen; `verb-oversteken` werken; `verb-tanken` wachten; `verb-inplannen` zwemmen; `verb-bezichtigen` slapen.

Changed rows (distractors): noun-glimlach, noun-planning, noun-werkwoord, noun-zonnepaneel, verb-opzeggen, verb-plakken, verb-scheuren, verb-inpakken, verb-aanzetten, verb-verven, verb-vegen, verb-vergoeden, verb-doorsturen, verb-oversteken, verb-tanken, verb-inplannen, verb-bezichtigen, verb-opschieten, adj-bewolkt (19 rows). While replacing, two near-fits were avoided on purpose: `wassen` after "computer" and `bouwen` after "de straat" would have been FIT.

Sentence fixes (2, style, tokens re-checked): `noun-zonnepaneel` "op ons huis" to "Wij hebben een zonnepaneel op ons dak." (solar panels sit on the roof); `noun-wiel` "een lek wiel" to "Mijn fiets heeft een kapot wiel." (a bike has a "lekke band", "lek wiel" is unusual). Both keep the target word and article.

Patterns:
1. Noun frames are clean: all 58 noun rows have only A1/A2 nouns of the same article as distractors and none fits, but a B1 learner removes them by level and by the "A1 object word" look. This is the policy question already open (owner decision 2).
2. Verb frames with an object need transitive distractors; the A1 pool of food verbs (eten, drinken, koken, bakken) is the safe one and now carries about 6 uses each. For the bulk, the pool needs more transitive verbs that are absurd with most objects, or more `cloze: false`.
3. Adjective rows (all object or weather frames) use feeling adjectives only. This holds for meaning but the pattern is visible: the answer is the one adjective that is not a feeling. The bulk should mix in colour, size and other property adjectives for person frames, as the pilot already did.
4. Weather and "het" frames accept abstract impersonal adjectives ("verdrietig", "eenzaam" with "het is"); avoid them as distractors for weather rows.
5. Time spent: about 20 minutes for 100 rows, fit read and 19 row replacements.

### Patterns found

1. **B1 sentences need A1 to B1 words only, and the lists miss everyday words.** `boek`, `soms`, `anders`, `even`, `eens`, `tijdens`, `beetje`, `binnen`, `meer`, `milieu` are not in the A1 to B1 lists or the function-word list; in A1 the same was reported (`vandaag`, `altijd`, `veel`). Adding the adverbs and prepositions (`tijdens`, `anders`, `even`, `eens`, `soms`, `binnen`, `meer`) to `function-words.json` would lift the pass rate for the bulk; `boek` and `milieu` are list gaps (decide: add words or keep avoiding them).
2. **Separable verbs.** Written as infinitives after a modal (`willen ... opzeggen`), `form_not_one_token` is never hit. A finite split verb (`log ... in`) cannot pass; `log` also is not resolved from `inloggen`. Bulk: keep infinitives or `te`-forms.
3. **Distractor reuse.** Cap 7 per distractor word held (most used: `eten` 7, `lamp`, `trein`, `taal`, `deur`, `fles`, `hond`). B1 nouns are mostly specific, so the distractor pool is the A1/A2 nouns (a learner at B1 can exclude them by level); B1 distractors of the same article and field would be a better question but fit the frame more often. Owner decides what the bulk should do.
4. **Cloze yield.** 5 of 100 rows (5%) have no clean question (person-state adjectives, verbs that take any adverbial). Expect the same for the bulk, about 60 of 1164.
5. **Adjective frames.** Colour, size and fullness words fit nearly every "X is ADJ" frame; only feeling adjectives (`moe`, `bang`, `ziek`...) are wrong by meaning for objects. They are limited (about 16 words, cap 7 uses each), so about 110 object-frame adjective rows is the ceiling for one cap; the bulk needs a bigger distractor pool or more `cloze: false`.

### Sensitive words (not written in the pilot)

Skipped because a neutral sentence is hard: `moordenaar`, `tumor`, `diarree`, `schietpartij`, `ontvoering`, `depressief`. Sampled with a neutral sentence: `inbreker`, `buitenlander`, `activist`. Owner decides whether the bulk writes these words or leaves them "no suitable sentence".

### Rows for a human

None left. Open questions are in the list below.

### Owner decisions needed before T-483

1. Add the adverbs and prepositions of pattern 1 to `function-words.json` (a scripts/data change in its own PR), and decide on `boek` and `milieu`.
2. Distractor policy for B1: A1/A2 distractors (as in the pilot) or B1 distractors of the same field; reuse cap 7 or lower.
3. Accept the cloze-false rate (about 5%) and the sensitive-word policy.
4. Bulk size: about 50 s per row for writing and fixing, so 1164 words are about 16 hours of agent time; the PM sets the split (T-483 and T-484).
5. The independent distractor fit check ran (see above); nothing is open on it.

## T-483a: B1 batch 1 (150 words)

Date 2026-12-04. 150 rows, all `reviewed: false`, with tr and en texts in `data/sentences/translations/{tr,en}.json` (also `reviewed: false`, no `review_source`). The blind passes, the DeepL reading and the independent distractor fit check have not run yet.

Order for the next batches: the B1 words of `data/words-own.json` in file order (grouped by category), with the 100 pilot ids skipped. Batch 1 is the first 150 of that list: `noun-doelstelling` to `noun-flatgebouw` (66 work-career, 35 money-banking, 49 housing-contracts). Batch 2 continues with `noun-matras`, `noun-huiseigenaar` and the rest of housing-contracts, then the following category.

| Measure | Value |
|---|---|
| Rows | 150: 92 de-nouns, 19 het-nouns, 26 verbs, 13 adjectives (the categories are verb-heavy in housing and noun-heavy in work, so this differs from the B1 list proportion) |
| Token check, first pass | 114 of 150 (76%); the 36 rejects were all unknown tokens or length (`per`, `stijgt`, `allemaal`, `eerst`, `werktijden`, `hele`, `gebied`, `verslag`, `zaak`, `repareren`, `Nederlands`, `volgens`, `overheid`, `buurman`, `schade`, `pin`, `tas`, `vanuit`, `prachtig`, `zelf`, `af`, `iemand`, `steekt`, `helaas`, `plank`, `vanavond`, `allebei`, `lawaai`, `gezin`, `onduidelijk`, `loon` above level, 3 rows too long) |
| After one rewrite | 150 of 150; none needed a second rewrite, none is left for a human |
| Function-word list | none of `tijdens`, `anders`, `even`, `eens`, `soms`, `binnen`, `meer` was needed, so no row waits for the parallel list update |
| Length | 5 to 9 tokens, at most 52 characters |
| `cloze: false` | 0 rows written; the independent fit check may add some (intransitive verbs `presteren`, `meewerken`, `vergaderen`, `doorzetten`, `bezuinigen` have only intransitive distractors) |
| Sensitive words | none of the 150 is on the list (`moordenaar`, `tumor`, `diarree`, `schietpartij`, `ontvoering`, `depressief` belong to later categories). `staking`, `werkloosheid`, `werkloze`, `bijstand`, `brandweerman`, `schimmel` were written with neutral sentences |
| `sentence-check` / `validate --stage sentences` | 250 of 250 pass / valid (100 pilot + 150) |

Distractor policy (owner decisions 2026-12-04): B1 words only, same part of speech and article, at most 7 uses per word. Verbs with an object have transitive distractors that cannot take that object (`maaien`, `schillen`, `schroeven`, `plukken`, `boren`, `verven`, `vegen`, `isoleren`); adjectives are mixed from weather, shape, taste and other fields (`bewolkt`, `schuin`, `vochtig`, `glad`, `steil`, `zoet`, `rauw`, `bitter`, `pittig`, `draadloos`, `gevuld`, `doof`).

Deviations the fit check should look at:
1. The same field alone cannot give 450 clean distractors under the 7-use cap. Abstract work and money nouns (`bonus`, `deadline`, `premie`, `toeslag`, ...) are used as distractors for concrete, place and person targets, and the reverse: concrete or person nouns (`hamer`, `ladder`, `kantine`, `helm`, `zalm`, `monteur`, ...) for abstract targets. About 40 distractors are B1 nouns of other fields (`helm`, `kabel`, `stekker`, `zalm`, `rots`, `viool`, ...). They are wrong by meaning but easy to spot.
2. Frames that take almost any object ("betalen", "krijgen", "pakken") were avoided where possible; the likeliest weak rows are `noun-bijstand`, `noun-premie`, `noun-donatie`, `noun-polis` (abstract finance nouns as distractors for each other).
3. Some distractors were swapped by script when a word reached 7 uses; the swap picks the least used word of the same type, not by reading the frame. Rows where the writer's own list was replaced are the first to check: `noun-organisator`, `noun-klus`, `noun-tolk`, `noun-secretaresse`, `noun-schuur`, `noun-warmtepomp`, `noun-airco`, `noun-woningbouw`, `noun-huisvesting`, `noun-ventilatie`.
4. The data model has no field for "no suitable sentence"; none was needed in this batch.

### T-483a — independent fit check

Date 2026-12-04. Second reader (content-editor, did not write the rows). All 150 rows read in their sentence frame (450 distractors) with the Dutch sentence, the tr and en texts and the article of every noun distractor. FIT = the sentence is sensible with the distractor; WEAK = grammar or a likely reading gives the answer away (a count noun after "veel" or without an article, a person where the frame is a thing, a possessable object where anything can be given); OK = neither.

| Result | Distractors |
|---|---|
| FIT | 19 |
| WEAK | 38 |
| OK | 393 |
| Wrong article or form (noun distractors, target articles) | 0 (all 450 distractors keep the target's article; the 150 target articles match the word list) |
| Sentences changed | 2 (`noun-leiderschap` frame, `noun-krediet` naturalness) |
| Translations changed | 5 (tr: leiderschap, krediet, deskundig, haalbaar, beleggen; en: leiderschap, krediet) |
| `cloze: false` added | 0 (every frame had a clean set after replacement) |

All 57 FIT and WEAK distractors were replaced (27 rows changed, 25 with new distractors only). No word is over 7 uses; `sentence-check` passes 250 of 250, `validate --stage sentences` is valid, `reviewed` stays `false`. The 12 rows the writer listed as risky are all among the OK or changed rows below; the writer's script-swapped rows `noun-schuur`, `noun-warmtepomp`, `noun-airco`, `noun-ventilatie`, `noun-tolk`, `noun-secretaresse` were read first: only `noun-ventilatie` needed a change.

FIT (19): `noun-leiderschap` tapijt, aardgas, gereedschap ("een cursus over ..." takes any topic); `noun-financiering` fotograaf, monteur ("De monteur van het project is nog niet klaar"); `noun-erfenis` donatie ("een grote donatie van haar oom"); `verb-monteren` verven ("de nieuwe kast verven"); `verb-opknappen` verven; `verb-isoleren` vegen ("het dak vegen"); `verb-boren` verven; `noun-belegging` fotograaf ("Een goede fotograaf levert geld op"); `noun-woningmarkt` tent ("De tent is druk"); `noun-woonruimte` hypotheek ("te klein voor ons"); `noun-huisvesting` schuur; `noun-woningbouw` aannemer ("De aannemer in onze stad groeit"); `noun-toeslag` helm, rugzak ("een rugzak van de gemeente"); `noun-donatie` ketting, mand (a possession can be donated).

WEAK (38): 19 grammar giveaways, where the target is an abstract mass noun and the distractors are count nouns that cannot stand there: `noun-waardering` and `noun-expertise` ("veel" + singular count noun), `noun-feedback` ("graag" + bare count noun), `noun-rijkdom` (sentence-initial bare noun), `noun-baksteen` ("van rode ..." material slot), `noun-ventilatie` (bare noun after "Goede"), `noun-bankrekening` werkloosheid ("een nieuwe werkloosheid"). The other 19: persons or firms where an object is wanted (`noun-huisvesting` technicus, secretaresse; `noun-woningbouw` notaris, bewaker; `noun-ventilator` brandweerman, fotograaf make noise; `noun-woonruimte` wachtlijst; `noun-financiering` kraan; `noun-belegging` roos, microfoon), plausible readings (`noun-conferentie` werkplaats "begint om negen uur"; `noun-medewerking` erfenis; `noun-donatie` zeep; `noun-toeslag` laars), and verbs that nearly fit the object (`verb-inschatten` tillen "de kosten niet tillen"; `verb-boren` isoleren; `verb-opknappen` vegen; `verb-maaien` verven, vegen).

Replacements, by pattern:
1. Mass-noun slots (waardering, expertise, feedback, rijkdom, baksteen, ventilatie) now use mass nouns of the same article that are absurd there: `saus`, `voeding`, `modder`, `uitstoot`, `droogte`, `zeep`, `mosterd`, `warmte`, `vorst`. `noun-leiderschap` got a new frame, "Onze baas heeft veel leiderschap." (the old "cursus over" frame took any het noun), with het mass nouns `katoen`, `karton`, `aardgas`.
2. Person, firm and object slots use words that cannot play the role: nature (`rots`, `beek`, `vijver`, `vlinder`, `geit`, `tijger`, `schildpad`, `roos`, `kers`) and cables and gadgets (`stekker`, `kabel`, `oplader`, `printer`, `microfoon`, `poster`). Persons (`notaris`, `secretaresse`, `bewaker`) only where the frame wants a thing ("De ... is te klein voor ons").
3. Transitive verb frames use five new B1 verbs that are absurd with the object: `breien`, `oogsten`, `zaaien`, `kopiëren`, and `plukken` (already in the pool). They take pressure off the capped `verven`, `vegen`, `boren`, `schroeven`, `maaien`.
4. The writer's note on 40 borrowed other-field distractors holds: they are mostly OK because they do not fit the gap. Where a borrowed word fitted (the cases above), it was swapped; no row keeps a borrowed noun that fits.

Sentence fixes (2):
- `noun-leiderschap`: "Hij volgt een cursus over leiderschap." to "Onze baas heeft veel leiderschap." (frame fix, see above). tr "Patronumuzun çok liderliği var.", en "Our boss has a lot of leadership."
- `noun-krediet`: "Bij de bank neem ik een krediet." to "Ik heb een krediet bij de bank." ("een krediet nemen" is not the usual collocation). tr "Bankada bir kredim var.", en "I have a loan from the bank."

Translation fixes (3, sentence unchanged):
- `adj-deskundig` tr "Tamircimiz konusunda çok uzman." (the word gloss "konusunda uzman" was pasted into the sentence, no object) to "Tamircimiz çok uzman."
- `adj-haalbaar` tr "yapılabilir değil" (unnatural) to "Bu plan bizim için uygulanabilir değil."
- `verb-beleggen` tr "Parasını akıllıca yatırmak istiyor." ("yatırmak" is "to deposit") to "Parasıyla akıllıca yatırım yapmak istiyor."

Checked and left (style or list level, not changed): `noun-werkvloer` tr "çalışma ortamı" and `noun-vergoeding` tr "tazminat" follow the stored word glosses (tazminat is damages; "geri ödeme" would suit a travel refund better, an owner question for the word list); `noun-expertise` "expertise met geld" is a little stiff but correct; `noun-bijlage` "in de bijlage van de brief" is fine (a letter's "bijlage bij" is also used); `noun-onderdak` could drop "een" (both are correct); `noun-nieuwbouw` distractors (kabel, stekker, printer) are things one buys, but "liever ... dan een oud huis" makes them absurd; `noun-vacature` hamer, ladder, kraan could be advertised in a newspaper but not as "interessante"; `noun-comfort` aardgas, gereedschap, alarm are mass nouns after "veel" and absurd for a hotel; kept.

Changed rows (27): noun-waardering, noun-conferentie, noun-leiderschap, noun-medewerking, verb-inschatten, noun-expertise, noun-feedback, noun-financiering, noun-rijkdom, noun-erfenis, noun-toeslag, noun-donatie, noun-krediet, noun-bankrekening, noun-belegging, verb-isoleren, noun-baksteen, verb-monteren, noun-ventilatie, verb-opknappen, noun-huisvesting, verb-boren, noun-woningbouw, noun-woningmarkt, verb-maaien, noun-ventilator, noun-woonruimte. Translation-only rows: adj-deskundig, adj-haalbaar, verb-beleggen. The writer's blind sheets in `review/` hold the Dutch lemma and pivot text only; the two krediet and leiderschap sentence changes change the pivot text there, so the blind pivot and Dutch sheets for those two rows (and the tr/en pivot sheets for beleggen, deskundig, haalbaar) must be regenerated before the blind passes run.

Patterns for the next batches:
1. Mass or abstract targets ("veel X", "graag X", a bare noun at the start) need mass-noun distractors; count nouns give the answer away. Write the frame so an article is present or use mass distractors from the start.
2. "Een cursus over ...", "van het project", "van de gemeente", "in onze stad groeit" accept almost any noun; avoid these frames or use `cloze: false`.
3. Person and firm nouns as distractors for a thing frame are risky in "X maakt herrie", "X groeit", "X is te klein". Use nature or gadget nouns.
4. Transitive verbs: the capped verbs (`verven`, `vegen`, `boren`, `schroeven`, `maaien`, `plukken`, `vouwen`, `schillen`) now carry 7 uses; the next batches need a fresh pool (`breien`, `oogsten`, `zaaien`, `kopiëren`, `blussen`, `smeren`, `proeven`, `scheren`) and must check "verven" and "vegen" against building and garden objects, where they fit.
5. Time: about 25 minutes for 150 rows (read plus 27 row edits).
