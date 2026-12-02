# Ukrainian B2: full DeepL comparison (2026-12-01)

**Why this check:** the owner cannot judge Ukrainian (owner, 2026-12-01). As for A1 to B1, DeepL on every row replaces the
owner spot check. The owner gets only the rows the round trip flags (ADR-012 rule 5) and sees DeepL's reading as advisory.

## Words (1,572)

**Method:** `npm run mt-check -- --stage b2 --lang uk --ids <all 1,572 B2 ids>` sent each Dutch word to DeepL (nl→uk; 32
requests, 16,869 characters; the account had used 108,610 of 1,000,000 characters before the run). Nouns carried their
article. A script compared DeepL's output with `data/b2/translations/uk.json`. Before comparing, it ignored case, the
apostrophe variant and glosses in brackets; a shared head word counts as the same. The raw output stays in the git-ignored
`review/mt-check/`. The reading is in the `deepl` column of `review/roundtrip-uk-b2/result.csv`. `deepl_same` is left blank
there: `three-readers` reads "yes" as released.

**Result:**

| Outcome | Rows | What it means |
|---|---|---|
| Same | 781 | DeepL wrote the same text. |
| Different | 791 | Listed with the editor verdict in `b2-deepl-compare.csv`. |

**The 791 different rows:**

| Verdict | Rows | Examples |
|---|---|---|
| Keep: grammar or synonym | 723 | Another verb aspect (`скасовувати` and `скасувати`). Another word class: an adverb for an adjective (`недбалий` and `недбало`), a noun for a verb (`архівувати` and `архівування`). Synonyms (`мовознавство` and `лінгвістика`, `кумівство` and `непотизм`). |
| Keep: DeepL wrong sense | 53 | DeepL read another meaning of the bare Dutch word, or a word that looks like it: heling became "одужання" (healing), bestelen "замовити" (bestellen), inenten "континенти", lobby "вестибюль" (hall), lonen "заробітна плата" (wages), staven "прутки" (rods), dwarsligger "поперечна балка" (railway sleeper), afgezaagd "відпиляний" (sawn off), polderen "полдер". Our text follows the owner-reviewed en/tr sense, and the blind pivot confirms it. |
| Changed by the editor | 0 | No text was changed in this step. |
| Owner rows | 15 | The 13 round-trip mismatch rows and the article rows wederhoor and tact. The other 6 owner rows (portfolio, cholesterol, reuma, compost, sjabloon, hiaat) are article questions; DeepL wrote the same Ukrainian text for them. |

## Category titles (16)

mt-check reads words only, so the 16 English B2 titles went to DeepL in one request (en→uk, 318 characters).
In 11 titles DeepL wrote our text (Наука та здоровʼя differs only in the apostrophe). In 5 it wrote a synonym, and we keep
our text: Право та управління (DeepL "державне управління"), Довкілля та енергетика ("Екологія"; B1 already uses
Довкілля), Технології та медіа ("ЗМІ"), Освіта та дослідження ("наукові дослідження"), Подорожі та транспорт
("мобільність"; транспорт is the everyday word).

**Limit:** this is a machine-plus-editor check, not a native speaker's review. It catches wrong senses and wrong words. It does
not judge style.
