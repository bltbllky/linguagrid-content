# Arabic spot-check reader pack (P-431): PM side, not for the reader

Docs only. No reader is named (owner question Q22), nothing is sent, no CSV, `ar.json` or `reviewed` flag is touched.
The reader-facing text is the section "Page for the reader" below; paste it into the mail or chat. Never send the rest.

## Who the reader is and what they are asked
- A person the owner names who **reads Arabic** (Modern Standard Arabic, with vowel marks). The owner reads English only
  (ADR-032), so the owner cannot do this read. Dutch is not needed: each row carries the Dutch word and an English gloss.
- Task: judge only the Arabic text (`our_ar`) against the Dutch word and the English gloss. Per row write `yes`, `ok` or
  `wrong`, and for `wrong` give the fix. Nothing is imported from this read yet.
- Naming the reader and sending the pack are the owner's (hands). A paid check stays the owner's decision (ADR-029 option 3 form).

## How the spot check works (ADR-012 rule 8, ADR-019 rule 5, `scripts/spot-check.ts` `judge`)
1. The reader first reads the 20 `initial` rows.
2. 0 errors in the 20: pass. 1 error: read the 30 `extension` rows too (50 in all). 2 or more errors in the 20: fail, stop.
3. After all 50: 0 or 1 errors pass, 2 or more fail. A fail stops the import for that batch (ADR-019); it is not a
   release decision, which stays the owner's.

| Sheet | Batch | Seed | Pool (OK rows) | Rows in file |
|---|---|---|---|---|
| `review/ar-b1-1-spot-check.csv` | pilot, B1 words 1 to 150 | 20261215 | 144 | 20 `initial` + 30 `extension` + 1 header = 51 lines |
| `review/ar-b1-2-spot-check.csv` | batch 2, B1 words 151 to 319 | 20261219 | 163 | 20 `initial` + 30 `extension` + 1 header = 51 lines |

Counts checked with `cut -d, -f1 | sort | uniq -c` on 2026-12-19. Both reads together: 40 words if no errors, up to 100.
The draws come from `OK` rows only, 0 released by `three-readers` (DeepL not read, `DEEPL_API_KEY` unset).

## Columns of the spot-check CSV (as in the files)
`group, id, dutch, english, our_ar, blind_back_to_english, blind_dutch_ar, deepl_advisory, result`
- Reader sees and judges: `group` (initial or extension), `id`, `dutch`, `english`, `our_ar`.
- Reader writes: `result`. Proposed marks (the CSV has no fixed list; the PM states them in the page below): `yes`, `ok`,
  `wrong` plus the fix. Put the fix in the `result` cell after the mark, for example `wrong: <fix>`; the file has no `note` column.
- **Do not send** `blind_back_to_english`, `blind_dutch_ar` or `deepl_advisory`: they are the other checkers' answers and would
  steer the reader (the point of the spot check is to test those checkers). The PM sends a stripped copy of each sheet with
  the five reader columns plus `result`, made by a copy and a column cut at send time (not made here; no file is changed).
- Send the 20 `initial` rows first. Send the 30 `extension` rows only after the first answer shows exactly 1 error, or
  send all 50 and say "stop after row 20 if you find 2 errors".

## Reading time (UNVERIFIED)
- A2 figure from `review/ar-a2-owner-priority.md`: 10 to 15 minutes per 20 words for someone who reads Arabic, 20 minutes if each
  vowelled word needs checking; plus about 10 minutes for the 30 extra. The run plan says about 20 minutes per read.
  No B1 read has been timed and no reader exists: UNVERIFIED. Estimate for the pack: pilot 20 words 15 to 20 minutes, batch 2 the same,
  so about 30 to 40 minutes for the two first-20 reads; up to 1.5 hours if both extend. Ask the reader to report the real time.

## How an answer is recorded (no `reviewed` flag changes)
1. The PM saves the reader's returned file as `review/ar-b1-<k>-spot-check-read.csv` (new file; the original sheet stays as drawn)
   and notes reader (as the owner names them), date and time taken.
2. The PM adds one row per sheet to `review/spot-check-tally.csv` (`date,sheet,lang,words,errors,seed,note`; `lang` = `ar`,
   `seed` 20261215 or 20261219, words 20 or 50, errors counted) and states the verdict `judge()` gives (pass, extend, fail).
3. Every `wrong` row with a fix goes to the owner as English text only (what the reader says it should mean), never as a change.
4. `reviewed` stays `false` for every `ar` row. Setting it is the **round-trip import** (`npm run import-roundtrip`, ADR-012, with the
   owner's decisions in the same PR; the Arabic batches' import is a separate later card, no card number exists yet) and
   needs the spot checks to pass and the owner's answers. This pack does none of that.

## Checklist for the PM when a reader is named
- [ ] The owner has named the reader and said how they are thanked or paid (money is the owner's).
- [ ] Make the stripped copies (above) of both sheets; check 51 lines each and no blind or DeepL column.
- [ ] Send: the page below, the two stripped CSVs (pilot first). Do not send this file, `ar-b1-*-result.csv`, the findings,
      or the owner-priority guides.
- [ ] Ask: the reader's name or initials, the date, the minutes taken, the `result` column filled for the 20 first, any
      row where the Dutch word or English gloss looks wrong (that is a content finding, not an Arabic error).
- [ ] On return: record per the section above; if one error, send the 30 extension rows; if two or more in the 20, tell the
      owner in English and hold the import for that batch.
- [ ] Reader cannot read vowel marks or reads another variety: stop and tell the owner; do not use the answers.
- [ ] Batches 3 onwards: one read per batch or one per three (run plan section 4); the owner decides which.

## Page for the reader (paste this)
Thank you for helping. LinguaGrid is a word-puzzle app for people who learn Dutch. Each Dutch word is shown with a short
Arabic text (its meaning). The Arabic was prepared with machine help and checked by other programs, but no person who
reads Arabic has checked it yet. You do not need to know Dutch.

Open the CSV file. In every row, judge only the `our_ar` column against the `dutch` word and the `english` gloss. In the
`result` column write `yes` (correct and natural), `ok` (understandable, but you would change it or are unsure) or `wrong`
(wrong meaning, wrong word type, spelling or vowel-mark mistake, or wording nobody uses); after `ok` or `wrong` you may
add a colon and what you would write. A different synonym you would prefer is not an error if the shown word is also correct.
Start with the 20 rows marked `initial`. If we ask, continue with the `extension` rows. Please tell us how many minutes it took.
