# Reading 50 Ukrainian words: task sheet

Thank you for helping. This takes about 30 to 45 minutes.

## What this is
LinguaGrid is a word-puzzle app for people who learn Dutch. Every Dutch word is shown to the learner with a short
Ukrainian text (the meaning of the word). The Ukrainian was prepared with machine help and checked by other programs, but
**no person who reads Ukrainian has checked it yet**. We want you to tell us how many of these texts are wrong or sound odd.

## What you do
Open `uk-native-read-sample.csv` (any spreadsheet program, or a text editor). It has 50 rows. Each row has:

- `dutch`: the Dutch word (an infinitive for verbs);
- `english`: a short English meaning, only to help you; you do not need to know Dutch;
- `ukrainian`: the text the learner sees. This is what you judge.

For each row, write one mark in the `verdict` column:

| Mark | Meaning |
|---|---|
| `OK` | A Ukrainian speaker would understand it as the meaning of the Dutch word; natural and correct. |
| `X` | Wrong meaning, wrong word class (for example a noun for a verb), a mistake in spelling or grammar, or wording nobody uses. |
| `?` | Understandable, but you are not sure or it sounds odd. |

The `note` column is optional: a few words on what is wrong or what you would write ("better: ...").
You do not need to correct every row.

## What counts as an error (`X`)
- the text does not match the Dutch word or the English hint;
- a rare or old-fashioned sense where the everyday one is meant;
- a verb that is not in the infinitive, or an adjective or noun in an unnatural form;
- spelling, case or stress-related mistakes, or words from Russian where a Ukrainian word exists;
- the brackets are fine: they only tell the learner which sense is meant (for example "ніжний" for "tender (gentle)").

Not an error: a synonym that you would choose instead, if the shown word is also correct and common.
The texts are short on purpose; one plain word is `OK`.

## Privacy and terms
- We collect only your marks and notes. No name, contact detail or other personal data is recorded.
- You are recorded only as "Reader 1, native Ukrainian speaker", with the date you read the sheet.
- This is unpaid and voluntary, with no obligations; you may stop at any time.

## How to return it
Save the file and give it back to the person who gave it to you. That is all.

---

## For the owner (not for the reader)
Prepared by the content editor, 2026-12-13. Nothing is sent, no checker is named, and no `reviewed` flag or data file is touched.

1. Hand over only this file and `uk-native-read-sample.csv`. Never hand over `uk-native-read-key.csv` (row to word id and level).
2. **Draw:** content release 7 (`content_version` 7, `277f5f1`), pool = Ukrainian texts whose source row in `data/translations/uk.json`
   has `reviewed: true` and `review_source: "roundtrip"` (4,069 words; the 63 `owner` rows are left out because you read them).
   Seed `20261213`; same PRNG and partial Fisher-Yates over the sorted ids as the draw in `docs/release/content-check.md` (app repo).
   The first 50 of the shuffle are the sheet (A1 7, A2 15, B1 15, B2 13), the next 30 (rows 51 to 80 of the key file) are the extension.
3. **Rule (ADR-012 rule 8, ADR-019 rule 5, the 50-word form of ADR-012 rule 7):** 0 or 1 `X` in the 50 passes; 2 or more fail.
   `?` is not counted; the PM lists each `?` with its note for you. A pass clears the "beta" label for `uk` only when you also decide
   that (the manifest flag `reader_checked`, a release step). A fail sends the language back to your decision under ADR-012 rule 7.
   The extension of 30 is not part of the 50-word rule; keep it if you later want a re-read after fixes.
4. Give the returned file to the PM. The PM writes `review/uk-native-read.md` (Reader 1, date, verdicts, error count) and the tally row in `review/spot-check-tally.csv`.
5. `X` rows are fixed later in a normal content PR; the reader is not asked again unless the rule says so.
6. This reads one language level-mixed, words only. Ukrainian sentences do not exist (ADR-029 rule 7), and the store text read is a separate job (`docs/release/store-uk.md` keeps "not cleared").
