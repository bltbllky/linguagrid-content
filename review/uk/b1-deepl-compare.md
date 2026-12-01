# Ukrainian B1: full DeepL comparison (2026-12-01)

**Why this check:** the owner cannot judge Ukrainian (owner, 2026-12-01). As for A1 and A2, DeepL on every row replaces the
owner spot check. The owner gets only the rows the round trip flags (ADR-012 rule 5) and sees DeepL's reading as advisory.

## Words (1,164)

**Method:** `npm run mt-check -- --live --lang uk --ids <all 1,164 uk B1 ids>` sent each Dutch word to DeepL (nl→uk; 24
requests, 11,852 characters). Nouns carried their article. A script compared DeepL's output with `data/translations/uk.json`
after the editor's fixes. Before comparing, it ignored case, the apostrophe variant and glosses in brackets. The raw output
stays in the git-ignored `review/mt-check/`. The reading is in the `deepl` column of `review/roundtrip-uk-b1/result.csv`.
`deepl_same` is left blank there: `three-readers` reads "yes" as released.

**Result:**

| Outcome | Rows | What it means |
|---|---|---|
| Same | 688 | DeepL wrote the same text. |
| Different | 476 | Listed with the editor verdict in `b1-deepl-compare.csv`. |

**The 476 different rows:**

| Verdict | Rows | Examples |
|---|---|---|
| Keep: grammar or synonym | 436 | Another verb aspect (`виправляти` and `виправити`). Another word class: an adverb for an adjective (`терміновий` and `терміново`), a noun for a verb (`сканувати` and `сканування`). Synonyms (`роутер` and `маршрутизатор`, `усмішка` and `посмішка`). |
| Keep: DeepL wrong sense | 29 | DeepL read another meaning of the bare Dutch word: stom became "німий" (mute), gemeen "загалом" (in general), alert "сповіщення" (notification), abstract "анотація" (summary), knoop "вузол" (knot), daten "дати", ondertitel "підзаголовок" (subheading), drinkwater "п'яна вода". Our text follows the owner-reviewed en/tr sense, and the blind pivot confirms it. |
| Changed by the editor | 4 | duurzaamheid, uploaden, streamen and namiddag; reasons are in `b1.findings.md`. |
| Owner rows | 7 | toeslag, schema, bevallen, laden, uitvallen, omkeren and exclusief. The other 6 owner rows (heup, glad and the 4 article questions) have the same DeepL text. |

**Limit:** this is a machine-plus-editor check, not a native speaker's review. It catches wrong senses and wrong words. It does
not judge style.
