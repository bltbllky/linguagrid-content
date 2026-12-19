# ar B1: owner priority guide, group G3 (8 owner rows, batches 6 and 7)

A reading guide for `review/ar-b1-6-owner.csv` (batch 6, 5 rows) and `review/ar-b1-7-owner.csv` (batch 7, 3 rows). It changes no text, fills no `decision` column and sets no `reviewed` flag. Nothing is imported. It follows the form of `review/ar-b1-b2-owner-priority-g2.md`.
"2E" = second editor (fit check); "blind NL" = blind Dutch-to-Arabic writer; "pivot" = blind Arabic-to-English reader. DeepL was not read in either batch (`DEEPL_API_KEY` unset), so every finding row comes to you. You read English only (ADR-032); the Arabic in the tables is for the record, the English next to it is what you judge. The six global rules (R1 to R6) were answered with G1 and are not asked again; no G3 row needs a new rule.

## What to answer (about 3 minutes, then the native reads)
Reply in one message, for example: "Tier 2: all accept. Tier 1: 1.1 keep, 1.2 keep." I fill the CSV `decision` columns and the import files from that.

Decision tokens, as the sheets' `recommended` column spells them (no script checks the `decision` text; your own wording also works):
- `keep` = keep the current text (no change); `accept the fix` = the fix already applied stays.
- Word rows: `yes` = take the proposal (keep or accept the fix, as the row's "proposal" says); `no` = the opposite; or name another text. Rows 1.1 and 1.2 are worded "keep or change", so answer "keep" or "change".

| Tier | Rows | What it holds | Honest time |
|---|---|---|---|
| 1 must read | 2 | a wrong answer changes the meaning; row 1.1 (nuchter) also moves a text between two words (realistisch, batch 7) | about 1.7 min (50 s a row, A2 pace) |
| 2 accept unless you object | 6 | one applied fix and five keep rows backed by the English and Turkish glosses | 1 to 2 min if you only say "all accept" |
| 3 style, skip for now | 0 | none: no owner row in G3 is style-only | 0 |

Honest total: about 3 minutes (the plain count is 8 x 0.74 = 5.9 minutes; the guide saves about half because Tier 2 can be answered in one line). The pace is the A2 pace, not measured on B1: UNVERIFIED. The spot-check native reads are separate: `review/ar-b1-6-spot-check.csv` and `review/ar-b1-7-spot-check.csv`, each 50 rows (20 words plus 30 extension words, as G1). Reading time is UNVERIFIED for B1 (A2 figure: 10-15 minutes per sample for someone who reads Arabic; none is named). One error in a 20 adds the 30; two errors fail that batch (ADR-019).

## Ranking logic
1. Tier 1 holds a row marked `TIER 1 (read)` in its sheet `question` column. Both are "SUGGESTED, NOT APPLIED": the readers suggest a text that changes the meaning or reads as another sense. Tier 2 rows are marked `TIER 2 (accept unless you object)`; I kept both labels.
2. Order inside Tier 1: nuchter first, because it is linked to a second word (realistisch), then uitvallen. Order inside Tier 2: sheet order (batch 6, then batch 7).
3. In Tier 2 "yes" means the proposal stands: the applied fix stays, the keep stays.

## Tier 1: must read (2 rows, about 1.7 minutes)
Answer per number: "keep" keeps the current text, "change" takes the suggested text, or name the alternative.

| # | sheet | id | Dutch | current Arabic | proposal | evidence | yes means |
|---|---|---|---|---|---|---|---|
| 1.1 | batch 6 | adj-nuchter | nuchter (en "down-to-earth") | رَزِين (reads "level-headed, sober-minded"; Turkish aklı başında) | keep ("level-headed"); the alternative is to change to وَاقِعِيّ ("realistic") | 2E WEAK (reads "composed, sedate"; suggests وَاقِعِيّ); blind NL wrote وَاقِعِيّ; pivot "sober-minded"; writer WEAK too; "realistic" is closer to English down-to-earth, but Turkish ayık is "sober, not drunk", so rule 18 cannot settle it | keep: text stays "level-headed". no (change): text becomes "realistic". **Linked word:** if you move nuchter to وَاقِعِيّ, then realistisch (B1, batch 7) needs another text, because وَاقِعِيّ is today its plain text. The batch 7 writer checked a fallback, مُطَابِقٌ لِلْوَاقِع, and found it free and exact today (`review/ar-b1-7.findings.md`); it is not yet read by a second reader: UNVERIFIED as a final text. If you keep رَزِين, realistisch keeps وَاقِعِيّ and nothing else changes |
| 1.2 | batch 7 | verb-uitvallen | uitvallen (en "to be cancelled (lesson, train)") | أُلْغِيَ فَجْأَةً (reads "to be (suddenly) cancelled") | keep ("cancelled"); the alternative is to change to تَعَطَّلَ ("to break down") | writer + 2E both WEAK: ours leaves out the other common sense, "to stop working, break down" (power, a device; Turkish kesilmek); blind NL wrote تَعَطَّلَ; the 2E also offers تَوَقَّفَ عَنِ الْعَمَل or اِنْقَطَعَ, so the readers name three texts; pivot "to be suddenly cancelled"; the plain أُلْغِيَ is a strict-key twin of verb-annuleren | keep: text stays "cancelled" (matches English and the lesson/train sense). no (change): text becomes "to break down" and the English gloss "to be cancelled (lesson, train)" no longer matches |

## Tier 2: accept unless you object (6 rows)
Say "Tier 2: all accept" or list the numbers you object to. "Yes" always means the proposal stands.

| # | sheet | id | Dutch | current Arabic | proposal | evidence | yes means |
|---|---|---|---|---|---|---|---|
| 2.1 | batch 6 | verb-afraden | afraden (en "to advise against") | نَصَحَ بِعَدَم ("to advise against") | accept the fix (was "to dissuade", a rare verb) | the mirror of aanraden "to recommend"; 2E (WEAK, rare verb) and blind NL both wrote نَصَحَ بِعَدَم; the pivot read the old text "to dissuade" | fix stays |
| 2.2 | batch 6 | noun-schema | schema (en "schedule") | جَدْوَلٌ زَمَنِيّ ("time schedule") | keep ("time schedule") | sits next to rooster ("schedule of appointments"), as English schedule / timetable; 2E WEAK and blind NL suggest مُخَطَّط, which reads "plan, diagram" and is too close to rooster; pivot "time schedule" | keep; no: take "plan, diagram" |
| 2.3 | batch 6 | adj-doordeweeks | doordeweeks (en "on weekdays") | فِي أَيَّامِ الْعَمَل ("on workdays") | keep | 2E FIT; pivot "on workdays"; the blind writer wrote أُسْبُوعِيّ ("weekly"), another word (wekelijks) | keep; no: the text changes to "weekly" |
| 2.4 | batch 6 | noun-entree | entree (en "admission") | رَسْمُ الدُّخُول ("entrance fee") | keep | English admission, Turkish giriş ücreti; 2E FIT; pivot "entrance fee"; the blind writer took the other sense, مَدْخَل ("entrance") | keep; no: the text changes to "entrance" |
| 2.5 | batch 7 | adj-glad | glad (en "slippery") | زَلِق ("slippery") | keep | English slippery, Turkish kaygan; 2E FIT; pivot "slippery"; the blind writer took the other sense, أَمْلَسُ ("smooth") | keep; no: the text changes to "smooth" |
| 2.6 | batch 7 | verb-omkeren | omkeren (en "to turn over") | قَلَبَ رَأْسًا عَلَى عَقِب ("to turn upside down") | keep | Turkish ters çevirmek; both editors find the idiom long (2E WEAK: suggests قَلَبَ or عَكَسَ), but the short verbs are taken by older words ("heart", omdraaien "to turn around") or mean "to reverse"; blind NL wrote اسْتَدَارَ ("to turn around"), the other sense; pivot "to turn upside down" | keep; no: take a shorter verb |

## Tier 3: style, skip for now
None. The other WEAK rows of batches 6 and 7 (2E marks: 11 in batch 6, 16 in batch 7; many already answered by the settled rules) are not owner rows; they stay optional suggestions in the findings sheets.

## Counts
| Tier | batch 6 | batch 7 | total |
|---|---|---|---|
| 1 | 1 | 1 | 2 |
| 2 | 4 | 2 | 6 |
| 3 | 0 | 0 | 0 |
| all | 5 | 3 | 8 |

Sources: `review/ar-b1-6-owner.csv`, `review/ar-b1-7-owner.csv`, `review/ar-b1-6.findings.md`, `review/ar-b1-7.findings.md`, `review/ar-b1-6.findings.csv`, `review/ar-b1-7.findings.csv`, `review/ar-b1-b2-rules.md`, `review/ar-b1-b2-owner-priority-g2.md` (format), `review/ar-b1-b2-owner-priority-g1.md`.
