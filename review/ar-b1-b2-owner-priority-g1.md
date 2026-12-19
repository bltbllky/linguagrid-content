# ar B1: owner priority guide, group G1 (17 owner rows, pilot plus batch 2)

A reading guide for `review/ar-b1-1-owner.csv` (pilot, 11 rows) and `review/ar-b1-2-owner.csv` (batch 2, 6 rows). It changes no text, fills no `decision` column and sets no `reviewed` flag. Nothing is imported. G1 closes with batch 2.
"2E" = second editor (fit check); "blind NL" = blind Dutch-to-Arabic writer; "pivot" = blind Arabic-to-English reader. DeepL was not read in any batch (`DEEPL_API_KEY` unset), so every finding row comes to you. You read English only (ADR-032); the Arabic in the tables is for the record, the English next to it is what you judge.

## What to answer (about 11 minutes, then the native reads)
Reply in one message, for example: "Rules 1-6: yes. Tier 2: all accept. Tier 1: 1.1 yes, 1.2 yes, 1.3 yes, 1.4 yes, 1.5 keep." I fill the CSV `decision` columns and the import files from that.

Decision tokens, as the sheets' `recommended` column spells them (no script checks the `decision` text; your own wording also works):
- Rule rows (R1 to R6): `yes` or `no`, or your own wording (R6 may name a sense for schilder).
- Word rows: `yes` = take the proposal (`change` to the suggested text, `keep` the current text, or `accept the fix` where one is applied); `no` = the opposite; or name another text.

| Tier | Rows | What it holds | Honest time |
|---|---|---|---|
| Global rules | 6 | the six PROVISIONAL rules 13 to 18 (pilot rules 1 to 6); they also settle 15 later rows | 4-5 min (6 x 0.74) |
| 1 must read | 5 | a wrong answer changes the meaning, or the row applies a PROVISIONAL rule or clashes with another row | about 4 min (50 s a row, A2 pace) |
| 2 accept unless you object | 6 | suggestions or fixes backed by two independent readers, plus keep rows confirmed by the pivot | 2 min if you only say "all accept" |
| 3 style, skip for now | 0 | none: no owner row in G1 is style-only | 0 |

Honest total: about 11 minutes (the plain count is 17 x 0.74 = 12.6 minutes, `ar-b1-pilot-numbers.md`; the guide saves little because G1 is small). The pace is the A2 pace, not measured on B1: UNVERIFIED. The spot-check native reads are separate: `review/ar-b1-1-spot-check.csv` and `review/ar-b1-2-spot-check.csv`, each 20 words plus 30 extension words. Reading time is UNVERIFIED for B1 (A2 figure: 10-15 minutes per sample for someone who reads Arabic; none is named). One error in a 20 adds the 30; two errors fail that batch (ADR-019).

## Ranking logic
1. Tier 1 holds a row when a reading changes the meaning, the row applies a PROVISIONAL rule that you have not answered, or it clashes with another row. The pilot sheet has no tier label, so I derived the pilot tiers this way (A2 precedent): the 5 word rows are "suggested, not applied"; those that apply provisional rule 15 or 18 or decide a sense against another row are Tier 1 (doelstelling, zorgvuldig, werkvloer), the two plain wording improvements chosen by two independent readers are Tier 2 (motivatie, vergaderen). The 6 rule rows are the global rules, as in A2.
2. Order inside Tier 1: rows tied to a rule first (doelstelling, werkvloer), then sense changes (zorgvuldig, stadsdeel), then the one keep (moordenaar). The `question` column of batch 2 already carries its tier (TIER 1 or TIER 2); I kept both.
3. Tier 2: in this tier "yes" means the proposal stands. For the pilot suggestions (not yet applied) that means the text changes; for batch 2 it is the applied fix or the keep.

## Six global rules (answer once; the rows they cover follow)
The six questions of the pilot sheet, PROVISIONAL until you answer (`review/ar-b1-b2-rules.md`, rules 13 to 18). A `no` changes the covered rows in the import (run plan 2.3); the recommendation is yes for all six.

| # | pilot rule | rule | rows it covers | what "no" does |
|---|---|---|---|---|
| R1 | 1 (rule 13) | a text may start with "al-" (the definite article) when the fixed term has no indefinite form | minimumloon "the minimum wage" (1 row) | minimumloon gets another text |
| R2 | 2 (rule 14) | a plain B1 verb that would be a vowel-only twin of an older noun gets a short complement; inside B1 the noun gets it | inschatten, boren, verven (verbs); isolatie, medewerking (nouns); batch 2: ademen (keep) | "to breathe air" (ademen) becomes plain "to breathe"; the pilot rows change |
| R3 | 3 (rule 15) | a B1 word whose A1/A2 neighbour holds the plain gloss gets a qualifier | 7 pilot rows (factuur, wand, ophangen, netto, comfort, expertise, uitbetalen) plus doelstelling and moordenaar here | the qualifiers drop; expect 5 to 15 rows per batch to change |
| R4 | 4 (rule 16) | a final adverb keeps its tanwin | inhuren "to hire temporarily" (1 row) | the final word loses its tanwin |
| R5 | 5 (rule 17) | B1 category titles differ from the A1/A2 titles, because exact text must be unique | 3 titles: describing, everyday verbs, feelings and character | the three titles get other wording |
| R6 | 6 (rule 18) | where en is wider or narrower than tr, the sense follows tr | schilder "artist" (alternative: house painter), contant "cash"; werkvloer is Tier 1 row 1.3 | say which sense for schilder |

## Tier 1: must read (5 rows, about 4 minutes)
Answer per number: "yes" takes the proposal, "no" keeps the current text, or name the alternative.

| # | sheet | id | Dutch | current Arabic | proposal | evidence | yes means |
|---|---|---|---|---|---|---|---|
| 1.1 | pilot 1 | noun-doelstelling | doelstelling | غَايَة | change to هَدَفٌ مُحَدَّد ("set goal") | writer + 2E both WEAK; blind NL wrote هَدَفٌ; pivot "aim, goal"; applies R3 (bare هَدَف is doel, A2) | text becomes "set goal"; no: keep غَايَة ("ultimate end", literary) |
| 1.2 | pilot 1 | adj-zorgvuldig | zorgvuldig | دَقِيق | change to حَرِيص ("careful") | both editors WEAK; pivot "precise, careful"; blind NL kept دَقِيق; later B1 word nauwkeurig "accurate" needs دَقِيق | text becomes "careful"; no: keep دَقِيق and nauwkeurig needs another text |
| 1.3 | pilot 1 | noun-werkvloer | werkvloer | بِيئَةُ الْعَمَل | change to مَوْقِعُ الْعَمَل ("the work site", en shop floor) | 2E + blind NL both مَوْقِعُ الْعَمَل; pivot "work environment"; ours follows tr çalışma ortamı, en is shop floor | yes follows en; if yes, R6 drops werkvloer; no keeps the tr sense |
| 1.4 | batch 2 | noun-stadsdeel | stadsdeel | مِنْطَقَةٌ بَلَدِيَّة | change to قِسْمٌ مِنَ الْمَدِينَة ("part of the city") | writer + 2E both flag ours; pivot "municipal district" (can read as the whole municipality); blind NL حَيٌّ فِي الْمَدِينَة not used because buurt (A1) is حَيّ | text becomes "part of the city"; no: keep "municipal district" |
| 1.5 | batch 2 | noun-moordenaar | moordenaar | مُرْتَكِبُ جَرِيمَةِ قَتْل | keep the 3-word phrase ("perpetrator of a murder") | 2E + blind NL wrote قَاتِل ("murderer"); pivot "murderer"; قَاتِل differs from vechten قَاتَلَ ("to fight", A2) only in vowel marks (a 6th accepted vowel-only pair, rule 10); applies R3 | keep the phrase; no: take the plain word قَاتِل |

## Tier 2: accept unless you object (6 rows)
Say "Tier 2: all accept" or list the numbers you object to. "Yes" always means the proposal stands.

| # | sheet | id | Dutch | current Arabic | proposal | evidence | yes means |
|---|---|---|---|---|---|---|---|
| 2.1 | pilot 1 | noun-motivatie | motivatie | دَافِع | change to دَافِعِيَّة ("motivation") | writer + 2E both WEAK; pivot "motive, motivation"; blind NL kept دَافِع | text becomes "motivation"; no: keep دَافِع ("motive") |
| 2.2 | pilot 1 | verb-vergaderen | vergaderen | عَقَدَ اِجْتِمَاع | change to اِجْتَمَعَ ("met") | 2E + blind NL chose it independently; pivot "to hold a meeting" | text becomes "met"; no: keep "held a meeting" |
| 2.3 | batch 2 | noun-hygiëne | hygiëne | نَظَافَةٌ صِحِّيَّة | accept the applied fix (was نَظَافَة "cleanliness") | 2E + blind NL both wrote نَظَافَةٌ صِحِّيَّة; pivot read the old text | fix stays (already in `ar.json`, `reviewed` false) |
| 2.4 | batch 2 | verb-bevallen | bevallen | أَنْجَبَ | keep (read back as "to give birth") | pivot and blind NL "to give birth"; 2E and blind NL wrote feminine وَلَدَتْ, which breaks the masculine verb form (rule 8); masculine وَلَدَ is jongen "boy" without vowels | keep |
| 2.5 | batch 2 | noun-plicht | plicht | اِلْتِزَام | keep (literally "obligation"; read back "duty") | 2E + blind NL wrote وَاجِب, which is already the exact text of taak (A2); the same text twice is not allowed (rule 10) | keep |
| 2.6 | batch 2 | verb-ademen | ademen | تَنَفَّسَ الْهَوَاء | keep ("to breathe air") | 2E + blind NL wrote تَنَفَّسَ, a vowel-only twin of ademhaling تَنَفُّس (A2); answered by global rule R2, so no separate answer (I place it here, not in Tier 1, to avoid asking twice) | keep; if you answer R2 no, it becomes "to breathe" |

## Tier 3: style, skip for now
None. The 2 WEAK rows of batch 2 (therapie, gebit) and the 8 WEAK rows of the pilot are not owner rows; they stay optional suggestions in the findings sheets. The 15 batch 2 rows and the pilot rows on PROVISIONAL rules follow your answers to R1 to R6.

## Counts
| Tier | pilot | batch 2 | total |
|---|---|---|---|
| Global rules | 6 | 0 | 6 |
| 1 | 3 | 2 | 5 |
| 2 | 2 | 4 | 6 |
| 3 | 0 | 0 | 0 |
| all | 11 | 6 | 17 |

Sources: `review/ar-b1-1-owner.csv`, `review/ar-b1-2-owner.csv`, `review/ar-b1-1.findings.md`, `review/ar-b1-2.findings.md`, `review/ar-b1-b2-rules.md`, `review/ar-b1-pilot-numbers.md`, `review/ar-a2-owner-priority.md` (format).
