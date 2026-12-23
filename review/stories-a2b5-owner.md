# T-542 batch 5 owner sheet: 10 more A2 stories (a2-41 to a2-50) with Turkish and English (unreviewed drafts, not released)

Date 2026-12-23 (P-575). Prepared by the writer (content-editor role). **This sheet is early:** the stories were just written
and checked by `npm run story-check`; the independent fit check, the four blind passes, the compare editor and the DeepL read
have **not** run, so nothing is flagged by a second reader yet. Nothing was imported, no `reviewed` flag was set, and every
fix below is a proposal. Do not answer this sheet before the PM adds the reader results: sections A and E are empty or
prepared on purpose, so the file and its csv sidecars keep the shape of batch 4.

| | tr | en |
|---|---|---|
| sentences translated | 162 | 162 |
| accepted by both blind passes (OK) | not run | not run |
| flagged for you (A) | not run | not run |
| pivot / Dutch pass: match / close / mismatch | not run | not run |
| findings: wrong / unsure / style | not run | not run |
| fit check (independent): FIT / WEAK / WRONG | not run (writer's own marks: 154 FIT / 8 WEAK) | |
| DeepL read | not read | not read |

**Owner rows now: 6** (B1 to B6, hint questions from the writer's own sense check). More rows come with the reader passes.

## A. Flagged sentences (0 rows: no second reader yet)
| id | lang | Dutch | current | recommended | sev | DeepL (advisory) | decision |
|---|---|---|---|---|---|---|---|

## B. Word-hint questions (stored `word_id` against the sentence)
Hints live in `data/translations/`, outside T-542; any change goes into a small follow-up PR with the round trip of ADR-012.
The writer read every stored id against its English and Turkish hint; the sentence texts are right in the rows below.

| # | Word | Rows | Hint now | Finding | Recommended | Your answer |
|---|---|---|---|---|---|---|
| B1 | `brengen` | a2-41-03 | tr "getirmek", en "to bring" | "brengt haar naar de luchthaven" is "to take"; text "götürüyor". Same open question as batch 4 (a2-32-06, a2-33-12). | tr "getirmek; götürmek" (check the prompt is free) | |
| B2 | `fan` | a2-45-01 | tr "hayran" | A club fan is "taraftar"; "hayran" is an admirer. Text "taraftar". | tr "hayran; taraftar" | |
| B3 | `vriendin` | a2-49-01, a2-49-14 | tr "kız arkadaş", en "friend (female)" | Two girls who text each other are friends, not girlfriends; text "arkadaş". | tr "arkadaş (kadın); kız arkadaş" (alternative: keep, the en hint is right) | |
| B4 | `gelijk` | a2-45-12 | en "equal", tr "eşit" | "Nu is het gelijk" = the score is level; natural Dutch, the hint is the general sense. | **keep** | |
| B5 | `excuus` | a2-49-08, a2-49-10 | tr "özür", en "apology" | Dutch usually says "excuses" (plural): "mijn excuses", "je excuses". The word list holds the singular. | **keep**, native reader decides (E row 3) | |
| B6 | `gaan` (a flight) | a2-41-02 | en "to go" | "Haar vlucht gaat om acht uur" = leaves at eight; "vertrekken" is not in the lists. | **keep** (alternative: rewrite "Haar vlucht is om acht uur.") | |

Kept, no answer needed (say so if you disagree):
- `student` tr "üniversite öğrencisi" fits a2-42-01. `slagen` "(sınavı) geçmek" fits a2-42-16. `bakken` is not used (a first
  draft had "bakt de worst in een pan"; the hint is "bake in the oven", so the sentence was rewritten with `koken`).
- Rewrites made before the check was final because the hint would mislead: `dik` = "fat" for a swollen foot (a2-43, now
  "rood"), `hard` for a loud alarm (a2-50, now "maakt veel geluid"), `lage prijs` (a2-47, now "goedkoop"), `vriendin` as
  "girlfriend" (a2-42, now only the name), `vinden` for "to think" (a2-44, a2-49).
- The usual open pilot questions repeat here: `uur` clock times against tr "saat (süre)" (11 rows: a2-41-02, 41-15, 43-08, 44-14,
  44-15, 45-06, 46-04, 48-08, 48-11, 49-12, 50-02), `liggen` of a lion against tr "uzanmak" (a2-44-10).

## C. Optional style fixes (not flagged; bulk "Onay" or skip)
| id | lang | current | proposal |
|---|---|---|---|

## D. Names and words the lists lack
- **Names:** no new name; all 14 names used (Olena, Daan, Yusuf, Utrecht, Noor, Tom, Lisa, Pieter, Rotterdam, Emma, Mehmet,
  Fatima, Ahmed, Anna) are among the 18 proposed names (cap 20). a2-49 has 13 name tokens (Anna and Lisa only).
- **Words the batch wanted and the lists lack** (nothing is added without your word; an addition goes through the word-list
  pipeline and its own round trip, ADR-012): `vertrekken` (a flight "leaves"), `gate`, `paspoort`, `koffer`, `stil`, `zich`,
  `bijna`, `eerst`, `daarna`, `later`, `iedereen`, `alles`, `balie`, `knippen` (hairdresser), `afspraak` (hairdresser's
  appointment), `appt` (the OpenTaal list has `appen`, not `appt`). Recommended first: `vertrekken`, `knippen`, `afspraak`.
  Your answer (add / skip): ____

| Word | Class | Used instead (writer's note) | Your answer (add / skip) |
|---|---|---|---|
| vertrekken | verb | `gaan` (a2-41-02) | |
| knippen | verb | `kort maken` (a2-46-13) | |
| afspraak | noun | `tijd hebben` (a2-46-04) | |

## E. The next step: the native Dutch reader (go/stop bar)
- **Bar (decided 2026-12-08):** go when **at most 4% of the sentences** are marked unnatural (X) and **no story** is marked
  unnatural as a whole. For 162 sentences that is **at most 6 X** (7 is 4.3%). `?` is not an error.
- **Sheet:** not written yet (`review/stories-a2b5-native-read-sheet.md` is for the PM after the independent fit check).
- **Rows the writer would show the reader first** (the 8 WEAK marks): a2-41-02, a2-41-03, a2-45-01, a2-45-12, a2-49-01,
  a2-49-08, a2-49-10, a2-49-14.

| row | id | Dutch now | if X |
|---|---|---|---|
| 1 | a2-49-08 | Dan schrijft Lisa: mijn excuus, het was maar een grap. | Dan schrijft Lisa: mijn excuses, het was maar een grap. (tr and en unchanged; B5 hint stays) |
| 2 | a2-49-10 | Ze schrijft: dat was geen goede grap, maar ik accepteer je excuus. | ... maar ik accepteer je excuses. (same) |
| 3 | a2-41-02 | Haar vlucht gaat om acht uur. | Haar vlucht is om acht uur. |

## Method
1. **Writer** (content-editor): 10 stories and the token check (`data/stories/pilot-findings.md`, Batch 5).
2. **Independent fit check, four blind passes, compare editor, DeepL:** not done (the PM runs them after this PR).
3. The writer's FIT/WEAK marks: `review/stories-a2b5-writer-fit.csv` (162 rows, 8 WEAK). The 162 ids in story order:
   `review/stories-a2b5-ids.txt`.
