# ar B1 and B2: summary of the batches (TEMPLATE, filled after each batch merges)

Same role as `review/ar-a2-summary.md`. **Template only: every cell below is empty on purpose.** Nothing here is a result, and no
count is invented. The PM fills one row after each batch PR merges (run plan section 2.6); the last row of each owner-sheet group
updates the totals. Rules 13 to 18 are settled (2026-12-19, `review/ar-b1-b2-rules.md`).

State line (fill after each batch): `ar B1: <n> translated, 0 reviewed (0 by round trip) / 1164 words; ar B2: <n> translated, 0 reviewed (0 by round trip) / 1572 words`
After batch 2: `ar B1: 319 translated, 0 reviewed (0 by round trip) / 1164 words; ar B2: 0 translated` (batch 2 findings sheet, checked by `npm run validate`).
After batch 3: `ar B1: 488 translated, 0 reviewed (0 by round trip) / 1164 words; ar B2: 0 translated` (batch 3 findings sheet).
After batch 4: `ar B1: 657 translated, 0 reviewed (0 by round trip) / 1164 words; ar B2: 0 translated` (batch 4 findings sheet).
After batch 5: `ar B1: 826 translated, 0 reviewed (0 by round trip) / 1164 words; ar B2: 0 translated` (batch 5 findings sheet).
After batch 6: `ar B1: 995 translated, 0 reviewed (0 by round trip) / 1164 words; ar B2: 0 translated` (batch 6 findings sheet).
After batch 7: `ar B1: 1164 translated, 0 reviewed (0 by round trip) / 1164 words; ar B2: 0 translated` (batch 7 findings sheet; B1 complete).
After batch 8: `ar B1: 1164 translated, 0 reviewed (0 by round trip) / 1164 words; ar B2: 157 translated, 0 reviewed (0 by round trip) / 1572 words` (batch 8 findings sheet; 16 B2 category titles added).
After batch 9: `ar B1: 1164 translated, 0 reviewed (0 by round trip) / 1164 words; ar B2: 314 translated, 0 reviewed (0 by round trip) / 1572 words` (batch 9 findings sheet).
After batch 10: `ar B1: 1164 translated, 0 reviewed (0 by round trip) / 1164 words; ar B2: 471 translated, 0 reviewed (0 by round trip) / 1572 words` (batch 10 findings sheet).
After batch 11: `ar B1: 1164 translated, 0 reviewed (0 by round trip) / 1164 words; ar B2: 628 translated, 0 reviewed (0 by round trip) / 1572 words` (batch 11 findings sheet).
After batch 12: `ar B1: 1164 translated, 0 reviewed (0 by round trip) / 1164 words; ar B2: 785 translated, 0 reviewed (0 by round trip) / 1572 words` (batch 12 findings sheet).
After batch 13: `ar B1: 1164 translated, 0 reviewed (0 by round trip) / 1164 words; ar B2: 942 translated, 0 reviewed (0 by round trip) / 1572 words` (batch 13 findings sheet).
After batch 14: `ar B1: 1164 translated, 0 reviewed (0 by round trip) / 1164 words; ar B2: 1099 translated, 0 reviewed (0 by round trip) / 1572 words` (batch 14 findings sheet).
After batch 15: `ar B1: 1164 translated, 0 reviewed (0 by round trip) / 1164 words; ar B2: 1256 translated, 0 reviewed (0 by round trip) / 1572 words` (batch 15 findings sheet).
After batch 16: `ar B1: 1164 translated, 0 reviewed (0 by round trip) / 1164 words; ar B2: 1414 translated, 0 reviewed (0 by round trip) / 1572 words` (batch 16 findings sheet).
After batch 17: `ar B1: 1164 translated, 0 reviewed (0 by round trip) / 1164 words; ar B2: 1572 translated, 0 reviewed (0 by round trip) / 1572 words` (batch 17 findings sheet; B2 complete).
(from `npm run validate`). DeepL: not read while `DEEPL_API_KEY` is unset; then `three-readers` releases nothing and every finding
row goes to the owner (ADR-012, ADR-019).

## Counts per batch (one row per batch)
Batch 1 is the pilot (B1 words 1 to 150, PR #193); its numbers are in `review/ar-b1-1.findings.md` and are not repeated here.

| batch | level | words | ids (first .. last) | fit FIT/WEAK/WRONG | pivot match/close/mismatch | blind Dutch match/close/mismatch | article disagreements | fixes applied | findings wrong/unsure/style | OK | owner rows | rows on provisional rules | PR |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 2 | B1 | 169 (128 nouns, 18 verbs, 23 adj) | noun-wachtlijst .. noun-voorziening | 161 / 8 / 0 | 157 / 12 / 0 | 124 / 45 / 0 | 0 of 128 nouns | 1 (noun-hygiëne) | 0 / 6 / 2 | 161 | 6 | 15 | #207 |
| 3 | B1 | 169 (123 nouns, 32 verbs, 14 adj) | noun-wijkagent .. noun-koopkracht | 162 / 7 / 0 | 156 / 13 / 0 | 122 / 47 / 0 | 0 of 123 nouns | 0 | 0 / 2 / 5 | 162 | 2 | 13 | #211 |
| 4 | B1 | 169 (122 nouns, 43 verbs, 4 adj) | adj-winstgevend .. noun-oplader | 156 / 13 / 0 | 160 / 9 / 0 | 114 / 55 / 0 | 1 of 122 nouns (stikstof: guess het, list says de, kept) | 2 (noun-neerslag, verb-aanmaken) | 0 / 4 / 10 | 155 | 4 | 23 | #212 |
| 5 | B1 | 169 (96 nouns, 38 verbs, 35 adj) | noun-printer .. adj-verward | 155 / 14 / 0 | 168 / 1 / 0 | 105 / 63 / 1 (exclusief) | 0 of 96 nouns | 0 | 0 / 3 / 12 | 166 | 3 | 19 | #213 |
| 6 | B1 | 169 (94 nouns, 36 verbs, 39 adj) | noun-mentaliteit .. noun-speeltuin | 158 / 11 / 0 | 163 / 6 / 0 | 108 / 59 / 2 (doordeweeks, entree) | 0 of 94 nouns | 1 (verb-afraden) | 0 / 5 / 8 | 164 | 5 | 19 | #215 |
| 7 | B1 | 169 (14 nouns, 81 verbs, 74 adj) | verb-skiën .. verb-tegenvallen | 153 / 16 / 0 | 163 / 6 / 0 | 96 / 70 / 3 (glad, uitvallen, omkeren) | 0 of 14 nouns | 0 | 0 / 3 / 14 | 166 | 3 | 39 | #216 |
| 8 | B2 | 157 (100 nouns, 37 verbs, 20 adj) + 16 titles | noun-arbeid .. noun-zorgpremie | 141 / 16 / 0 | 152 / 5 / 0 | 84 / 72 / 1 (draagkracht) | 1 of 100 nouns (portfolio: guess de, stored het; both articles used, kept) | 0 | 0 / 2 / 16 | 155 | 2 | 32 | #218 |
| 9 | B2 | 157 (93 nouns, 43 verbs, 21 adj) | noun-geldnood .. noun-afschrift | 141 / 16 / 0 | 154 / 3 / 0 | 78 / 78 / 1 (vrijwaren) | 1 of 93 nouns (incasso: guess de, stored het; Woordenlijst m/o, both articles accepted, kept) | 3 (noun-consultatie, verb-verzwaren, noun-oogmerk) | 0 / 6 / 11 | 151 | 6 | 25 | #219 |
| 10 | B2 | 157 (116 nouns, 12 verbs, 29 adj) | noun-beëdiging .. verb-toedienen | 145 / 12 / 0 | 156 / 1 / 0 | 86 / 70 / 1 (oneigenlijk) | 0 of 116 nouns | 1 (noun-staatsbezoek) | 0 / 2 / 8 | 155 | 2 | 16 | #220 |
| 11 | B2 | 157 (115 nouns, 12 verbs, 30 adj) | adj-organisch .. noun-blauwalg | 147 / 10 / 0 | 154 / 3 / 0 | 101 / 56 / 0 | 2 of 115 nouns (cholesterol, reuma: guess het, stored de; Woordenlijst lists both articles for each, kept) | 0 | 0 / 3 / 4 | 154 | 3 | 21 | #222 |
| 12 | B2 | 157 (116 nouns, 23 verbs, 18 adj) | noun-gasveld .. noun-semester | 143 / 14 / 0 | 154 / 3 / 0 | 91 / 66 / 0 | 1 of 116 nouns (wederhoor: guess het, stored de; Woordenlijst m only, kept de) | 0 | 0 / 3 / 10 | 154 | 3 | 17 | #223 |
| 13 | B2 | 157 (109 nouns, 13 verbs, 35 adj) | noun-intonatie .. noun-rolmodel | 148 / 9 / 0 | 156 / 1 / 0 (knooppunt close) | 86 / 71 / 0 | 0 of 109 nouns (plot: Woordenlijst accepts two articles, stored de = guess) | 1 (adj-knus) | 0 / 3 / 5 | 154 | 3 | 15 | #224 |
| 14 | B2 | 157 (60 nouns, 33 verbs, 64 adj) | noun-bewonderaar .. verb-wanhopen | 142 / 14 / 1 (huisman) | 156 / 1 / 0 (huisman close) | 79 / 78 / 0 | 0 of 60 nouns (all 60 accepted in the Woordenlijst) | 1 (noun-huisman) | 0 / 1 / 9 | 156 | 1 | 22 | #226 |
| 15 | B2 | 157 (59 nouns, 31 verbs, 67 adj) | adj-akelig .. noun-bezinning | 149 / 8 / 0 | 154 / 3 / 0 | 69 / 88 / 0 | 0 of 59 nouns (all 59 accepted in the Woordenlijst) | 0 | 0 / 1 / 4 | 156 | 1 | 31 | #227 |
| 16 | B2 | 158 (37 nouns, 19 verbs, 102 adj) | noun-haalbaarheid .. adj-overvloedig | 146 / 12 / 0 | 155 / 3 / 0 | 66 / 92 / 0 | 0 of 37 nouns (all 37 accepted in the Woordenlijst) | 0 | 0 / 0 / 8 | 158 | 0 | 30 | #228 |
| 17 | B2 | 158 (0 nouns, 90 verbs, 68 adj) | adj-precair .. verb-opleven | 133 / 25 / 0 | 143 / 15 / 0 | 57 / 101 / 0 | no check (no nouns) | 0 | 0 / 0 / 21 | 158 | 0 | 52 | #229 |
| **all** | | | | | | | | | | | | | |

Column meanings: "fixes applied" = only where two independent readers agree (A2 practice, owner to confirm for B1 and B2);
"findings" = rows of `ar-<level>-<k>.findings.csv` by severity; "OK" = result rows with verdict OK; "owner rows" = lines of
`ar-<level>-<k>-owner.csv`; "rows on provisional rules" = rows that apply rule 13 to 18 (counted again in "owner rows" if they are listed there).

Released by `three-readers` (ADR-019): none in batch 2 (0 released, 6 held; DeepL not read), none in batch 3 (0 released, 2 held;
DeepL not read), none in batch 4 (0 released, 4 held; DeepL not read), none in batch 5 (0 released, 3 held; DeepL not read), none in batch 6 (0 released, 5 held; DeepL not read), none in batch 7 (0 released, 3 held; DeepL not read), none in batch 8 (0 released, 2 held; DeepL not read), none in batch 9 (0 released, 6 held; DeepL not read), none in batch 10 (0 released, 2 held; DeepL not read), none in batch 11 (0 released, 3 held; DeepL not read), none in batch 12 (0 released, 3 held; DeepL not read), none in batch 13 (0 released, 3 held; DeepL not read), none in batch 14 (0 released, 1 held; DeepL not read), none in batch 15 (0 released, 1 held; DeepL not read), none in batch 16 (0 released, 0 held; DeepL not read), none in batch 17 (0 released, 0 held; DeepL not read). Spot checks: one 20 + 30 sheet per batch (`review/ar-<level>-<k>-spot-check.csv`); tally forced 50 in: none in
batch 2 (pool 163, 0 released), none in batch 3 (pool 167, 0 released), none in batch 4 (pool 165, 0 released), none in batch 5 (pool 166, 0 released), none in batch 6 (pool 164, 0 released), none in batch 7 (pool 166, 0 released), none in batch 8 (pool 155, 0 released), none in batch 9 (pool 151, 0 released), none in batch 10 (pool 155, 0 released), none in batch 11 (pool 154, 0 released), none in batch 12 (pool 154, 0 released), none in batch 13 (pool 154, 0 released), none in batch 14 (pool 156, 0 released), none in batch 15 (pool 156, 0 released), none in batch 16 (pool 158, 0 released), none in batch 17 (pool 158, 0 released).
Batch 3 extra counts (`review/ar-b1-3.findings.md`): writer marks 151 FIT / 18 WEAK; findings 162 OK, 5 WEAK, 0 WRONG, 2 UNSURE;
owner sheet 2 rows (soap tier 1, opvang tier 2); `ar.json` fixes 0.
Batch 4 extra counts (`review/ar-b1-4.findings.md`): writer marks 152 FIT / 17 WEAK; findings 155 OK, 10 WEAK, 0 WRONG, 4 UNSURE;
owner sheet 4 rows (laden tier 1; neerslag, aanmaken, stikstof tier 2); `ar.json` fixes 2 inside the batch (neerslag, aanmaken);
rows on rules 13 to 18: 23 (rule 14: 4, rule 15: 14, rule 16: 3, rule 18: 3; afkoelen counted once).
Batch 5 extra counts (`review/ar-b1-5.findings.md`): writer marks 145 FIT / 24 WEAK; findings 154 OK, 12 WEAK, 0 WRONG, 3 UNSURE;
owner sheet 3 rows (terugsturen, stoer tier 1; exclusief tier 2); `ar.json` fixes none; rows on rules 13 to 18: 19 (rule 14: 1,
rule 15: 16, rule 16: 1, rule 18: 1).
Batch 6 extra counts (`review/ar-b1-6.findings.md`): writer marks 153 FIT / 16 WEAK; findings 156 OK, 8 WEAK, 0 WRONG, 5 UNSURE;
owner sheet 5 rows (nuchter tier 1; afraden fix, schema, doordeweeks, entree tier 2); `ar.json` fixes 1 inside the batch (afraden
`ثَنَى عَنْ` -> `نَصَحَ بِعَدَم`); rows on rules 13 to 18: 19 (rule 14: 3, rule 15: 16).
Batch 7 extra counts (`review/ar-b1-7.findings.md`): writer marks 148 FIT / 21 WEAK; findings 152 OK, 14 WEAK, 0 WRONG, 3 UNSURE;
owner sheet 3 rows (uitvallen tier 1; glad, omkeren tier 2); `ar.json` fixes none; rows on rules 13 to 18: 39 (rule 14: 4,
rule 15: 27, rule 16: 4, rule 18: 5; matig counted once). B1 is complete: 1164 translated, 0 reviewed.
Batch 8 extra counts (`review/ar-b2-1.findings.md`, first B2 batch, sheets `ar-b2-1-*`): writer marks 130 FIT / 27 WEAK; findings 139 OK,
16 WEAK, 0 WRONG, 2 UNSURE; owner sheet 2 rows, both tier 2 (draagkracht keep, portfolio keep `het`); `ar.json` text fixes none;
the 16 B2 category titles checked by the compare editor, none changed; rows on rules 13 to 18: 32 (rule 14: 2, rule 15: 27,
rule 16: 1, rule 18: 3; evaluatie counted once). State after the merge: ar B1 1164 + B2 157 translated, 0 reviewed.
Batch 9 extra counts (`review/ar-b2-2.findings.md`, sheets `ar-b2-2-*`): writer marks 138 FIT / 19 WEAK; findings 140 OK, 11 WEAK,
0 WRONG, 6 UNSURE; owner sheet 6 rows, all tier 2 (accept the fix: consultatie, verzwaren, oogmerk; keep: afschrijven, incasso `het`,
vrijwaren); `ar.json` text fixes 3 inside the batch (consultatie `اِسْتِشَارَةٌ عَامَّة` -> `اِسْتِشَارَة`, verzwaren `شَدَّدَ الْعُقُوبَة` ->
`شَدَّدَ`, oogmerk `قَصْدٌ جِنَائِيّ` -> `قَصْد`); rows on rules 13 to 18 and rule 10: 25 distinct (rule 14: 1, rule 15: 13, rule 16: 6,
rule 18: 6, rule 10 only: 1). State after the merge: ar B1 1164 + B2 314 translated, 0 reviewed.
Batch 10 extra counts (`review/ar-b2-3.findings.md`, sheets `ar-b2-3-*`): writer marks 134 FIT / 23 WEAK; findings 147 OK, 8 WEAK,
0 WRONG, 2 UNSURE; owner sheet 2 rows, both tier 2 (accept the staatsbezoek fix, keep oneigenlijk); `ar.json` text fixes 1 inside the
batch (staatsbezoek `زِيَارَةٌ رَسْمِيَّة` -> `زِيَارَةُ دَوْلَة`); rows on rules 13 to 18 and rule 10: 16 distinct (rule 15: 11, rule 18: 7,
rule 10 only: 3; five rows count under both 15 and 18). State after the merge: ar B1 1164 + B2 471 translated, 0 reviewed.
Batch 11 extra counts (`review/ar-b2-4.findings.md`, sheets `ar-b2-4-*`): writer marks 132 FIT / 25 WEAK; findings 150 OK, 4 WEAK,
0 WRONG, 3 UNSURE; owner sheet 3 rows, all tier 2 (bezwijken keep, cholesterol keep `de`, reuma keep `de`); `ar.json` text fixes none;
articles: all 115 stored articles accepted in the Woordenlijst, 2 guesses differ (cholesterol, reuma; both articles accepted); rows on
rules 13 to 18 and rule 10: 21 distinct (rule 14: 2, rule 15: 9, rule 16: 2, rule 18: 8, rule 10 only: 4; rows under two rules counted
once). State after the merge: ar B1 1164 + B2 628 translated, 0 reviewed.
Batch 12 extra counts (`review/ar-b2-5.findings.md`, sheets `ar-b2-5-*`): writer marks 123 FIT / 34 WEAK; findings 144 OK, 10 WEAK,
0 WRONG, 3 UNSURE; owner sheet 3 rows, all tier 2 (keep toxisch, keep afmelden, keep wederhoor `de`); `ar.json` text fixes none (four
rules-blocked cases: toxisch, component, genereren, opdoen); articles: all 116 stored articles listed in the Woordenlijst, 1 disagreement
(wederhoor, stored de, Woordenlijst m only, so de); rows on rules 13 to 18 and rule 10: 17 distinct (rule 13: 1, rule 14: 1, rule 15: 8,
rule 16: 2, rule 18: 6, rule 10 only: 5; rows under two rules counted once). State after the merge: ar B1 1164 + B2 785 translated,
0 reviewed.
Batch 13 extra counts (`review/ar-b2-6.findings.md`, sheets `ar-b2-6-*`): writer marks 132 FIT / 25 WEAK; findings 149 OK, 5 WEAK,
0 WRONG, 3 UNSURE; owner sheet 3 rows (tier 1: poppodium, suggested and not applied; tier 2: knus, accept the applied fix, and
knooppunt, keep); `ar.json` text fixes 1 inside the batch (knus `صَغِيرٌ وَدَافِئ` -> `دَافِئٌ وَمُرِيح`); articles: all 109 stored articles
accepted in the Woordenlijst, 0 disagreements (plot accepts two articles, stored de); rows on rules 13 to 18 and rule 10: 15 distinct
(rule 14: 2, rule 15: 7, rule 16: 2, rule 18: 2, rule 10 only: 4; rows under two rules counted once). State after the merge: ar B1 1164
+ B2 942 translated, 0 reviewed.
Batch 14 extra counts (`review/ar-b2-7.findings.md`, sheets `ar-b2-7-*`): writer marks 129 FIT / 28 WEAK; fit check 142 FIT, 14 WEAK,
1 WRONG (huisman, the first WRONG of B2); findings 147 OK, 9 WEAK, 0 WRONG, 1 UNSURE (huisman); owner sheet 1 row, tier 1 (huisman, accept
the applied fix); `ar.json` text fixes 1 inside the batch (huisman `رَبُّ مَنْزِل` -> `رَجُلٌ مُتَفَرِّغٌ لِشُؤُونِ الْبَيْت`); articles: all 60 stored
articles accepted in the Woordenlijst, 0 disagreements; rows on rules 13 to 18 and rule 10: 22 distinct (rule 14: 1, rule 15: 6, rule 16: 1,
rule 18: 4, rule 10 only: 10). State after the merge: ar B1 1164 + B2 1099 translated, 0 reviewed.
Batch 15 extra counts (`review/ar-b2-8.findings.md`, sheets `ar-b2-8-*`): writer marks 128 FIT / 29 WEAK; fit check 149 FIT, 8 WEAK,
0 WRONG; findings 152 OK, 4 WEAK, 0 WRONG, 1 UNSURE (zalig); owner sheet 1 row, tier 2 (zalig, keep); `ar.json` text fixes none;
articles: all 59 stored articles accepted in the Woordenlijst, 0 disagreements; rows on rules 13 to 18 and rule 10: 31 distinct (rule 14: 3,
rule 15: 11, rule 16: 2, rule 18: 2, rule 10 only: 13). State after the merge: ar B1 1164 + B2 1256 translated, 0 reviewed.
Batch 16 extra counts (`review/ar-b2-9.findings.md`, sheets `ar-b2-9-*`): writer marks 123 FIT / 35 WEAK; fit check 146 FIT, 12 WEAK,
0 WRONG; findings 150 OK, 8 WEAK, 0 WRONG, 0 UNSURE; owner sheet 0 rows (header only); `ar.json` text fixes none; articles: all 37 stored
articles accepted in the Woordenlijst, 0 disagreements; rows on rules 13 to 18 and rule 10: 30 distinct (rule 15: 8, rule 16: 2, rule 18: 4,
rule 10 only: 16). State after the merge: ar B1 1164 + B2 1414 translated, 0 reviewed.
Batch 17 extra counts (`review/ar-b2-10.findings.md`, sheets `ar-b2-10-*`; last B2 batch, 0 nouns): writer marks 114 FIT / 44 WEAK; fit check 133 FIT,
25 WEAK, 0 WRONG; findings 137 OK, 21 WEAK, 0 WRONG, 0 UNSURE; owner sheet 0 rows (header only); `ar.json` text fixes none; articles: no check
(no nouns, `article_guess` empty on all 158 rows); rows on rules 13 to 18 and rule 10: 52 distinct (rule 14: 2, rule 15: 25, rule 16: 1,
rule 18: 3, rule 10 only: 21). State after the merge: ar B1 1164 + B2 1572 translated, 0 reviewed (B2 complete).

## Pause 1 answered 2026-12-19 (group G1 closed)
Owner (relayed by the coordinator, "Onerin gib"): "Kurallar 1-6: evet. Tier 1: hepsi evet. Tier 2: hepsi kabul."
- Rules 13 to 18 settled (all yes); `decision` filled in `review/ar-b1-1-owner.csv` and `review/ar-b1-2-owner.csv`.
- 6 texts changed in `data/translations/ar.json`: doelstelling `هَدَفٌ مُحَدَّد`, zorgvuldig `حَرِيص`, werkvloer `مَوْقِعُ الْعَمَل`, stadsdeel `قِسْمٌ مِنَ الْمَدِينَة`, motivatie `دَافِعِيَّة`, vergaderen `اِجْتَمَعَ`.
- Kept: moordenaar (phrase), hygiëne (fix stays), bevallen, plicht, ademen.
- Nothing imported, `reviewed` stays false for all `ar` B1 rows, `ar` stays excluded. The import of the two owner sheets (ADR-012) and the native-read spot checks are still to come.
- nauwkeurig (needs `دَقِيق`, free now) is not yet written.

## Owner sheets (fill when sheets exist)
`review/ar-<level>-<k>-owner.csv`: pilot (batch 1): 11, batch 2: 6. Total: 17 (group G1, closed with batch 2). Group G2: batch 3: 2, batch 4: 4, batch 5: 3. Total: 9 (group G2, batches 3 to 5, closes with batch 5). Group G3: batch 6: 5, batch 7: 3. Total: 8 (group G3, batches 6 and 7, closes with batch 7). Group G4: batch 8: 2 (both tier 2), batch 9: 6 (all tier 2), batch 10: 2 (both tier 2). Total: 10 (group G4, batches 8 to 10, closed with batch 10; its owner priority guide is a separate PR by the business analyst, not written here). Group G5 (batches 11 to 13): batch 11: 3 (all tier 2: bezwijken keep, cholesterol keep `de`, reuma keep `de`), batch 12: 3 (all tier 2: toxisch keep, afmelden keep, wederhoor keep `de`), batch 13: 3 (tier 1: poppodium; tier 2: knus accept the fix, knooppunt keep). Total: 9 = 3 + 3 + 3 (group G5, batches 11 to 13, closed with batch 13; its owner priority guide is a separate PR by the business analyst, not written here). Group G6 (batches 14 to 17): batch 14: 1 (tier 1: huisman, accept the applied fix), batch 15: 1 (tier 2: zalig, keep), batch 16: 0, batch 17: 0. Total: 2 = 1 + 1 + 0 + 0 (group G6, batches 14 to 17, closed with batch 17; owner priority guide: `review/ar-b1-b2-owner-priority-g6.md`, tier 1: 1, tier 2: 1, tier 3: 0). The owner reads English, never Arabic (ADR-032).
Owner priority guide for G1: `review/ar-b1-b2-owner-priority-g1.md` (tier 1: 5, tier 2: 6, tier 3: 0, global rules: 6).

## Rules in force
Rules 1 to 12 settled (`review/ar-a2-summary.md`). Rules 13 to 18 settled 2026-12-19 (`review/ar-b1-b2-rules.md`): owner "Kurallar 1-6: evet"; rule 18 reads schilder = artist, werkvloer decided by row 1.3.

## Open questions across batches
- <sense conflict, rule conflict or earlier-owner-decision clash found in a batch; one line each, with the batch and id>

## Next steps
1. <what the owner answers, what the PM does next>

---

# Owner priority guide (TEMPLATE, one per owner-sheet group, not per batch)

Copy to `review/ar-<level>-<group>-owner-priority.md` and fill. Modelled on `review/ar-a2-owner-priority.md`. A reading guide only:
it changes no text, fills no `decision` column and sets no `reviewed` flag. Nothing is imported. "2E" = second editor (fit check);
"blind NL" = blind Dutch-to-Arabic writer; "pivot" = blind Arabic-to-English reader.

## Title line
`# ar <level>: owner priority guide (<n> owner rows, batches <a> to <b>)`

## What to answer
Reply in one message, for example: "Global rules: accept. Tier 2: all accept. Tier 3: accept all recommendations. Tier 1: 1.1 yes, 1.2 no, ...".
The editor fills the CSV columns and the import files from that.

| Tier | Rows | What it holds | Honest time |
|---|---|---|---|
| 1 must read | | a wrong answer changes the meaning, or touches an earlier owner decision | about 50 s a row (A2 pace) |
| 2 accept unless you object | | applied fixes backed by two independent readers or a dictionary, plus keep rows confirmed by en and the pivot | skim, or 2 min for "all accept" |
| 3 style, skip for now | | vowel marks, register, article only, category only: no meaning can change | 2 min for "accept all recommendations" |
| Global rules and open items | | PROVISIONAL rules 13 to 18 until answered, plus any open item | 3 min |

Time figures are the A2 pace and an estimate until the group is measured. Native reads of the 20-word spot checks are separate and
need someone who reads Arabic (none is named): one error adds 30 words, two errors fail the batch.

## Global rules (ask once)
- Rules 13 to 18 (PROVISIONAL): one line per rule, answer yes / no / own wording, with the rows that apply it.

## Tier 1: must read
Answer per number: "yes" takes the proposal, "no" keeps the current text, or name the alternative.

| # | batch | id | Dutch | current Arabic | proposal | evidence | yes means |
|---|---|---|---|---|---|---|---|
| 1.1 | | | | | | which readers agree or differ (writer, 2E, pivot, blind NL, DeepL not read) | what changes; what "no" keeps |

Placing rule: a row is Tier 1 when a reading changes the meaning, two readers disagree on sense, the row touches an earlier owner
decision, or it applies a PROVISIONAL rule that the owner has not yet answered.

## Tier 2: accept unless you object
Table with the same columns, one line each; say "all accept" or name the numbers you reject.

## Tier 3: style
Table or short list: vowel marks, register, article only, category only. "Accept all recommendations" covers them.
