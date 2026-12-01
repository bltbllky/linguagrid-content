# Ukrainian A2: full DeepL comparison (2026-12-01)

**Why this check:** the owner cannot judge Ukrainian (owner, 2026-12-01). As for A1 (`a1-deepl-compare.md`), DeepL on every
row replaces the owner spot check. The owner gets only the rows that stay unclear after the three readers (blind pivot,
blind Dutch, DeepL).

## Words (988)

**Method:** `npm run mt-check -- --live --lang uk --ids <all 988 uk A2 ids>` sent each Dutch word to DeepL (nl→uk; 20
requests, 8,537 characters). Nouns carried their article. A script compared DeepL's output with `data/translations/uk.json`
after the editor's fixes. Before comparing, it ignored case, the apostrophe variant and glosses in brackets. The raw output
stays in the git-ignored `review/mt-check/`. The reading is in the `deepl` column of `review/roundtrip-uk-a2/result.csv`.

**Result:**

| Outcome | Rows | What it means |
|---|---|---|
| Same | 651 | DeepL wrote the same text (3 of them after an editor fix: oefenen, tellen, beurt). |
| Different | 337 | Listed with the editor verdict in `a2-deepl-compare.csv`. |

**The 337 different rows:**

| Verdict | Rows | Examples |
|---|---|---|
| Keep: grammar or synonym | 272 | Another verb aspect (`повторювати` and `повторити`). Another word class: an adverb for an adjective (`важливий` and `важливо`), a noun for a verb (`кашляти` and `кашель`). Synonyms (`фабрика` and `завод`, `піаніно` and `фортепіано`). In all 272 rows both blind readers agree with our text or are close to it. |
| Keep: DeepL wrong sense | 57 | DeepL read another meaning of the bare Dutch word: slang became "шланг" (hose), golf "гольф", eng "англійською", liegen "лежати", merken "бренди", trappen "сходи", tekenen "підписувати", uitspraak "вирок". Our text follows the owner-reviewed en/tr sense, and the blind pivot confirms it. |
| Changed by the editor | 6 | makelaar, punt, boodschap, erg, rekenen and schelen; reasons are in `a2.findings.md`. |
| Owner rows | 2 | bank and herstellen. The other 5 owner rows are article questions where DeepL is the same. |

**Limit:** this is a machine-plus-editor check, not a native speaker's review. It catches wrong senses and wrong words. It does
not judge style.
