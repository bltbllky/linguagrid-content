# ar B2: owner priority guide, group G4 (10 owner rows, batches 8, 9 and 10)

A reading guide for `review/ar-b2-1-owner.csv` (batch 8, 2 rows), `review/ar-b2-2-owner.csv` (batch 9, 6 rows) and `review/ar-b2-3-owner.csv` (batch 10, 2 rows). It changes no text, fills no `decision` column and sets no `reviewed` flag. Nothing is imported. It follows the form of `review/ar-b1-b2-owner-priority-g3.md`.
The sheet names `ar-b2-1`, `ar-b2-2` and `ar-b2-3` are the stems of run plan batches 8, 9 and 10 (the B2 batches counted within the level). "2E" = second editor (fit check); "blind NL" = blind Dutch-to-Arabic writer; "pivot" = blind Arabic-to-English reader. DeepL was not read in any of the three batches (`DEEPL_API_KEY` unset), so every finding row comes to you. You read English only (ADR-032); the Arabic in the tables is for the record, the English next to it is what you judge. The six global rules (R1 to R6) were answered with G1 and are not asked again; no G4 row needs a new rule.

## The four applied fixes
Four of the ten rows are fixes already applied to `ar.json` text: consultatie, verzwaren, oogmerk (batch 9) and staatsbezoek (batch 10). For these you are asked only to accept the fix or to restore the previous text. No Arabic reader has checked them: the second editor and the blind Dutch writer are agents, and no human who reads Arabic has seen them (UNVERIFIED until a native spot-check read).

## What to answer (about 3 minutes, then the native reads)
Reply in one message, for example: "Tier 2: all accept." I fill the CSV `decision` columns and the import files from that.

Decision tokens, as the sheets' `recommended` column spells them (no script checks the `decision` text; your own wording also works):
- `keep` = keep the current text (no change); `accept the fix` = the fix already applied stays; `keep het` = keep the stored article "het" (and the text stays).
- Word rows: `yes` = take the proposal as the row's "proposal" says; `no` = the opposite (for a fix: restore the previous text; for a keep: take the other text named); or name another text.

| Tier | Rows | What it holds | Honest time |
|---|---|---|---|
| 1 must read | 0 | none: no sheet row is marked `TIER 1 (read)`; all ten are marked `TIER 2 (accept unless you object)`, and none moves a text between two words | 0 |
| 2 accept unless you object | 10 | four applied fixes, four keep rows and two article rows (keep het), backed by the English and Turkish glosses | 2 to 3 min if you only say "all accept" |
| 3 style, skip for now | 0 | none: no owner row in G4 is style-only | 0 |

Honest total: about 3 minutes (the plain count is 10 x 0.74 = 7.4 minutes; the guide saves more than half because every row is Tier 2 and can be answered in one line). The pace is the A2 pace, not measured on B2: UNVERIFIED. The spot-check native reads are separate: `review/ar-b2-1-spot-check.csv`, `review/ar-b2-2-spot-check.csv` and `review/ar-b2-3-spot-check.csv`, each 50 rows (20 words plus 30 extension words, as G1). Reading time is UNVERIFIED for B2 (A2 figure: 10-15 minutes per sample for someone who reads Arabic; none is named). One error in a 20 adds the 30; two errors fail that batch (ADR-019).

## Ranking logic
1. Tier 1 holds a row marked `TIER 1 (read)` in its sheet `question` column. No G4 row has that mark, so Tier 1 is empty. Tier 2 rows are marked `TIER 2 (accept unless you object)`; I kept the label.
2. Order inside Tier 2: applied fixes first (they already changed the text), then keep rows, then the article rows; inside each, sheet order (batch 8, 9, 10).
3. In Tier 2 "yes" means the proposal stands: the applied fix stays, the keep stays.

## Tier 1: must read (0 rows)
Empty. No sheet row is tier 1 (see Ranking logic, point 1), so there is nothing here that needs a careful read.

## Tier 2: accept unless you object (10 rows)
Say "Tier 2: all accept" or list the numbers you object to. "Yes" always means the proposal stands.

| # | sheet | id | Dutch | current Arabic | proposal | evidence | yes means |
|---|---|---|---|---|---|---|---|
| 2.1 | batch 9 | noun-consultatie | consultatie (en "consultation (public)") | اِسْتِشَارَة ("consultation") | accept the fix (was "public consultation", Arabic اِسْتِشَارَةٌ عَامَّة) | any consultation, as Turkish istişare; 2E (WEAK: too narrow, "public" only; suggests اِسْتِشَارَة) and blind NL both wrote it; the pivot read the old text "public consultation"; rule 18 points to the bare word | fix stays; no: restore "public consultation" |
| 2.2 | batch 9 | verb-verzwaren | verzwaren (en "to increase (a sentence)") | شَدَّدَ ("to tighten, make heavier") | accept the fix (was "to increase (a sentence)", Arabic شَدَّدَ الْعُقُوبَة) | covers a sentence or rules, as Turkish ağırlaştırmak; 2E (WEAK: too narrow, also covers rules or demands) and blind NL both wrote شَدَّدَ; the pivot read the old text "to increase the sentence"; sits next to aanscherping تَشْدِيد (one root) | fix stays; no: restore "to increase the sentence" |
| 2.3 | batch 9 | noun-oogmerk | oogmerk (en "intent (aim)") | قَصْد ("intent, aim") | accept the fix (was "criminal intent", Arabic قَصْدٌ جِنَائِيّ) | English intent (aim), Turkish kasıt; 2E (WEAK: too narrow, oogmerk is aim or intent in general) and blind NL both wrote قَصْد; the pivot read the old text "criminal intent" | fix stays; no: restore "criminal intent" |
| 2.4 | batch 10 | noun-staatsbezoek | staatsbezoek (en "state visit") | زِيَارَةُ دَوْلَة ("state visit", literally "visit of state") | accept the fix (was "official visit", Arabic زِيَارَةٌ رَسْمِيَّة) | as English and Turkish devlet ziyareti; 2E (WEAK: too broad, any official visit) and blind NL both wrote it; the pivot read the old text as "state visit" | fix stays; no: restore "official visit" |
| 2.5 | batch 8 | noun-draagkracht | draagkracht (en "ability to pay") | قُدْرَةٌ عَلَى الدَّفْع ("ability to pay") | keep ("ability to pay") | English ability to pay, Turkish ödeme gücü; 2E FIT; pivot "ability to pay"; the blind writer took the other sense, الْقُدْرَة عَلَى التَّحَمُّل ("capacity to bear, endurance") | keep; no: the text changes to "capacity to bear, endurance" |
| 2.6 | batch 9 | verb-afschrijven | afschrijven (en "to write off") | شَطَبَ مِنَ الْحِسَابَات ("to write off (from the accounts)") | keep | English to write off; Turkish "amortize" (depreciate) is taken by verbruiken's Arabic verb; the blind writer's أَهْلَكَ also reads "to destroy"; 2E WEAK: prefers خَصَمَ مِنَ الْحِسَاب, the everyday Dutch "to debit (an account)", which neither English nor Turkish gives; pivot "to write off"; no free common text exists (rule 18 question) | keep; no: the text changes to "to debit (an account)" |
| 2.7 | batch 9 | verb-vrijwaren | vrijwaren (en "to safeguard (indemnify)") | أَعْفَى مِنَ الْمَسْؤُولِيَّة ("to exempt from liability") | keep | Turkish muaf tutmak (rule 18), English to safeguard (indemnify); pivot "to indemnify (release from liability)"; blind NL wrote حَمَى and 2E suggests صَانَ / حَمَى مِنْ, both "to protect", which clash with koorts حُمَّى (a vowel-only twin, rule 10) and beschermen حَمَى مِنَ الْأَذَى | keep; no: the text changes to "to protect" |
| 2.8 | batch 10 | adj-oneigenlijk | oneigenlijk (en "improper (misused)") | خَارِجٌ عَنِ الْغَرَض ("outside its purpose") | keep | English improper (misused), Turkish amacı dışı; pivot "improper (outside its purpose)"; the blind writer took the other sense, مَجَازِيّ ("figurative", in oneigenlijke zin); 2E WEAK: offers غَيْرُ سَلِيم / غَيْرُ مَشْرُوع ("unsound" or "illegitimate") | keep; no: take "unsound" or "illegitimate" |
| 2.9 | batch 8 | noun-portfolio | portfolio (en "portfolio") | مِلَفُّ أَعْمَال ("portfolio"); article question only | keep het (the stored article is "het"; the text stays) | the blind reader guessed "de portfolio"; the stored "het" is one you reviewed; nl.wiktionary allows both ("m / o"); 2E FIT; pivot "portfolio"; no text change | keep het; no: change the article to "de" |
| 2.10 | batch 9 | noun-incasso | incasso (en "direct debit") | خَصْمٌ تِلْقَائِيّ ("automatic debit"); article question | keep het (the text stays "automatic debit") | the blind reader guessed "de incasso"; the stored "het" is one you reviewed; the Woordenlijst allows both (m/o; nl.wiktionary `het`, en.wiktionary `m`); text is English direct debit, Turkish otomatik tahsilat; 2E FIT; pivot "direct debit"; the blind writer took "debt collection" (تَحْصِيلُ دَيْن) | keep het; no: change the article to "de" |

## Tier 3: style, skip for now
None. The other WEAK rows of batches 8 to 10 (2E marks: 16 in batch 9 and 12 in batch 10; batch 8 not counted here) are not owner rows; they stay optional suggestions in the findings sheets.

## Counts
| Tier | batch 8 | batch 9 | batch 10 | total |
|---|---|---|---|---|
| 1 | 0 | 0 | 0 | 0 |
| 2 | 2 | 6 | 2 | 10 |
| 3 | 0 | 0 | 0 | 0 |
| all | 2 | 6 | 2 | 10 |

Sources: `review/ar-b2-1-owner.csv`, `review/ar-b2-2-owner.csv`, `review/ar-b2-3-owner.csv`, `review/ar-b2-1.findings.md`, `review/ar-b2-2.findings.md`, `review/ar-b2-3.findings.md`, `review/ar-b2-1.findings.csv`, `review/ar-b2-2.findings.csv`, `review/ar-b2-3.findings.csv`, `review/ar-b1-b2-rules.md`, `review/ar-b1-b2-owner-priority-g3.md` (format), `review/ar-b1-b2-owner-priority-g1.md`.
