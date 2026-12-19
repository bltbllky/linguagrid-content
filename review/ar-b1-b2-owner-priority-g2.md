# ar B1: owner priority guide, group G2 (9 owner rows, batches 3, 4 and 5)

A reading guide for `review/ar-b1-3-owner.csv` (batch 3, 2 rows), `review/ar-b1-4-owner.csv` (batch 4, 4 rows) and `review/ar-b1-5-owner.csv` (batch 5, 3 rows). It changes no text, fills no `decision` column and sets no `reviewed` flag. Nothing is imported. It follows the form of `review/ar-b1-b2-owner-priority-g1.md`.
"2E" = second editor (fit check); "blind NL" = blind Dutch-to-Arabic writer; "pivot" = blind Arabic-to-English reader. DeepL was not read in any batch (`DEEPL_API_KEY` unset), so every finding row comes to you. You read English only (ADR-032); the Arabic in the tables is for the record, the English next to it is what you judge. The six global rules (R1 to R6) were answered with G1 and are not asked again; no G2 row needs a new rule.

## What to answer (about 5 minutes, then the native reads)
Reply in one message, for example: "Tier 2: all accept. Tier 1: 1.1 yes, 1.2 yes, 1.3 yes, 1.4 yes." I fill the CSV `decision` columns and the import files from that.

Decision tokens, as the sheets' `recommended` column spells them (no script checks the `decision` text; your own wording also works):
- `change` = take the suggested text; `keep` = keep the current text; `accept the fix` = the fix already applied stays; `keep de` = keep the article de (stikstof).
- Word rows: `yes` = take the proposal (change, keep, accept the fix or keep de, as the row's "proposal" says); `no` = the opposite; or name another text.

| Tier | Rows | What it holds | Honest time |
|---|---|---|---|
| 1 must read | 4 | a wrong answer changes the meaning; row 1.2 (laden) is a category question as well as a text question | about 3.5 min (50 s a row, A2 pace) |
| 2 accept unless you object | 5 | applied fixes and keep rows backed by two independent readers or by the English and Turkish glosses | 1 to 2 min if you only say "all accept" |
| 3 style, skip for now | 0 | none: no owner row in G2 is style-only | 0 |

Honest total: about 5 minutes (the plain count is 9 x 0.74 = 6.7 minutes; the guide saves little because G2 is small). The pace is the A2 pace, not measured on B1: UNVERIFIED. The spot-check native reads are separate: `review/ar-b1-3-spot-check.csv`, `review/ar-b1-4-spot-check.csv` and `review/ar-b1-5-spot-check.csv`, each 50 rows (20 words plus 30 extension words, as G1). Reading time is UNVERIFIED for B1 (A2 figure: 10-15 minutes per sample for someone who reads Arabic; none is named). One error in a 20 adds the 30; two errors fail that batch (ADR-019).

## Ranking logic
1. Tier 1 holds a row marked `TIER 1 (read)` in its sheet `question` column: the suggestion changes the meaning, or ours reads as another sense. All four are "SUGGESTED, NOT APPLIED". Tier 2 rows are marked `TIER 2 (accept unless you object)`; I kept both labels.
2. Order inside Tier 1: the category question first (laden), then sense changes where the proposal is a wider or narrower reading (soap, terugsturen, stoer), as in the G1 guide. Order inside Tier 2: sheet order (batch 3, then 4, then 5).
3. In Tier 2 "yes" means the proposal stands: the applied fix stays, the keep stays.

## Tier 1: must read (4 rows, about 3.5 minutes)
Answer per number: "yes" takes the proposal, "no" keeps the current text, or name the alternative.

| # | sheet | id | Dutch | current Arabic | proposal | evidence | yes means |
|---|---|---|---|---|---|---|---|
| 1.1 | batch 3 | noun-soap | soap (en "soap opera") | مُسَلْسَلٌ دِرَامِيّ ("drama series", any TV drama) | change to مُسَلْسَلٌ تِلْفِزْيُونِيٌّ طَوِيل ("long-running TV serial") | writer + 2E both WEAK (ours is wider than "soap opera"; 2E also offers أُوبِرَا صَابُونِيَّة); pivot "drama series"; blind NL wrote the same text as ours; the plain "series" is already serie (A2) | text becomes "long-running TV serial"; no: keep "drama series" |
| 1.2 | batch 4 | verb-laden | laden (en "to load") | حَمَّلَ الْبَضَائِع ("to load goods", the cargo sense) | change to حَمَّلَ الصَّفْحَة ("to load (a page)") | **category question, not only a text question:** the Arabic is the cargo sense, but laden sits in Technology & internet (`b1-technology-internet`); 2E WEAK (cargo sense, tech category); pivot "to load (goods)"; blind NL wrote the bare حَمَّلَ, which is taken by verb-dragen (to carry) | text becomes "to load (a page)" and the word stays in Technology & internet. no: keep the cargo text, and then the word belongs in Traffic & travel (a word-list question: I do not move the word on my own; the project owner or PM decides that move) |
| 1.3 | batch 5 | verb-terugsturen | terugsturen (en "to send back") | أَعَادَ إِرْسَال (usual Arabic for "to resend") | change to أَرْجَعَ بِالْبَرِيد ("to send back by post", built like opsturen "to send by post") | 2E WEAK (reads "to resend", not "to send back"); the pivot still read "to send back"; blind NL wrote أَرْجَعَ | text becomes "to send back by post"; no: keep the current text ("to resend") |
| 1.4 | batch 5 | adj-stoer | stoer (en "tough") | جَرِيء ("bold, daring") | change to قَوِيُّ الْمَظْهَر ("tough-looking") | writer + 2E both WEAK; pivot "bold"; blind NL wrote قَوِيّ, but the plain word for "strong" is taken by sterk; Turkish havalı ("cool") has no Arabic word, so the en/tr sense conflict cannot be settled by rule 18 | text becomes "tough-looking"; no: keep "bold" |

## Tier 2: accept unless you object (5 rows)
Say "Tier 2: all accept" or list the numbers you object to. "Yes" always means the proposal stands.

| # | sheet | id | Dutch | current Arabic | proposal | evidence | yes means |
|---|---|---|---|---|---|---|---|
| 2.1 | batch 3 | noun-opvang | opvang (en "reception (of refugees)") | اِسْتِقْبَالُ اللَّاجِئِين | keep ("reception of refugees") | follows en; 2E (WEAK إِيوَاءٌ وَرِعَايَة) and blind NL (إِيوَاء) prefer the wider "sheltering" (as tr barındırma; rule 18 leans that way), but that word shares its root with onderdak "shelter" (A2) and would be easy to confuse with it; pivot "reception of refugees" | keep; no: take the wider "sheltering" text |
| 2.2 | batch 4 | noun-neerslag | neerslag (en "precipitation") | هُطُول | accept the applied fix (was "rainfall") | 2E WEAK (over-narrow: neerslag also covers snow and hail) and blind NL both wrote هُطُول; tr yağış is precipitation; the pivot read the old text "rainfall" | fix stays (rain, snow, hail) |
| 2.3 | batch 4 | verb-aanmaken | aanmaken (en "to create (an account)") | أَنْشَأَ | accept the applied fix (was "to create an account") | 2E WEAK and blind NL both wrote أَنْشَأَ; the pivot read the old text "to create an account" | fix stays ("to create": an account, a file, a profile) |
| 2.4 | batch 4 | noun-stikstof | stikstof (en "nitrogen") | نِيتْرُوجِين | keep the article de (no text change) | 2E FIT; pivot "nitrogen"; the blind reader guessed "het stikstof", the stored article is "de" (you reviewed it; nl.wiktionary: de stikstof) | keep de |
| 2.5 | batch 5 | adj-exclusief | exclusief (en "excluding") | غَيْرُ مَشْمُولٍ فِي السِّعْر ("not included in the price") | keep | follows en "excluding" and tr hariç; pairs with inbegrepen; 2E FIT; the blind writer took the other sense, "exclusive" (حَصْرِيّ); pivot "not included in the price" | keep; no: the word means "exclusive" and the text changes |

## Tier 3: style, skip for now
None. The other WEAK rows of batches 3 to 5 (writer marks: 18, 17 and 24; many already answered by the settled rules) are not owner rows; they stay optional suggestions in the findings sheets. The 169-row batches follow the rules you settled with G1.

## Counts
| Tier | batch 3 | batch 4 | batch 5 | total |
|---|---|---|---|---|
| 1 | 1 | 1 | 2 | 4 |
| 2 | 1 | 3 | 1 | 5 |
| 3 | 0 | 0 | 0 | 0 |
| all | 2 | 4 | 3 | 9 |

Sources: `review/ar-b1-3-owner.csv`, `review/ar-b1-4-owner.csv`, `review/ar-b1-5-owner.csv`, `review/ar-b1-3.findings.md`, `review/ar-b1-4.findings.md`, `review/ar-b1-5.findings.md`, `review/ar-b1-b2-rules.md`, `review/ar-b1-b2-owner-priority-g1.md` (format), `review/ar-a2-owner-priority.md`.
