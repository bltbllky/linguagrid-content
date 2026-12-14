# Content release 8: dry run (2026-12-14)

Nothing was published. The run was done in a scratch git worktree off `origin/main` `0ed3c4c`: `npm run b1-pool -- --fetch`
(writes git-ignored `.cache/`), `npm run promote-stage -- sentences`, `npm run validate`, `npm run release`. Both tools
write in place, so the worktree was then reset (`git checkout -- .`, `git clean -fdq release data`): this PR holds only this file.
No flag was missing; no script changed. `manifest.json` on main is untouched and nothing was pushed to Pages.

## Result: the build works

- `promote-stage -- sentences`: `Promoted 1147 sentences to data/sentences.json`.
- `npm run validate`: `content is valid`, `audio is valid`; only the usual shared-gloss and ar vowel-mark warnings (unchanged).
- `npm run release` (no `--allow-partial` needed: B2 now has 1,572 reviewed words):
  `Release 8: words, annotations, categories, translations-tr/en/uk, sentences, sentence-translations-tr/en`;
  `Languages: tr, en, uk (reader_checked: false)`; `Left out ar: not live yet`.
  **No `Sentences: B1 left out` line.**
- `content_version` 7 -> 8; `min_app_version` unchanged (ios 0.1.0, android 0.1.0); `languages` unchanged.
- `npm run typecheck`, `npm test` (concurrency 3: 544 pass, 0 fail, line coverage 99.64%), `npm run validate`: green.

## Files (manifest `files`, sha256)

| File | sha256 | vs release 7 |
|---|---|---|
| release/8/words.json | e751021491b2f73bc122831e7deff86d5c34de02416c4272a2f9be1bc199f802 | same |
| release/8/annotations.json | 8823fa53e67ca90e2f61eb1878680d62cc01c37ca6ac240e6c2eb43d79fee0aa | changed (7 words: T-564 glosses) |
| release/8/categories.json | 85d9a9cd67bf69f706d11b0596ca51eb529336cc4ce0f3ea3ec32eecc1b94b60 | same |
| release/8/translations-tr.json | 2c5717cc01555c57381be19d632861bcd1ac9009c5e74634a4d8dff614eda89e | changed (7 glosses) |
| release/8/translations-en.json | 2e8c93e1be3d5c9dd9b3506fa64ac0ed5110f2d12c53a913c6340a274e19f081 | changed (1 gloss) |
| release/8/translations-uk.json | 60b07b9a43337db1193f7ce7e2b1c85d3c98a7e778f98408788bac82481edc03 | same |
| release/8/sentences.json | 1bdfaa9d971430d8648090e0d0fb40d00ecf36b2dbf96da7e510fc3fc27df1b8 | changed (B1 rows appended) |
| release/8/sentence-translations-tr.json | 56ee85cb5bb52d053bcb785d1155c68f5467cbdcdc56743ecf2185a3291907b6 | changed (B1 rows appended) |
| release/8/sentence-translations-en.json | 08afc673df73795c0fac8c1624e3bfd8aefb0ac3a46f51dc44354e6fd056ae23 | changed (B1 rows appended) |

The hashes are reproducible only from the same data commit; a rebuild after any later `data/**` change gives new ones.

## B1 sentence counts (T-486 criterion 1)

| Level | Words released | Sentence rows, release 7 | Sentence rows, release 8 |
|---|---|---|---|
| A1 | 408 | 407 | 407 |
| A2 | 988 | 988 | 988 |
| B1 | 1,164 | 0 | **1,147 (98.5%; floor 95% = 1,106; margin 41)** |
| B2 | 1,572 | 0 | 0 |
| Total | 4,132 | 1,395 | 2,542 |

- Every B1 row is complete: a reviewed tr text and a reviewed en text (1,147 of 1,147). 17 B1 words have no row (as T-483/T-563 recorded).
- A1 and A2: all 1,395 sentence rows and all their tr and en texts are byte-identical to release 7 (checked row by row).
- Sentence translation coverage in release 8: **tr 2,542 of 2,542, en 2,542 of 2,542, uk 0 (no `sentence-translations-uk.json`; T-453)**.
  B1 alone: tr 1,147, en 1,147, uk 0. The criterion "B1 sentences for tr and en only" holds.

## Gate that remains

1. **T-485** (owner names the native reader; the reader reads the 100-sentence sample, ADR-026 rule 6 step 5). This blocks
   publishing, not building. Target window 2027-01-25 to 01-29. No release 8 may be committed or pushed before it passes.
2. Open content PRs on `data/**` or `release/**` must be merged first, and the dry run must be repeated on the `main` of that day
   (hashes above are for `0ed3c4c`; any later data change alters them).
3. **T-488**: first run on a local dev bundle is done (round 13, not ticked); the **second run on the published release** is a QA step after T-486.
4. The release itself (T-486): `promote-stage -- sentences`, `npm run release`, commit `data/**`, `manifest.json`, `release/8/**`
   in one PR, merge, then check `curl -s https://bltbllky.github.io/linguagrid-content/manifest.json | grep content_version` shows 8.

## What must change in the app repo

- **`min_app_version`: nothing.** Release 7 already ships `sentences.json` and `sentence-translations-*.json` in the same
  shape, and the manifest keeps `0.1.0`; the T-488 clause "a 1.3.0 install shows B1 fill the gap after the content update" is
  the check for this, so an old app needs no update. If that check fails, the answer is a manifest `min_app_version` raise in a
  later content PR, not an app change here.
- App code for B1 cloze (T-487) must be on a store build (1.5.0 or later) for users to see the B1 entry; the content alone
  adds rows that older builds ignore or show, per T-488.
- **T-489** (docs/release/store-listing.md, screenshots.md): "What's new" line "fill the gap now covers B1" in tr, en, nl
  (uk only if that listing ships), no B2 claim; `store-declarations.md` re-read and dated; PM enters the console text. It waits
  for T-486 published, T-488 passed and a named 1.5.0 build id.
- Tests and fixtures in the app repo that pin `content_version` 7 or counts of 1,395 sentences should be searched before the
  bundled copy is updated (QA build `b1dev` already bundled a local release 8).
