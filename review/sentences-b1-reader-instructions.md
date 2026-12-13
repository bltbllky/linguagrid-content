# Reading 100 Dutch sentences: task sheet

Thank you for helping. This takes about one hour.

## What this is
LinguaGrid is a word-puzzle app for people learning Dutch; each word comes with one short example sentence.
The sentences were written by a computer program and checked, but not yet by a native Dutch speaker.
We want a native speaker to tell us how many of them sound wrong.

## What you do
Open `sentences-b1-reader-sample.csv` (any spreadsheet program, or a text editor). It has 100 rows, one Dutch sentence per row.
The `level` column only says how hard the sentence is meant to be (A2 = basic, B1 = intermediate); you can ignore it.

For each sentence, write one mark in the `verdict` column:

| Mark | Meaning |
|---|---|
| `OK` | A Dutch speaker could say or write this. |
| `X` | A Dutch speaker would not say it this way, or it is wrong. |
| `?` | Odd, but understandable. |

The `note` column is optional: a few words on what is wrong (for example "het, not de" or "nobody says this").
You do not need to correct the sentence.

## What counts as an error (`X`)
- unnatural wording: correct grammar, but no Dutch speaker would say it;
- wrong word order;
- a wrong article (de/het) or a word used in the wrong sense;
- the wrong register (far too formal or too slangy for an everyday sentence).

Not an error: a spelling preference, or a different phrasing that you would choose but that is also fine.
The sentences are simple on purpose; plain or a little textbook-like is `OK`.

## Privacy and terms
- We collect only your marks and notes. No name, contact detail or other personal data is recorded.
- You are recorded only as "Reader 1, native Dutch speaker", with the date you read the sheet.
- This is unpaid and voluntary, with no obligations; you may stop at any time.

## How to return it
Save the file and give it back to the person who gave it to you. That is all.

---

## For the owner (not for the reader)
1. Hand over only this file and `sentences-b1-reader-sample.csv`; never `sentences-b1-reader-key.csv` (row to word id).
2. Errors are counted per level, 50 sentences each: 4% of 50 is 2, so 0 to 2 `X` passes a level and 3 or more fails it (for all
   100 rows the same 4% means more than 4 `X`). `?` is not counted as an error; the PM lists each `?` with its note for you.
3. A failing level falls back to a mixed sentence source (ADR-026), not to shipping; a pass on both levels clears the native-read gate of the B1 sentence release (T-486).
4. Give the returned file to the PM. The PM writes `review/sentences-b1-reader.md` (Reader 1, date, verdicts, error count per level) and the tally rows in `review/spot-check-tally.csv`.
5. The `X` rows are fixed later in a normal content PR; the reader is not asked again.
