# Content release 8: dry run on the main of 2026-12-14 (drift report)

Work-queue P-28, checklist `docs/release/release-8-release-day-checklist.md` section B. Repeats the dry run of
`review/release-8-dry-run.md` (#183, data of `0ed3c4c`) on the current content `main` `184192f` (PR #186 merged).

Nothing was published: no tag, no `manifest.json` change, no `release/**` or `data/**` change is committed. The dry run ran
in a scratch git worktree off `origin/main` (`/Users/bulut/apps/lgc-r8-drift-2026-12-14`); the worktree was reset
(`git checkout -- .`, `git clean -fdq release data`) before this file was written, so this PR holds only this file.

## Result: no drift in any count, hash or line that the checklist compares

| Check (checklist step) | Dry run of #183 (`0ed3c4c`) | Today (`184192f`) | Drift |
|---|---|---|---|
| B1 `npm run b1-pool -- --fetch` (B2) | ran | ran; prints a source warning (below) | yes, source file (see below) |
| `promote-stage -- sentences` (B3) | `Promoted 1147 sentences` | `Promoted 1147 sentences to data/sentences.json` | none |
| `npm run validate` (B4) | `content is valid`, `audio is valid` | `content is valid`, `audio is valid`; 9 shared-gloss and 5 ar vowel-mark warnings, all of the known kinds | none |
| `npm run release` (B5) | `Languages: tr, en, uk (reader_checked: false)`; `Left out ar: not live yet`; no `Sentences: B1 left out` | same languages, same `Left out ar` line, no `Sentences: B1 left out` line; the release line now lists file names (`words.json, ...`) instead of groups | formatting only |
| `typecheck`, `npm test`, `validate` (B6) | 544 pass, 0 fail, line coverage 99.64 % | `tsc --noEmit` clean; 544 tests, 109 suites, 544 pass, 0 fail, 0 skipped; line coverage 99.64 %, branch 95.07 % | none |
| `content_version` (B5) | 7 to 8 | 8 | none |
| `min_app_version` (B5) | ios and android `0.1.0` | ios and android `0.1.0` | none |
| `languages` (B5) | tr, en, uk (uk `reader_checked: false`) | tr, en, uk (uk `reader_checked: false`) | none |
| Sentence rows per level (B7) | A1 407, A2 988, B1 1,147, B2 0; total 2,542 | A1 407, A2 988, B1 1,147, B2 0; total 2,542 (counted per level through `word_id` in `release/8/words.json`) | none |
| B1 floor (B7, 95 % of 1,164 B1 words = 1,106) | 1,147 = 98.5 %, margin 41 | 1,147 = 98.5 %, margin 41 | none |
| A1 and A2 rows vs release 7 (B7) | byte-identical | 1,395 of 1,395 rows identical by position in `sentences.json`, and in both `sentence-translations-tr.json` and `sentence-translations-en.json` | none |
| sha256 of the nine `release/8/*.json` (B8) | the nine values in `review/release-8-dry-run.md` | identical, all nine; equal to the `files` entries of the generated `manifest.json` | none |

## Source drift found by `b1-pool --fetch` (not a count drift)

The fetch printed:

`Source changed since 2026-10-22: kaikki.org-dictionary-Dutch.jsonl (pinned 00c8ee4a9516, now 6e3335a4bcf9); the pool will differ from the reviewed one`

The pool was rebuilt from the changed kaikki.org dictionary file. The B1 sentence count (1,147), the release line and all nine
hashes still equal the #183 values, so the release output did not change. But the pool itself may differ from the reviewed
one, and the checklist's step B2 says a different pool is a finding to name. This report names it. Whether the pool
change matters for release 8 is for the owner and the content editor to decide; nothing here decides it.

Also in the fetch output (unchanged from the pinned values, listed for the record): `nld_news_2020_1M.tar.gz`
`1494539090cee20e5b7f235a8bcbc77833fbac224c14550e1c810b977bfab8cd`, `nld_wikipedia_2021_1M.tar.gz`
`4205c6638ee85ab29644402d9237cd5d3df1ece4e152d1b453134fec80588aee`, `wordlist.txt`
`12e5fb5e3c73840b583b30016926d1f63a75e9bf1652a3a6634b2ba7c49ad7be`.

## Release 8 sha256 (identical to #183)

| File | sha256 |
|---|---|
| release/8/words.json | e751021491b2f73bc122831e7deff86d5c34de02416c4272a2f9be1bc199f802 |
| release/8/annotations.json | 8823fa53e67ca90e2f61eb1878680d62cc01c37ca6ac240e6c2eb43d79fee0aa |
| release/8/categories.json | 85d9a9cd67bf69f706d11b0596ca51eb529336cc4ce0f3ea3ec32eecc1b94b60 |
| release/8/translations-tr.json | 2c5717cc01555c57381be19d632861bcd1ac9009c5e74634a4d8dff614eda89e |
| release/8/translations-en.json | 2e8c93e1be3d5c9dd9b3506fa64ac0ed5110f2d12c53a913c6340a274e19f081 |
| release/8/translations-uk.json | 60b07b9a43337db1193f7ce7e2b1c85d3c98a7e778f98408788bac82481edc03 |
| release/8/sentences.json | 1bdfaa9d971430d8648090e0d0fb40d00ecf36b2dbf96da7e510fc3fc27df1b8 |
| release/8/sentence-translations-tr.json | 56ee85cb5bb52d053bcb785d1155c68f5467cbdcdc56743ecf2185a3291907b6 |
| release/8/sentence-translations-en.json | 08afc673df73795c0fac8c1624e3bfd8aefb0ac3a46f51dc44354e6fd056ae23 |

## Data changes on `main` since `0ed3c4c`

`184192f` is the data commit read today. The release 8 output is byte-identical to the #183 output (the nine hashes match),
so no change on `main` since `0ed3c4c` reached the release files. This report did not diff the `data/**` files themselves. Open content PRs that touch `data/**` or `release/**` (checklist section A) were not
re-read in this report; the checklist's section A still applies on the release day.

## Gate that remains (unchanged from #183)

1. T-485 (the native reader's sheet and the owner's spot check) blocks publishing, not building.
2. Any merged `data/**` change before the release day can change the hashes; a count change is the stop signal.
3. The release itself (T-486) is not part of this report.

## Not done here

- No `promote-stage` output, `release/8/**` or `data/**` file is committed.
- `manifest.json` is untouched; no Pages read was made.
- The app repo was not touched.
