# LinguaGrid content

Word data for [LinguaGrid](https://github.com/bltbllky/LinguaGrid), a calm word-search game for Turkish speakers learning Dutch.

- `data/` — CEFR-graded Dutch words (`words.json`), de/het articles and categories (`annotations.json`, `categories.json`)
  and one file of prompt texts and category titles per learner language (`data/translations/<lang>.json`, ADR-011)
- `manifest.json` — content version, minimum app versions, prompt languages and release files, served on GitHub Pages
- `release/<version>/` — the reviewed release the app downloads
- `privacy/` — the app's privacy policy

See `LICENSE-DATA.md` for licences and attribution.

## Review flow per language

Every learner language is accepted by the round-trip check of ADR-012, and a human decides only the rows it flags:

The tooling's language list is `REVIEW_LANGUAGES` in `scripts/languages.ts` (`tr`, `en`, `uk`, `ar`; `ar` is accepted by the tooling only and is never released); per-language text rules (Ukrainian: the apostrophe is U+02BC only; Arabic: no tatweel or bidirectional controls, identical prompts are an error, prompts equal only without vowel marks are a warning) sit next to it.

1. `npm run export-review a1` writes `review/a1.csv` for Turkish; `npm run export-review -- --lang en a1` writes
   `review/en/a1.csv` with the Turkish text as context (T-030).
2. The content editor pre-checks every word (`review/<level>.findings.csv`, `review/<lang>/<level>.findings.csv`). Two blind
   agents, which have not seen the existing text, write it again: one from the pivot (English for Turkish, Turkish for
   English; for other languages, an English back-translation) and one from the Dutch lemma alone, with a de/het guess for
   nouns. A comparer marks each as match, close or mismatch in a result sheet under `review/roundtrip/`, with a `verdict`
   column: `OK` for match/match or match/close without a finding (also for rows with `deepl_same` = `yes`, ADR-019), and `owner` for a mismatch, an article disagreement or a
   content-editor finding. Close/close rows go to the content editor, who sets `OK` or files a finding.
   Three-reader release (ADR-019): an `owner` row whose only finding is an `unsure` text finding, with both classes `match`
   (and, for Turkish nouns, `article_check` `match`), becomes `OK` when the current text, both blind readings and the DeepL
   reading share a head word (`scripts/same.ts`); every other row stays with the owner. `npm run three-readers -- --lang tr|en
   --result <result.csv> --findings <findings.csv> --deepl review/mt-check/<date>-rows.csv [--other-findings <findings.csv>]
   [--hold id,id] [--dry-run]` adds the columns `deepl` and `deepl_same` to the result sheet, appends "Released: three readers
   agree (ADR-019)." to the released findings (a released row is re-evaluated on a rerun and goes back to `owner` if the readings no longer agree), and prints the held rows by reason and the released ids for the owner sheet.
   The PM runs `npm run validate-blind-pass -- --input <sheet-in.csv> --output <sheet-out.csv> [--answers col,col | --append col,col] [--all-quoted]` on every returned blind sheet before `three-readers` (sentence and story sheets, which add an answer column, need `--append <column>` (`--append` also accepts an output that drops a trailing `context_prev` column of the input: the Dutch-only blind pass)); it checks header, ids and order, field counts (an unquoted comma), unchanged input columns and empty answers (T-575).
3. `npm run import-roundtrip -- [--lang en] <sheet>` sets `reviewed: true` with `review_source: "roundtrip"` on the `OK`
   rows (for Turkish also on the annotation when the article check matched). The owner decides the remaining rows in the
   review sheet: `npm run import-review review/a1.csv` applies them with `review_source: "owner"` (`--reviewer` for a
   named reviewer). A round trip never overwrites a human decision. Only the owner merges a PR that marks content reviewed.
4. `npm run validate` checks the files, checks that every file `manifest.json` lists exists with the listed SHA-256, and prints the coverage per language and level (reviewed / total).

Spot check (ADR-019): per language and sheet, `npm run spot-check -- draw --lang tr --seed <YYYYMMDD> --result <result.csv>
[--exclude <owner-sheet.csv,...>]` draws 20 round-trip-accepted words (seed recorded) plus 30 for an extension, 5 of the 20 from
rows released by `deepl_same` = `yes` when a sheet has at least 10 of them. 0 errors pass; 1 error adds the 30 (at most 1 in 50
passes); 2 or more in the 20 fail. A failure leaves the language out and resets the `roundtrip` acceptances of the level
(`docs/release/content-check.md` in the app repository). Append each result to `review/spot-check-tally.csv`; `npm run
spot-check -- tally` prints the running numbers, and when the newest 200 tallied words hold more than 4 errors the next sheet
uses 50 words again.

## Staged levels (B1)

`npm run validate -- --stage X` does not check a stage. npm appends the arguments to the last command of the script only (`validate.ts && validate-audio.ts`), so the full validation runs and the audio check receives the flag. Use `npx tsx scripts/cli/validate.ts --stage X` (X is `b1`, `a1a2`, `b2` or `sentences`).

B1 words are collected before the app can show them (owner decision 2026-10-18; selected from open sources, owner decision 2026-10-21). They live in `data/b1/` with the same files
and shapes as the live data, and no release reads them: `npm run release` reads the live files (`data/words.json` and `data/words-own.json`) and refuses any level
other than A1, A2, B1 and B2 (B1 went live with content release 2, US-022, 2026-10-26). `npx tsx scripts/cli/validate.ts --stage b1` checks the staged files against the live ones: B1 level, own source,
no lemma that is already an A1, A2 or B1 word, B1-only categories, and every live rule. `npm run promote-stage -- b1` moved the reviewed B1 words, their categories and texts into the live files; `data/b1/` now keeps only `selection-criteria.md` and `selection.json` as the record. B2 stays staged until promoted: `npm run promote-stage -- b2` moves the reviewed B2 words into the live files (content release 4, US-033); `data/b2/` then keeps only `selection-criteria.md` and `selection.json` as the record. The release needs 1,000 reviewed B2 words (and, for a language other than Turkish, 1,000 reviewed B2 texts).
Review sheets for B1: `npm run export-review -- [--lang en] --stage b1 b1`; imports take `--stage b1` too and write only
`data/b1/` (a word the owner removes also goes to `data/excluded.json` and leaves `data/b1/selection.json`).

The A1/A2 extras are staged in `data/a1a2/` and use the live categories. When they are reviewed, `npm run promote-stage -- a1a2` moves them into the live files: the words into `data/words-own.json` (own selection, never written by `npm run extract`), annotations and texts into the existing own-data files. `data/words.json` holds only NT2Lex-derived words.

The A1/A2 core words that replace the NT2Lex launch words (US-023, ADR-022) are staged in `data/core/` under `data/core/selection-criteria.md`: `npm run b1-pool -- --build --level core` (never reads `data/words.json`), `--write --level core`, then after the selection is merged `npm run core -- --overlap` and `--carry`. `npm run promote-stage -- core` empties `data/words.json`; from then on `NT2LEX_RETIRED` in `scripts/validate.ts` is true and no NT2Lex row can return (`npm run validate` and the release build refuse one).

## B1 pool tool

`npm run b1-pool -- --fetch` downloads the open sources into `.cache/b1/` (never committed): the Leipzig Corpora Collection word counts (CC BY), the Wiktionary Dutch extract of kaikki.org (CC BY-SA 4.0) and the OpenTaal wordlist (BSD-3 or CC BY 3.0). `--build` writes the candidate pool, `--write` turns `data/b1/selection.json` into `data/b1/words.json`, and `--check-articles` compares our de/het articles with Wiktionary. Wiktionary is used to check only: none of its text is copied into this repository. The selection criteria are in `data/b1/selection-criteria.md`.

`--level b2` builds the B2 pool (lemma rank 10,000-20,000 plus B1-band rows that are not B1 words; criteria in `data/b2/selection-criteria.md`) into `.cache/b1/pool-b2.json`; `--write --level b2` writes `data/b2/words.json`; `--check-articles --level a1a2|b2` checks the articles of that stage.

`--level a1a2` builds the pool for the A1/A2 extras (lemma rank 1-5,000, A1 words 1-3,000; 3-12 letters; the cardinal numbers of E7 added as noun rows; criteria in `data/a1a2/selection-criteria.md`) into `.cache/b1/pool-a1a2.json`, and `--write --level a1a2` turns `data/a1a2/selection.json` into `data/a1a2/words.json`. Wiktionary does not mark every nationality word as a demonym (europees, frans, duits, nederlander), so the pool keeps them; removing them is a manual E4 check by the curator in T-146.

## Machine-translation check (ADR-014, ADR-015)

`npm run mt-check -- --ids id1,id2` asks DeepL for a second opinion on the rows the content editor hands to the owner. It
sends only the Dutch text of those rows (the lemma, with de/het for nouns), NL→TR and NL→EN, and writes
`review/mt-check/<date>-rows.md` with our text and DeepL's reading side by side, and `review/mt-check/<date>-rows.csv`
(`id,lang,dutch,mt`) for `three-readers`. The reports stay on your machine:
`review/mt-check/` is git-ignored. For staged B1 rows add `--stage b1`. `--stage sentences` (no `--ids` needed) sends only the Dutch sentence of each A1/A2 sentence row (about 41.7k characters per language on release 4) and writes `<date>-sentences-rows.md` and `.csv`. The reading is advisory context for the
question to the owner and, on an eligible row, the third reader of `three-readers` (ADR-019); it is never written into `data/`
or a release. There is no
full-release run.

Setup, once: copy your DeepL API key into a file named `.env` in the root of this repository, one line,
`DEEPL_API_KEY=your-key` (the file is git-ignored; never commit the key or put it in a GitHub secret). A key ending in `:fx`
is a Free key and uses the Free host; any other key uses the Pro host. Check the plan first with
`npm run mt-check -- --dry-run --ids id1,id2` (no key, no network), then run it without `--dry-run`. A run stops before it
would send more than `--max-chars` characters (default 100,000; the Free plan allows 500,000 a month and then stops with an
error, never a bill). Only public Dutch words are sent; never send anything else.

## Sentence review (staged B1 batches)

One batch of sentences goes through these commands, with the batch's own sheets (`id,class,class_nl,verdict`; the four columns stay the same for every batch):

- `npm run export-review -- --stage sentences --batch b1b --ids <ids.txt|result.csv> b1` writes only the rows of those word ids (one id per line, or a CSV whose header has `id`) as `review/sentences-b1b-{tr,en}-blind-{nl,pivot}.csv`. `--only blind` writes just those four sheets; `--only owner --result tr=<result.csv> --result en=<result.csv>` writes just `review/sentences-b1b-owner.csv`. `--ids` needs `--batch` (otherwise the subset would overwrite the level's sheets). Without the new flags the whole level is exported as before. An unknown id, an empty id file or `--only owner` without `--result` is an error.
- `npm run three-readers -- --stage sentences --lang tr --result <result.csv> --findings <findings.csv> --deepl <rows.csv> --pivot-out <file> --blind-out <file>` releases the rows the three readers agree on (`--pivot-out` and `--blind-out` need `--stage sentences`; a blind output that lists an id twice is refused).
- `npm run spot-check -- draw --stage sentences --lang tr --level B1 --seed <YYYYMMDD> --from-result <result.csv>` draws the 20 + 30 words from the OK rows of the batch's result sheet, before the import.

## Release

`npm run release` writes `release/<version>/` and bumps `content_version` in `manifest.json`:

| File | Content |
|---|---|
| `words.json` | released words: annotation and Turkish translation both reviewed |
| `annotations.json`, `categories.json` | language-neutral facts plus the pre-T-029 `text_tr` / `title_tr` copies for older app builds |
| `translations-<lang>.json` | `{ lang, words: [{ word_id, text }], categories: [{ category_id, title }] }` — reviewed texts of released words only, plus every category title of that language |

Every file is listed in the manifest's `files` with its sha256 checksum, and `languages` lists the prompt languages of the
release, Turkish first (for example `["tr", "en"]`). A manifest without `languages` predates per-language releases and is Turkish only.

- Turkish is required: the release fails below 400 A1, 600 A2, 600 B1 and 1,000 B2 reviewed words (`RELEASE_MINIMUMS`).
  While B2 is staged every release needs `--allow-partial` (releases 4 and 5 were built so).
- Another language is included only if its reviewed translations of released words meet the same minimums;
  otherwise it is left out of the files and of `languages`, and the script prints why.
- `npm run release -- --allow-partial` relaxes these minimums for test builds, for Turkish and every other language alike;
  a language with no reviewed translation of a released word is still left out.
- A language other than `tr` and `en` enters a release only with `--add-language <code>` (repeatable), which the PM passes
  only after the owner's go; without it the script prints `Left out <code>: not live yet ...`. The flag never bypasses the
  minimums. Once listed, the language stays in every later release.
- `languages` holds `tr` and `en` as plain strings and any other language as `{ "code": "uk", "reader_checked": false }`.
  `reader_checked` is copied from the current `manifest.json`; a reader's 50-word check (ADR-029 rule 3) lands as a PR that
  sets it to `true`, and the app then drops its beta label (US-041).
- A language with no file in `data/sentence-translations/` gets no sentence file and does not count towards sentence
  coverage, so it never costs tr and en their sentences.
