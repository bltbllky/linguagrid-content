# Arabic A2 release dry run (2026-12-18, N-11 / R-1)

Nothing was published. The run was done in a scratch git worktree off `origin/main` `9df3025` (branch
`docs/N-11-ar-release-dry-run`): `npm ci`, then `npm run release` with the default options (no `--add-language`,
no `--allow-partial`). `npm run release` writes in place (`release/8/**` and `manifest.json`), so the worktree was
then reset (`git checkout -- manifest.json`, `git clean -fdq release`). This PR holds only this file.

## Result: `ar` does not ship

- `Languages: tr, en, uk (reader_checked: false)`. `ar` is not in `languages` in the manifest.
- `Left out ar: not live yet (add with --add-language ar after the owner's go)`. `ar` is in `excluded`.
- `min_app_version` unchanged (ios 0.1.0, android 0.1.0); `content_version` 8 is the build output only, not published.
- Arabic A2 coverage: `data/translations/ar.json` has 1,546 entries, 408 reviewed (all A1 words); **0 of 988 A2 words
  have a reviewed `ar` text** (floor 600 = `RELEASE_MINIMUMS.A2`). The A2 floor is therefore not met, as N-11 expects.

## Words per level (release output, before the reset)

| Level | Words released |
|---|---|
| A1 | 408 |
| A2 | 988 |
| B1 | 1,164 |
| B2 | 1,572 |
| Total | 4,132 |

The `words.json` counts were read from the build output. They match the release 8 dry run of 2026-12-14.

## Other build lines

- `Release 8: words.json, annotations.json, categories.json, translations-tr.json, translations-en.json, translations-uk.json, sentences.json, sentence-translations-tr.json, sentence-translations-en.json`
- `Sentences: B1 left out (0%)`. This differs from the 2026-12-14 dry run (1,147 B1 rows). That run first ran
  `promote-stage -- sentences`; this one did not (see DEVIATIONS in the PR body), so this line is not a finding about `ar`.

## Nothing written to release/**

- `git status --short` after the build (scratch worktree): ` M manifest.json` and `?? release/8/` (the build's output).
- `git status --short` after the reset: empty (clean).
- The main checkout and `origin/main` were not touched; no push to `main`, no merge.
