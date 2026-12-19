# ar B2: owner priority guide, group G5 (9 owner rows, batches 11, 12 and 13)

A reading guide for `review/ar-b2-4-owner.csv` (batch 11, 3 rows), `review/ar-b2-5-owner.csv` (batch 12, 3 rows) and `review/ar-b2-6-owner.csv` (batch 13, 3 rows). It changes no text, fills no `decision` column and sets no `reviewed` flag. Nothing is imported. It follows the form of `review/ar-b1-b2-owner-priority-g4.md`.
The sheet names `ar-b2-4`, `ar-b2-5` and `ar-b2-6` are the stems of run plan batches 11, 12 and 13 (the B2 batches counted within the level). "2E" = second editor (fit check); "blind NL" = blind Dutch-to-Arabic writer; "pivot" = blind Arabic-to-English reader. DeepL was not read in any of the three batches (`DEEPL_API_KEY` unset), so every finding row comes to you. You read English only (ADR-032); the Arabic in the tables is for the record, the English next to it is what you judge. The six global rules (R1 to R6) were answered with G1 and are not asked again; no G5 row needs a new rule.

## The one applied fix
One of the nine rows is a fix already applied to `ar.json` text: knus (batch 13). For it you are asked only to accept the fix or to restore the previous text ("small and warm", Arabic صَغِيرٌ وَدَافِئ). No Arabic reader has checked it: the second editor and the blind Dutch writer are agents, and no human who reads Arabic has seen it (UNVERIFIED until a native spot-check read). The other eight rows change nothing in `ar.json`; poppodium is a suggestion that is not applied.

## What to answer (about 3 minutes, then the native reads)
Reply in one message, for example: "Tier 1: yes. Tier 2: all accept." I fill the CSV `decision` columns and the import files from that.

Decision tokens, as the sheets' `recommended` column spells them (no script checks the `decision` text; your own wording also works):
- `keep` = keep the current text (no change); `keep de` = keep the stored article "de" (and the text stays); `accept the fix` = the fix already applied stays; `change` = take the suggested text.
- Word rows: `yes` = take the proposal as the row's "proposal" says; `no` = the opposite (for a fix: restore the previous text; for a keep: take the other text named); or name another text.

| Tier | Rows | What it holds | Honest time |
|---|---|---|---|
| 1 must read | 1 | poppodium: the only row marked `TIER 1 (read)`; a suggested text change that is not applied | about 1 min |
| 2 accept unless you object | 8 | one applied fix (knus), four keep rows (bezwijken, toxisch, afmelden, knooppunt) and three article rows (keep de: cholesterol, reuma, wederhoor), backed by the English and Turkish glosses | 2 min if you only say "all accept" |
| 3 style, skip for now | 0 | none: no owner row in G5 is style-only | 0 |

Honest total: about 3 minutes (the plain count is 9 x 0.74 = 6.7 minutes; the guide saves about half because eight rows are Tier 2 and can be answered in one line). The pace is the A2 pace, not measured on B2: UNVERIFIED. The spot-check native reads are separate: `review/ar-b2-4-spot-check.csv`, `review/ar-b2-5-spot-check.csv` and `review/ar-b2-6-spot-check.csv`, each 50 rows (20 words plus 30 extension words, as G1). Reading time is UNVERIFIED for B2 (A2 figure: 10-15 minutes per sample for someone who reads Arabic; none is named). One error in a 20 adds the 30; two errors fail that batch (ADR-019).

## Ranking logic
1. Tier 1 holds a row marked `TIER 1 (read)` in its sheet `question` column. Only poppodium has that mark. Tier 2 rows are marked `TIER 2 (accept unless you object)`; I kept the label.
2. Order inside Tier 2: the applied fix first (it already changed the text), then keep rows, then the article rows; inside each, sheet order (batch 11, 12, 13).
3. In Tier 2 "yes" means the proposal stands: the applied fix stays, the keep stays.

## Tier 1: must read (1 row)
Read this one before answering. "Yes" means the suggested change is taken.

| # | sheet | id | Dutch | current Arabic | proposal | evidence | yes means |
|---|---|---|---|---|---|---|---|
| 1.1 | batch 13 | noun-poppodium | poppodium (en "music venue") | قَاعَةُ مُوسِيقَى ("music hall") | change: "music hall" -> "pop concert hall", Arabic قَاعَةُ حَفَلَاتِ الْبُوب (suggested, not applied) | Turkish names pop (konser salonu (pop)); the 2E (WEAK; suggests قَاعَةُ حَفَلَاتِ الْبُوب) and the blind NL (مَسْرَحُ حَفَلَاتِ الْبُوب) both add pop, with different head words, so the two texts differ; the pivot read "music venue", which is the English; the 2E's text is free under every key (popmuziek is مُوسِيقَى الْبُوب, zaal is the bare قَاعَة) | the text changes to "pop concert hall"; no: keep "music hall" |

## Tier 2: accept unless you object (8 rows)
Say "Tier 2: all accept" or list the numbers you object to. "Yes" always means the proposal stands.

| # | sheet | id | Dutch | current Arabic | proposal | evidence | yes means |
|---|---|---|---|---|---|---|---|
| 2.1 | batch 13 | adj-knus | knus (en "snug") | دَافِئٌ وَمُرِيح ("warm and comfortable", snug, cosy) | accept the fix (was "small and warm", Arabic صَغِيرٌ وَدَافِئ) | knus does not say small; the 2E (WEAK: "small" is not in knus) and the blind NL (دَافِئٌ مُرِيح, the same two words without the conjunction) both wrote it; the pivot read the old text as "small and cosy"; Turkish is şirin ve sıcak; the findings sheet notes that neither English nor Turkish names "small" | fix stays; no: restore "small and warm" |
| 2.2 | batch 11 | verb-bezwijken | bezwijken (en "to succumb") | مَاتَ مُتَأَثِّرًا بِالْمَرَض ("died of the illness") | keep | the 2E (WEAK; suggests اِسْتَسْلَمَ؛ مَاتَ مُتَأَثِّرًا) and the blind NL (اسْتَسْلَمَ) both wrote "to give in, surrender" (Turkish yenik düşmek); not applied, because zwichten (to give in, a later B2 batch) needs that sense and the two prompts would then be confusable; ours is the dying sense (Ukrainian "to die (of illness)", health category); the pivot read "to die from an illness" | keep; no: the text changes to "to give in, surrender" |
| 2.3 | batch 12 | adj-toxisch | toxisch (en "toxic") | مُسَمِّم ("poisoning (causing poison)") | keep | the 2E (WEAK: سَامّ) and the blind NL both wrote the plain word for toxic, but poisonous (giftig, B1) holds that exact text, and the other plain form is a near-twin of to name (noemen), so neither can be used; the pivot read "poisoning / toxic" | keep; no: the text changes to the plain word for toxic (the same text as giftig, which the uniqueness rule blocks) |
| 2.4 | batch 12 | verb-afmelden | afmelden (en "to unsubscribe (sign off)") | سَجَّلَ الْخُرُوج ("to log out") | keep | sense difference recorded in the sheet: the pivot read "to log out", while the owner-reviewed English says to unsubscribe (sign off) and Turkish says leave a membership; ours is the mirror of to log in (inloggen); the blind NL wrote our text too; an unsubscribe text would be confusable with opzeggen (cancel a subscription, which holds that wording) and uitschrijven (deregister); the 2E marked it FIT | keep; no: the text changes to an unsubscribe text (confusable with opzeggen and uitschrijven) |
| 2.5 | batch 13 | noun-knooppunt | knooppunt (en "interchange (junction)") | عُقْدَةُ مُوَاصَلَات ("transport hub") | keep | a transport hub is also a Dutch sense (ov-knooppunt), while English says interchange (junction); the pivot read "transport hub" (close); the blind NL wrote مُلْتَقًى, so no shared text; a road-junction text would sit next to junction (kruispunt) and crossroads (kruising); the 2E marked it FIT | keep; no: the text changes to a road-junction text |
| 2.6 | batch 11 | noun-cholesterol | cholesterol (en "cholesterol") | كُولِسْتِرُول | keep de (no text change; article de) | we store de, the blind reader guessed het; the Woordenlijst accepts both (de/het cholesterol); the pivot read "cholesterol"; the 2E marked it FIT | keep de; no: change the article to "het" |
| 2.7 | batch 11 | noun-reuma | reuma (en "rheumatism") | رُومَاتِيزْم | keep de (no text change; article de) | we store de (your earlier review), the blind reader guessed het; the Woordenlijst accepts both (de/het reuma); the pivot read "rheumatism"; the 2E marked it FIT | keep de; no: change the article to "het" |
| 2.8 | batch 12 | noun-wederhoor | wederhoor (en "right of reply") | حَقُّ الرَّدّ | keep de (no change; article de) | we store de (your earlier review), the blind reader guessed het; the Woordenlijst lists only de; the pivot read "right of reply"; the 2E marked it FIT | keep de; no: change the article to "het" |

## Tier 3: style, skip for now
None. The other WEAK rows of batches 11 to 13 (2E marks: 10 in batch 11, 14 in batch 12, 9 in batch 13) are not owner rows; they stay optional suggestions in the findings sheets.

## Counts
| Tier | batch 11 | batch 12 | batch 13 | total |
|---|---|---|---|---|
| 1 | 0 | 0 | 1 | 1 |
| 2 | 3 | 3 | 2 | 8 |
| 3 | 0 | 0 | 0 | 0 |
| all | 3 | 3 | 3 | 9 |

Sources: `review/ar-b2-4-owner.csv`, `review/ar-b2-5-owner.csv`, `review/ar-b2-6-owner.csv`, `review/ar-b2-4.findings.md`, `review/ar-b2-5.findings.md`, `review/ar-b2-6.findings.md`, `review/ar-b2-4.findings.csv`, `review/ar-b2-5.findings.csv`, `review/ar-b2-6.findings.csv`, `review/ar-b1-b2-rules.md`, `review/ar-b1-b2-owner-priority-g4.md` (format).
