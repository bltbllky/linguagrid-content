# Odd one out: compass nouns and borderline rows (proposal)

Source: the 30-question read in `review/odd-one-out-sample-verdicts.csv` (29 unambiguous, seed 11 weak). Owner time: about 3 minutes. No data, release or `reviewed` change in this PR.

## (a) Facts

- `a1-nature` ("Doğa ve hava", order 9) has 10 nouns: `noun-hond`, `noun-land`, `noun-zee`, `noun-zon`, `noun-boom`, `noun-dier`, `noun-weer` and three compass points `noun-zuiden` (güney), `noun-westen` (batı), `noun-oosten` (doğu). Also one adjective and one verb, which the odd-one-out mode ignores. `noun-noorden` (kuzey) is in `a2-nature-weather`, not A1.
- Generator (app `src/game/oddRound.ts`, `oddPairs.ts` on origin/main): the pool is nouns only. Every category with at least 3 usable nouns can be the group. Three group words are drawn at random (met words first). The odd word comes from any other category unless the pair is in `ODD_BLOCKED_PAIRS` (26 pairs, the cap). `ODD_EXCLUDED_GROUPS` bars a category as group but lets it supply the odd word.
- So the 3 compass nouns are 3 of 10 draws for the `a1-nature` group. Seed 11 drew zuiden, westen, hond (3 words with no shared topic) and then huishouden from `a1-home`, where hond reads as a household pet. Seed 14 (zon, oosten, zee, odd ochtend) is the same weakness (sunrise link).
- Moving a word between categories changes only `category_id` in `data/annotations.json`. Word ids, translations and audio stay as they are (ADR-003). Note these rows are `reviewed: true` (roundtrip); a category edit there should go through the owner's usual import, not by hand.

## (b) Options for the compass nouns

| | What | Content release | Ids, translations, audio | App change | Needs from owner |
|---|---|---|---|---|---|
| A | New category `a1-directions` (3 nouns) and add it to `ODD_EXCLUDED_GROUPS` | yes (release 8: new category, titles, order shift) | ids stable; one new category title in every UI/learner language | yes (excluded list), plus category lists | accept a 3-word A1 category; confirm title. Heaviest. |
| B | Move the 3 ids to `a1-city-travel` (9 nouns: weg, stad, straat ...), no new category | yes (release 8, 3 `category_id` edits) | ids stable; audio and translations untouched | no. Pair count stays 26 | accept "directions" as part of Şehir ve ulaşım; compass beside weg/straat is still a loose fit, but far less random than beside hond |
| C | Exclude the 3 ids from the odd-one-out pool (new `ODD_EXCLUDED_WORDS` in the app) | no | nothing changes | yes, small app release | nothing but a yes. They stay in `a1-nature` for lists and grids. |

**Recommendation: C.** It fixes seed 11 and seed 14 at once, touches no content, adds no category or pair, and costs the mode only 3 of 10 nouns (7 remain: hond, land, zee, zon, boom, dier, weer, enough for the group role). B is the content-only alternative if the owner wants the topic fixed for everyone; A is not worth it for 3 words. After C, `noun-noorden` (A2) can stay in the pool; if the owner wants all four treated alike, add it to the same list (one more id).

## (c) Borderline rows

| Seed | Row | Decision |
|---|---|---|
| 21 | `noun-brand` (a2-services, "yangın") in the services group | leave: no second answer; the mode keeps unambiguous questions |
| 26 | `noun-boer` (a2-nature-weather) beside insect, landscape | leave: boer is in the nature category on purpose (farm cluster: boerderij, koe, veld); note only |
| 27 | `noun-vlag` (a2-free-time) | leave: weak leisure member but unique odd word; note only |
| 30 | `noun-pech` (a2-city-transport, "aksilik") | leave, note: known finding 6; if the owner wants it cleaner, replace by moving it to a communication/feelings category later, not now (a content release for one word) |

Nothing in (c) needs an owner decision; it is for information.

## Owner items

1. Pick C (recommended), B or A for the compass nouns (one word is enough).
2. Optional: include `noun-noorden` with C.

`npm run validate`: not run (no node_modules in this worktree, machine load above 8). Only this file changed.
