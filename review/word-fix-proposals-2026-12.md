# Word-level fix proposals, 2026-12 (P-130)

Proposals only. No `data/`, `release/` or `reviewed` change in this PR; applying any line is a later card with its own
owner sheet. Read: content `origin/main` `60ad780`; app `origin/main` `163496e` (`src/game/oddPairs.ts`, 22
`ODD_EXCLUDED_WORDS`).

## Top: counts, order, release

- **Flags read:** 214 finding rows in scope (`review/{a1,a2,b1,b2,ar-a1}.findings.csv`, `review/sentences-b1{a,b,c,d}-{tr,en}.findings.csv`)
  plus the notes in `review/{a1,a2,b1,b2,ar-a1,sentences-b1a}.findings.md` and the follow-up lines of
  `review/sentences-b1{b,c,d}-owner-notes.md`. **Stories:** no story findings sheet exists on `origin/main` (only
  `scripts/story-check.ts`), so nothing to carry.
- **Closed: 208 of 214 rows.** 113 applied (data now equals the suggestion), 5 changed another way, 19 word removed from
  the data, 70 kept by an owner decision (`decision` = `OK`, "keep", in `review/owner-b1-tr.csv` / `owner-b1.csv`,
  `owner-b2-tr.csv` / `owner-b2-1.csv` and `ar-a1-owner-import.csv` of 2026-12-02; the data row carries
  `review_source: owner`), 1 closed because its pair is gone (`verb-eten`: `noun-eten` is no longer in the data).
  All 42 sentence FLAG rows of b1a to b1d are applied.
- **Still open: 13 rows** (all listed below, so all are within the owner's 15): 6 csv rows never decided
  (2 style texts, 2 style category moves, 2 part-of-speech rows), 1 md-only note (`overspel`), and 6 word-gloss
  follow-ups of batch b1a. Batches 2 to 4 got a gloss check after their sentence fixes
  (`review/gloss-check-b1-2026-12.md`, fixes in `review/live-fixes/owner-tr-2026-12-11.csv`); **batch 1 (b1a) never
  did**, so its follow-ups are open here.
- **Proposals: 9 data changes** (7 translation only, 2 id-stable category moves), **3 "keep" closes** and **1 "won't fix"
  close** (needs an app change). Owner cost: **11 review rows** for all changes (9 if the 2 optional ones are skipped),
  plus one line to close the 4 no-change rows. About 10 minutes.
- **Recommended order (cheapest high-value first):** P1 vergoeding → P2 bijlage → P3 uitvoerbaar → P4 floreren →
  P5 overspel → P6/P7 optional styles → P8/P9 category moves (after the 1.6.0 odd-one-out sample reads are settled, since
  they change the noun pool those reads sampled) → close P10 to P13.
- **Content release:** the published manifest is `content_version` 7; release 8 is only a dry run
  (`review/release-8-dry-run.md`, 2026-12-14, nothing published). **Every data proposal (P1 to P9) needs a content
  release: release 8 if applied before 8 is cut, otherwise 9.** P10 to P13 need none. Only P13 would need an app change
  (it is proposed as a close instead).

## How "closed" was decided

For each finding row: the word id was looked up in `data/words-own.json`, `data/annotations.json`,
`data/translations/{tr,en,ar}.json` and, for sentence rows, `data/sentences.json` / `data/sentence-translations/` with
the staged `data/sentences/` as fallback (the Dutch sentence was also compared). A row is **closed** if the word is gone,
if the field now equals the suggestion, or if it differs from the finding's `current` (changed since). A row whose field
is unchanged was searched in every later owner sheet (`review/**/*owner*.csv`, `review/live-fixes/`): `OK` there means the
owner kept the text, so the flag is closed. A row unchanged and absent from every owner sheet is **open**.
`adj-uitvoerbaar` is open although `owner-b2-1.csv` row N1 says "Ö": that decision covered the English text only
(now "practicable (can be carried out)"); the Turkish style row was never put to the owner. Word-gloss follow-ups of the
sentence rounds were checked against `review/gloss-check-b1-*.md` and the live-fix sheets.

## Proposals (all 13 rows are TOP: the owner reads them all)

Risk: **tr** = translation only; **cat** = id-stable category move; **app** = needs an app change.
Odd pool: the odd-one-out round uses active nouns with their prompt in the learner's language (`src/data/oddRepository.ts`),
so a noun text change is shown there. None of the 13 ids is in `ODD_EXCLUDED_WORDS`.

### Group 1: translation only, one row each (high value)

| # | TOP | id | level / category | flag (source) | proposed | reason | risk | odd pool | owner rows |
|---|---|---|---|---|---|---|---|---|---|
| P1 | yes | noun-vergoeding | B1 / b1-money-banking | b1a sentence FLAG (tr and en) took the reimbursement sense; word gloss still "tazminat" / "compensation" (kept by owner, owner-b1 A7, before the sentence round) | tr "masraf karşılığı, tazminat"; en "reimbursement, compensation"; uk hint "відшкодування (витрат)"; ar: re-read at the ar B1 round | The owner's 2026-12-11 sentence decision uses "masraf karşılığı" / "reimbursement"; the gloss names damages. No collision (verb-vergoeden "(masrafı) karşılamak" / "to reimburse" is the verb; noun-bekostiging "masrafların karşılanması" is close, not equal) | tr | yes (group noun, text shown) | 2 (tr, en) + 1 uk |
| P2 | yes | noun-bijlage | B1 / b1-work-career | b1a en FLAG: sentence now "enclosure with the letter"; gloss "attachment" | en "attachment (letter, email)" | Covers the letter sense the sentence uses; "enclosure" alone would touch noun-omheining "fence (enclosure)" | tr | yes | 1 (en) |
| P3 | yes | adj-uitvoerbaar | B2 / b2-thinking-arguing | b2.findings.csv style: "icra edilebilir" is legal-enforcement register | tr "hayata geçirilebilir" | A plan that can be carried out; no tr gloss uses it (toepasbaar "uygulanabilir", haalbaar "yapılabilir" stay apart) | tr | no (adjective) | 1 (tr) |
| P4 | yes | verb-floreren | B2 / b2-money-economy | b2.findings.csv style: "serpilmek" is said of children and plants | tr "gelişmek (iş, şehir)" | Floreren is a business or town that thrives; "gelişmek" is no head word elsewhere (groeien "büyümek", opleven "canlanmak") | tr | no (verb) | 1 (tr) |
| P5 | yes | noun-overspel | B2 / b2-relationships-behaviour | b2.findings.md, sensitive words: "The owner may want a look at overspel 'zina'" (religious tone); never on an owner sheet | owner pick: keep "zina" or tr "evlilik dışı ilişki" | "zina" is the exact legal term but reads religious; the neutral phrase has no collision (vreemdgaan "(eşini) aldatmak" stays apart) | tr | yes (group noun, sensitive) | 1 (tr) |

### Group 2: optional style, translation only

| # | TOP | id | level / category | flag (source) | proposed | reason | risk | odd pool | owner rows |
|---|---|---|---|---|---|---|---|---|---|
| P6 | yes | noun-medewerking | B1 / b1-work-career | b1a tr FLAG: sentence now "Katkınız sayesinde"; gloss "iş birliği" | optional tr "iş birliği, katkı" | Names both readings; en/uk "cooperation" stay | tr | yes | 1 (tr) |
| P7 | yes | noun-vacature | B1 / b1-work-career | b1a tr FLAG: sentence now "iş ilanı"; gloss "açık pozisyon" | optional tr "açık pozisyon, iş ilanı" | "vacature in de krant" is the job ad; "iş ilanı" is unused | tr | yes | 1 (tr) |

### Group 3: id-stable category moves (style rows of a2.findings.csv)

| # | TOP | id | level / category | flag (source) | proposed | reason | risk | odd pool | owner rows |
|---|---|---|---|---|---|---|---|---|---|
| P8 | yes | noun-fout | A2 / a2-describing | a2.findings.csv style: a noun in "Tanımlama" | category a2-communication | A mistake in language or communication; a noun among adjectives | cat | yes: leaves an excluded group, becomes a group noun of a2-communication (blocked with a2-free-time, a2-services) | 1 |
| P9 | yes | noun-bezoek | A2 / a2-daily-verbs | a2.findings.csv style: a noun in "Günlük fiiller" | category a2-people | Fits "İnsanlar ve ilişkiler"; its verb bezoeken stays in daily verbs | cat | yes: leaves an excluded group, becomes a group noun of a2-people (blocked with a2-feelings, a2-work-study) | 1 |

### Group 4: close without a data change

| # | TOP | id | level / category | flag (source) | proposed | reason | risk | odd pool | owner rows |
|---|---|---|---|---|---|---|---|---|---|
| P10 | yes | noun-werkvloer | B1 / b1-work-career | b1a tr FLAG: sentence now "Üretim alanında"; gloss "çalışma ortamı", en "shop floor" | keep (close) | b1.findings.md already kept "çalışma ortamı" for the everyday "op de werkvloer"; the sentence wording is freer, not another sense | none | yes (no change) | 0 |
| P11 | yes | verb-afhandelen | B1 / b1-work-career | b1a tr FLAG: sentence now "halletmek"; gloss "sonuçlandırmak" | keep (close) | "halletmek" is the gloss of verb-regelen; keeping "sonuçlandırmak" keeps the two apart (as the batch 2-4 gloss check did) | none | no (verb) | 0 |
| P12 | yes | adj-rechts | A1 / a1-city-travel | a1.findings.csv style: an adverb stored as adj | won't fix (close) | The schema has no adverb; harmless | app | no | 0 |
| P13 | yes | adj-links | A1 / a1-city-travel | same as P12 | won't fix (close) | same | app | no | 0 |

## Owner review cost per batch

| Batch | Rows | Release |
|---|---|---|
| Group 1 (P1 to P5) | 7 (P1 counts 3 with the uk hint; uk is `reader_checked: false`) | 8 or 9 |
| Group 2 (P6, P7), optional | 2 | 8 or 9 |
| Group 3 (P8, P9) | 2 | 8 or 9 |
| Group 4 (P10 to P13) | one line "close all four" | none |

## Not in scope

`a1a2`, `core`, `en/`, `uk/`, `ar-a2-*`, `ar-b1-1` and sentence batches b1e to b1g findings were not read (the P-130 list
names a1, a2, b1, b2, ar-a1, sentences b1a to b1d and stories). Batches 5 to 7 have their own gloss check
(`review/gloss-check-b1-batches-5-7-2026-12.md`).
