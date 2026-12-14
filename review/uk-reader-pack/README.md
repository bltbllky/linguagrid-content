# Ukrainian reader pack (P-20 / N-12): owner and PM side, not for the reader

Files only. Nothing is sent, no reader is named, no data file and no `reviewed` flag is touched.

## What goes to the reader (4 files, from two repos)
| File | Repo | Note |
|---|---|---|
| `review/uk-reader-pack/uk-reader-instructions.md` | content | one page, English |
| `review/uk-reader-pack/uk-native-read-sample.csv` | content | byte copy of `review/uk-native-read-sample.csv` (PR #173), sha256 `424b7ba4047fda441fe194d501788f119063214362049482712d0f5b609495e1` |
| `docs/release/uk-reader-pack/uk-store-lines-1.5.0.csv` | app | the 10 uk strings of `docs/release/store-1.5.0.json`, sha256 `db793fb3e646f4e352afc6c5d9d80d5e6ea67b49c83bad1105d63b7f71ac9464` |
| `review/uk-reader-pack/note-for-ukrainian-reader.md` | content | the cover message; paste it into the mail or chat |

Never send `review/uk-native-read-key.csv` (row to word id and level) or this README. The older
`review/uk-native-read-instructions.md` stays as the owner-side rule record; the reader uses the new page. Time: the old page
says 30 to 45 minutes for the 50 words alone; the new page says 20 to 30 minutes for both parts (the plan's figure). If the
reader reports a longer time, say so in the tally note.

## Rules (unchanged)
- Part 1, the 50 words: ADR-012 rule 8 and ADR-019 rule 5. 0 or 1 `X` passes, 2 or more fail; `?` is not counted. The extension
  of 30 (rows 51 to 80 of the key file) stays unused unless the owner wants a re-read.
- Part 2, the store lines: not a pass or fail count. `X` and `?` rows go to the owner as copy changes in `store-listing.md` and
  `store-1.5.0.json` (T-492 text, same strings in both). The store text stays "not cleared" (`docs/release/store-uk.md`) until
  the reader has read it and the owner has decided; the beta sentences go only with `reader_checked` and a store text update.
- The checker is a person the owner names; naming the reader and sending the pack are the owner's (hands).

## When the file comes back
1. Give both files to the PM. The PM writes `review/uk-native-read.md` (Reader 1, date, verdicts, error count) and the tally row
   in `review/spot-check-tally.csv`, as in the old owner notes.
2. The PM copies the Part 2 verdicts into `docs/release/copy-check-store-uk-1.5.0.md` for the owner.
