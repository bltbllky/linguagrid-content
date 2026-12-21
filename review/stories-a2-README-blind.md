# T-542 blind passes for the A2 story translations (148 sentences, 10 stories)

**Unreviewed drafts, not released.** The stored texts are `data/stories/translations/{tr,en}.json` (rows
`{ story_id, n, text, reviewed: false }`), written by the translator (Claude, content-editor role) on 2026-12-13. The
translator wrote the texts, these sheets and this file, and nothing after them.

## Sheets
The tooling has no stories stage (`export-review` knows `--stage sentences` only), so the translator wrote the four sheets
by hand from `data/stories/stories-a2.json` and the two translation files. The ids are in `review/stories-a2-ids.txt`
(148 lines, story order): `<story id>-<sentence n, two digits>`, for example `a2-04-04` = story `a2-04`, sentence 4.

| Pass | Sheet the reader gets | Columns | Reader writes | Output file |
|---|---|---|---|---|
| tr, Dutch pass | `review/stories-a2-blind-tr-nl.csv` | `id,dutch,context_prev` | Turkish translation of `dutch` | `review/stories-a2-blind-tr-nl-out.csv` (`id,dutch,tr_blind_nl`) |
| tr, pivot pass | `review/stories-a2-blind-tr-pivot.csv` | `id,dutch,english` | Turkish from the Dutch and English | `review/stories-a2-blind-tr-pivot-out.csv` (`id,dutch,english,tr_blind_pivot`) |
| en, Dutch pass | `review/stories-a2-blind-en-nl.csv` | `id,dutch,context_prev` | English translation of `dutch` | `review/stories-a2-blind-en-nl-out.csv` (`id,dutch,en_blind_nl`) |
| en, pivot pass | `review/stories-a2-blind-en-pivot.csv` | `id,dutch,turkish` | English from the Dutch and Turkish | `review/stories-a2-blind-en-pivot-out.csv` (`id,dutch,turkish,en_blind_pivot`) |

- `context_prev` is the sentence before it in the same story (empty for sentence 1). It is in the Dutch-only sheets only,
  so a blind reader can resolve pronouns and left-out words ("Ze zijn geel", "Die jas past goed"). The two Dutch-only
  sheets are identical in content; each language gets its own copy so that no output is written next to another.
- The rows are in story order, so a reader who reads top to bottom also sees the whole story so far. This is allowed: it is
  Dutch only (T-542 card: "the blind reader also gets the earlier sentences of the story").
- No sheet holds the text under test of its own language, a word hint, an article or a note of the translator.

## How to run them (PM)
1. Four independent Sonnet runs, one sheet each, each in an empty scratch folder with only its sheet. No run sees
   `data/stories/translations/`, this file, `review/stories-a2-read.md`, another pass's output or the other sheets.
2. Instruction for the Dutch-only passes: "Each row is one sentence of a short Dutch story for A2 learners, in story order;
   `context_prev` is the sentence before it in the same story. Translate `dutch` (only that column) into natural
   <Turkish|English>, one sentence per row, using the context to resolve pronouns and tense. Keep the row order and the id
   column, change nothing else, do not look at any other file. Output a CSV with the columns `id,dutch,<tr_blind_nl|en_blind_nl>`."
3. Instruction for the pivot passes: "Each row has an id, a Dutch sentence from a short A2 story (rows in story order) and
   the same sentence in <English|Turkish>. Write one natural <Turkish|English> translation per row, one sentence, keep the
   row order and the id column, change nothing else, do not look at any other file. Output a CSV with the columns named
   above."
4. Commit all four outputs before the compare step (one commit, ids list unchanged).

## After the passes (a third editor, who wrote neither the stories nor the translations)
- Per language, compare each output with the stored text by meaning (`match` / `close` / `mismatch`) and write
  `review/stories-a2-roundtrip-tr.csv` and `review/stories-a2-roundtrip-en.csv` (`id,class,class_nl,verdict`; `class` =
  pivot pass, `class_nl` = Dutch pass; verdict `OK` or `FLAG`; any mismatch, both close, or a sense doubt is `FLAG`).
  Only flagged sentences go to the owner sheet `review/stories-a2-owner.md`.
- DeepL third reader: advisory only (owner 2026-12-13). No `DEEPL_API_KEY` is set for this run, so the readings are
  missing; record that as a warning in the owner sheet, not as a blocker. `mt-check` and `three-readers` have no stories
  stage; do not force the sentence stage onto story ids.
- No import: `import-roundtrip` and `import-review` do not know stories, and nothing is set `reviewed`.

## Notes for the compare step (not for the blind readers)
Translation choices the compare should expect, so a different but equal wording is `match`, not `close`:
- Clock times: "half tien" = 09:30 (a2-04-04, tr "dokuz buçukta", en "half past nine"), "half acht" = 07:30 (a2-05-14),
  "tien voor acht" = 07:50 (a2-05-03). A reading of 10:30, 08:30 or 08:10 is a `mismatch` of the reader, not of the text.
- `neef` (a2-09-12) is "cousin" / "kuzeni" throughout (one fixed sense, as the independent read asked; the en word hint is
  "cousin (male)"). A reader's "nephew" / "yeğeni" is `close` (Dutch allows both); flag only if both passes differ.
- Turkish uses "avro" for euro (the word hint of `noun-euro`), "mont" for `jas` (hint), "iş arkadaşı" for `collega`
  (the hint is "meslektaş"; "iş arkadaşı" is the everyday word), "Felemenkçe" for `Nederlands` (the extra's gloss
  "Felemenkçe (Hollandaca)"). "euro", "kaban", "meslektaş", "Hollandaca" are `match`.
- English is British, as in the sentence files: flat, lift, cupboard, neighbour, checkout, purse, woods, diary, "At the
  weekend". US equivalents are `match`.
- Turkish narrative tense is the present continuous ("-iyor") throughout, as the Dutch present; a reader's aorist is
  `match`.

## Sentences to read with care (translator's list)
These carry a choice that a reader may make differently. The 9 sentences the independent read left for the native reader
were translated as written (the Dutch was not changed).
| id | Dutch | Choice |
|---|---|---|
| a2-01-07 | Dan ruimen ze samen de dozen op. | native-read sentence; "put the boxes away" / "kutuları topluyorlar", not "unpack" |
| a2-01-13 | … en het wordt gezellig. | `gezellig`: "it becomes really cosy" / "ortam çok keyifli oluyor" |
| a2-01-14 | … weten nu al dat ze hier graag wonen. | native-read sentence; "already know that they like living here" |
| a2-02-06 | Dan gaat de groente in een grote pan met water. | "pan" = tencere; en "a big pan of water" |
| a2-03-07 | … een eigen werkplek bij het raam. | `werkplek` as a desk: en "his own desk", tr "çalışma yeri" |
| a2-04-05 | … het contract van de woning. | native-read sentence; "the contract for her home" / "evin sözleşmesini", not "rental contract" (not in the Dutch) |
| a2-04-10 | Na tien minuten is het klaar. | "it is done" / "işlem tamam" |
| a2-06-03 | In een groot warenhuis hangen veel jassen. | en "has lots of coats on the rails" for intransitive "hangen" |
| a2-06-09 | Haar zus weet een andere winkel … | native-read sentence; "knows another shop" |
| a2-07-04 | Daan pakt twee handdoeken … | `pakken` as "packs" / "yanına alıyor" |
| a2-07-11 | … eten ze een broodje. | en "a sandwich", tr "birer sandviç" (one each) |
| a2-09-08 | Elke gast feliciteert Yusuf … | tr "doğum gününü kutluyor" (congratulates on his birthday; the birthday is s1) |
| a2-09-12 | … speelt zijn neef gitaar. | `neef` = cousin (see above) |
| a2-09-14 | Het is een gezellig feest … | en "a lovely party" (English "cosy party" is odd) |
| a2-09-15 | Om twaalf uur gaan de gasten naar huis. | "twelve o'clock" kept (midnight is implied by s7, not stated) |
| a2-10-13 | … en op zondag blijft ze thuis. | a plan: en "will stay", tr "evde kalacak" |
