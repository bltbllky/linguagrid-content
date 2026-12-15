# Blind passes, A2 stories batch 4 (a2-31 to a2-40, 157 sentences)
Recipe = pilot (`review/stories-a2-README-blind.md`, PR #168). Run: 4 independent Sonnet runs, one input each, each in an empty
scratch folder with only its input; no run sees the repo, translations, another pass's input/output or this README's notes.
Commit all four outputs before comparing.

| Folder | Input | Input columns | Output file (write next to input) | Output columns |
|---|---|---|---|---|
| tr-nl | stories-a2b4-blind-tr-nl.csv | id,dutch,context_prev | stories-a2b4-blind-tr-nl-out.csv | id,dutch,tr_blind_nl |
| tr-pivot | stories-a2b4-blind-tr-pivot.csv | id,dutch,english | stories-a2b4-blind-tr-pivot-out.csv | id,dutch,english,tr_blind_pivot |
| en-nl | stories-a2b4-blind-en-nl.csv | id,dutch,context_prev | stories-a2b4-blind-en-nl-out.csv | id,dutch,en_blind_nl |
| en-pivot | stories-a2b4-blind-en-pivot.csv | id,dutch,turkish | stories-a2b4-blind-en-pivot-out.csv | id,dutch,turkish,en_blind_pivot |

Each input has 157 rows plus the header, ids a2-31-01 .. a2-40-xx, story order.

## Instruction, Dutch-only passes (tr-nl, en-nl) -- replace <LANG> with Turkish or English, <COL> with tr_blind_nl or en_blind_nl
Each row is one sentence of a short Dutch story for A2 learners, in story order; `context_prev` is the sentence before it in the
same story. Translate `dutch` (only that column) into natural <LANG>, one sentence per row, using the context to resolve
pronouns and tense. Keep the row order and the id column, change nothing else, do not look at any other file. Output a CSV with
the columns `id,dutch,<COL>`.

## Instruction, pivot passes (tr-pivot, en-pivot) -- tr-pivot: given English, write Turkish; en-pivot: given Turkish, write English
Each row has an id, a Dutch sentence from a short A2 story (rows in story order) and the same sentence in <English|Turkish>.
Write one natural <Turkish|English> translation per row, one sentence, keep the row order and the id column, change nothing
else, do not look at any other file. Output a CSV with the columns `id,dutch,english,tr_blind_pivot` (tr-pivot) or
`id,dutch,turkish,en_blind_pivot` (en-pivot).
