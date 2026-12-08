# T-483b — independent fit check (B1 batch 2, 140 rows)

Date 2026-12-08. Second reader (content-editor, did not write the rows). All 140 rows read in their sentence frame (420 distractors) with the Dutch sentence, the tr and en texts and the level, part of speech, article and field of every distractor. FIT = the sentence is sensible with the distractor; WEAK = it half fits: a likely second reading, a natural phrase that only the other clause excludes, or grammar that gives the answer away (a bare count noun in a mass-noun slot); OK = neither. Same shape as the "T-483a — independent fit check" section of `data/sentences/pilot-findings.md`.

| Result | Distractors |
|---|---|
| FIT | 2 |
| WEAK | 26 |
| OK | 392 |
| Wrong level, part of speech or article | 0 (all 420 distractors are B1, of the target's part of speech, and noun distractors keep the target's article; checked by script against `data/words*.json` and `data/annotations.json`) |
| Sentences changed | 0 |
| Translations changed | 0 |
| `cloze: false` added | 0 (every frame had a clean set after replacement) |

All 28 FIT and WEAK distractors were replaced (23 rows changed, distractors only). No word is over 7 uses over the B1 rows (plural forms in `noun-nagel` counted with their lemma); `sentence-check` passes 390 of 390, `validate --stage sentences` is valid, `reviewed` stays `false`. No pilot or batch 1 row was touched.

FIT (2): `noun-aanklager` inbraak, overtreding ("De inbraak vraagt om een lange celstraf": "vragen om" also means "to call for").

WEAK (26):
- A natural phrase that only the other clause excludes (8): `noun-geheugen` gehoor, gebit, dieet ("ik heb een slecht gehoor/gebit/dieet" are normal clauses and the comma gives no causal link to "Ik vergeet veel"); `noun-gehoor` geheugen (a grandfather with a bad memory); `adj-doof` verkouden (blocked ears: "is verkouden en hoort mij niet"); `noun-dierenarts` psycholoog (a person one goes to; only "hond" excludes it); `noun-ambassade` rechtszaal (a place one goes to); `noun-overtreding` diefstal (another kind of offence: wrong by legal class only).
- A likely second reading (13): `noun-ingreep` heup (surgeons "doen een heup"); `noun-darm` heup (food "gaat naar de heupen"); `noun-nier` elleboog ("een elleboog krijgen" = to be elbowed); `noun-hoest` chirurg ("al een week een vervelende chirurg"); `noun-handicap` griepprik (a jab as a cause of not walking); `noun-ontspanning` diabetes ("Voor diabetes ga ik zwemmen"); `noun-vermoeidheid` ontspanning ("Door ontspanning maakt hij fouten"); `adj-misselijk` doof (noise), giftig ("giftig worden" = to get furious); `adj-strafbaar` ongeldig; `adj-legaal` onschuldig ("harmless"); `noun-herstel` verpleeghuis (a stay that "duurt lang"); `noun-rechtspraak` registratie ("is eerlijk").
- "Na de/zijn ..." takes any event noun (2): `noun-veroordeling` goedkeuring; `noun-aanhouding` goedkeuring.
- A place reading of "in een ..." (2): `noun-testament` stadhuis, stadsdeel ("schrijft zijn wensen in een stadhuis").
- Grammar giveaway (1): `noun-goedkeuring` celstraf (a bare count noun in the mass slot "heb je ... nodig"; the word was also at the cap).

Replacements (old to new), all B1, same part of speech and article; same field except the three marked:

| word_id | replaced | new |
|---|---|---|
| noun-herstel | verpleeghuis | hulpmiddel |
| noun-geheugen | gehoor, gebit, dieet | litteken, letsel, trauma |
| noun-gehoor | geheugen | dieet |
| noun-ingreep | heup | bacterie |
| noun-hoest | chirurg | dosis |
| noun-handicap | griepprik | psychiater |
| noun-darm | heup | nagel |
| noun-nier | elleboog | spier |
| noun-dierenarts | psycholoog | breuk |
| noun-ontspanning | diabetes | adem |
| noun-vermoeidheid | ontspanning | beterschap |
| adj-doof | verkouden | chronisch |
| adj-misselijk | doof, giftig | acuut, chronisch |
| noun-overtreding | diefstal | aanklacht |
| noun-goedkeuring | celstraf | veroordeling |
| adj-strafbaar | ongeldig | besmettelijk (health; the law field's other adjectives fit: `legaal`, `onschuldig`, `opzettelijk`) |
| noun-testament | stadhuis, stadsdeel | strafblad, bezwaar |
| noun-veroordeling | goedkeuring | wijkagent |
| adj-legaal | onschuldig | giftig (health; `strafbaar` and `ongeldig` fit) |
| noun-ambassade | rechtszaal | verdenking |
| noun-aanhouding | goedkeuring | voorziening |
| noun-aanklager | inbraak, overtreding | registratie, goedkeuring |
| noun-rechtspraak | registratie | diefstal |

`adj-strafbaar` now has two health adjectives (`besmettelijk`, `erfelijk`) beside `levenslang`; the law field has only six adjectives and three of them fit the frame.

The writer's flagged patterns, as read:
1. "Plausible on purpose" (7 rows): `noun-geheugen`, `noun-gehoor`, `noun-overtreding`, `noun-ambassade`, `noun-dierenarts`, `noun-vermoeidheid` were WEAK and are fixed above. `noun-gebit` is left: "De tandarts zegt dat mijn gehoor/geheugen gezond is" is excluded by the subject of the same clause, not by a loose second clause.
2. "Easy to spot" person rows (10): all OK. A thing in a person slot does not fit; the only exception is `noun-aanklager` (FIT above).
3. Bare mass-noun slots (15 rows): OK except `noun-goedkeuring` celstraf. `noun-beterschap` bloeddruk after "veel" is odd but not a grammar error (a mass noun) and absurd as a wish; kept. `noun-hygiëne` and `noun-preventie` keep `verslaving`, `verkoudheid`, `hoest` after "Goede": abstract nouns that can stand bare, wrong by meaning.
4. The five intransitive verb rows (`verb-plassen`, `verb-zweten`, `verb-niezen`, `verb-ademen`, `verb-inbreken`) and `verb-bevallen`, `verb-prikken`: all OK, no `cloze: false` needed. The frame excludes the other body verbs ("Door mijn neus ... zweten", "in het ziekenhuis ... niezen", "Door de bloemen ... plassen"), and the borrowed `inbreken`, `bloeien`, `smelten`, `afstuderen` do not fit. The borrowed words stay: the health field has only seven verbs and the two that are left for each frame (`niezen`/`zweten` in `verb-plassen`, for example) would be FIT.
5. Transitive law verbs: OK. `verb-verstrekken` (ondervragen, beroven, vaccineren need a person as object) and `verb-uitschrijven` (overtreden, verstrekken, zaaien) are clean; `verb-beroven` uitschrijven ("een toerist uitschrijven") is odd enough to keep.
6. Adjectives: `adj-levenslang` is an adverb slot ("is ... geldig"); onschuldig, strafbaar, opzettelijk can all stand there by form and none makes sense; OK. `adj-lichamelijk` is attributive before the het-noun "werk" with no article, so the uninflected distractors are correct by form and wrong by meaning; OK.
7. `noun-nagel`: the plural form `nagels` with the plural distractors `nieren`, `spieren`, `heupen` is consistent and clean; OK. Counted with their lemmas, `nier` is at 6, `spier` at 5, `heup` at 5 uses.
8. Housing rows 1 to 5: OK; all distractors are housing nouns of the right article and none fits ("Zij willen een brievenbus, geen huurwoning" is excluded by the contrast).

Checked and left: `noun-gehoor` gebit ("praat hard, want zijn gebit is slecht": no causal sense); `verb-prikken` niezen ("in mijn arm niezen" exists as hygiene advice, but not for a doctor and "mijn arm"); `noun-verkoudheid` nier, chirurg ("Met een nier/chirurg blijf ik liever thuis"); `adj-acuut` and `adj-chronisch` doof ("dove pijn" is not the usual phrase; "doffe pijn" is); `noun-bloeding` psycholoog; `noun-stempel` minderjarige; `noun-jurist` ambassade; `noun-vonnis` wetsvoorstel; `verb-zweten` plassen. None of these gives a sensible sentence.

Patterns for the next batches:
1. Two clauses joined by a comma do not exclude a distractor that makes a normal clause on its own ("ik heb een slecht ..."). Use "want", "dus" or a subject that fixes the field ("De tandarts zegt dat ..."), or pick distractors that fail inside the clause.
2. "Na de ...", "Door (zijn) ...", "Voor ... ga ik" take most event and state nouns; give these frames people, places and objects as distractors, not other events or conditions.
3. Body parts are risky in "doet een ...", "krijgt een ...", "gaat naar de ..." (operations, blows, idioms); organs and joints differ, so read each one.
4. "vragen om", "zeggen", "maken" accept abstract subjects; a person frame needs a verb only a person can do, or object distractors that cannot "call for" anything.
5. The law field has 6 adjectives and 9 het-nouns; rows there will keep borrowing from health. The words at the cap after this check: `ambassade`, `stempel`, `erfelijk`, `wang`, `verkoudheid`, `smelten`, `overtreden` (7); `rechtszaal`, `celstraf`, `gebit`, `doof` dropped to 6.
6. Time: about 25 minutes for 140 rows (read plus 23 row edits).

Blind sheets: `review/sentences-b1b-{tr,en}-blind-{nl,pivot}.csv` (140 rows each) were exported after this check with `npm run export-review -- --stage sentences B1` and filtered to the batch ids, as `review/sentences-b1a-README.md` says; reader instructions and commands are in `review/sentences-b1b-README.md`. The export script has no batch or `--ids` option: it writes the whole B1 level (390 rows) as `sentences-b1-*.csv`, so the filter and rename are a separate step each batch.
