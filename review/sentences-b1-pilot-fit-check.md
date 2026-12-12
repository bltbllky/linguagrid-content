# T-563: fit check (B1 pilot rows, 100 rows)

## Independent fit check (2026-12-12)

By a content-editor run that wrote none of the T-563 texts (Opus, PM item T-563, second editor), on the data as committed
in `5c0c215`, before the blind passes. Same scale as `review/sentences-b1g-fit-check.md` and `data/sentences/README.md`
"Distractor fit check": FIT = the sentence is sensible with the distractor; WEAK = odd but possible, a likely second
reading, a same-kind word a learner could defend, or grammar that gives a distractor away; OK = neither. All 100 rows
(95 cloze rows with 285 distractors, 5 `cloze: false` rows) were read in their frame with the Dutch sentence, the tr and
en text, the word gloss and the level, article, category and B1 use count of every distractor (dumped from
`data/words-own.json`, `data/annotations.json`, `data/translations/` and the sentence file; inflected distractors
resolved to their lemma with `lemmaCandidates`; `ogen` is the irregular plural of `oog`).

| Result | Count |
|---|---|
| Distractors FIT | 0 |
| Distractors WEAK | 1 (`noun-verpakking` kast) |
| Distractors OK | 284 |
| Wrong level, part of speech or article | 0 |
| Text WEAK (Dutch or translation) | 3 rows (`noun-regenbui` Dutch, `noun-spier` tr, `verb-tanken` tr) |
| Dutch sentences changed | 1 (`noun-regenbui`, own commit `505d3f9`) |
| tr texts changed | 3 (`noun-regenbui`, `noun-spier`, `verb-tanken`) |
| en texts changed | 1 (`noun-regenbui`) |
| `cloze: false` added or removed | 0 (the 5 stay `cloze: false` with `distractors: []`) |
| Words dropped | 0 |

Rows: 96 clean as written, 4 rows changed (below). Every other sentence is natural B1 Dutch with the word in the B1
sense of its gloss, and its tr and en texts are faithful and natural.

### WEAK rows and fixes
1. `noun-verpakking` "De verpakking van de kaas is open." Distractor `kast` is WEAK: "de kast is open" is a set phrase
   and "de kast van de kaas" (the cheese cupboard, a shop's cheese cabinet) is a reading a learner could defend.
   Replaced by `reclame` (A2, de, a2-shopping, same shopping field; "de reclame van de kaas is open" is nonsense);
   B1 uses after: reclame 1, kast 2. `pan` and `zomer` stay OK (a pan is not "open" of a cheese).
2. `noun-regenbui` "Op weg kreeg ik een korte regenbui." Dutch says bare "op weg" only with a goal ("op weg naar ...";
   the free adverb is "onderweg", which no list holds). Rewritten to "Op weg naar huis kreeg ik een korte regenbui."
   (all tokens A1; sentence-check 1,147 of 1,147). Form and distractors unchanged (`spiegel`, `deur`, `hond` stay
   nonsense). tr "Yolda kısa bir sağanağa yakalandım." to "Eve giderken kısa bir sağanağa yakalandım."; en "On the way I
   was caught in a short rain shower." to "On the way home I was caught in a short rain shower."
3. `noun-spier` tr "Yüzdükten sonra her kasım ağrıyor." is not natural Turkish for "elke spier doet pijn" (the idiom is
   "bütün kaslarım ağrıyor"), and lower-case "her kasım" also reads as "every November". Now "Yüzdükten sonra bütün
   kaslarım ağrıyor." en "After swimming every muscle hurts." unchanged.
4. `verb-tanken` tr "Bugün daha benzin almam gerekiyor.": "daha" before a bare object reads as "more petrol", not as
   "nog" (still). Now "Bugün benzin almam gerekiyor.", as `verb-inpakken` renders "vandaag nog" ("Bugün bavulumu toplamam
   gerekiyor."). en "I still have to get petrol today." unchanged.

### Distractor cap
Script over all 1,147 B1 rows after the fix (batches 1 to 7 and the pilot): no lemma is used more than 7 times (max 7;
75 lemmas at 7, none of them added here). The three distractors of every rewritten frame keep their lemma counts.

### Read with care, left OK
1. The three rewritten pilot rows of the writer: `noun-kers` "In de zomer eet ik graag kersen." (`stoelen`, `flessen`,
   `deuren` are nonsense; plural form and distractors agree), `noun-deksel` "Doe het deksel op de pan." (`water` takes
   "in de pan", not "op"; `brood` and `weer` nonsense; tr "Tencerenin kapağını kapat." is the Turkish idiom for putting
   the lid on), `verb-tanken` "Ik moet vandaag nog benzine tanken." (natural; `benzine roepen / wassen / bakken` nonsense;
   tr fixed above).
2. Second readings checked and rejected: `afrekenen` bakken ("in de winkel bakken" is not a plain reading of a shop),
   `scheuren` wassen (washing a sheet of paper needs a contrived story), `droogte` lamp, `geur` tijd ("de tijd van verse
   koffie ... lekker"), `misverstand` werk ("een werk tussen vrienden"), `pannenkoek` pan ("een pan bakken" is not said),
   `opschieten` koken (the "of wij missen de trein" clause rules it out), `bewolkt` vrolijk ("het is vrolijk en koud" is
   not said of weather), `eenmalig` gelukkig.
3. Grammar: every separable target (`inpakken`, `aanzetten`, `doorsturen`, `inloggen`, `instappen`, `oversteken`,
   `afslaan`, `inplannen`, `opschieten`, `opzeggen`, `afrekenen`) stands after a modal or `te`, so its joined form is
   right and the simple-verb distractors are not given away by form; het-noun targets have het-noun distractors;
   `rauw` ("geen rauw vlees") and its distractors are all uninflected.
4. Kept as written (correct, plain): `aantekening` "schrijf ... een aantekening" (a plural "aantekeningen maken" rewrite
   would make `lampen` sensible), `toespraak` "voor haar vriend", `kopie` "van de sleutel", `zonnepaneel` (one panel is
   possible), `eenmalig` "Deze prijs is eenmalig.", `verwarrend` "Deze weg".
5. Translations left for the blind passes to judge: tr `emmer` "ılık su" (the writer's "warm, not hot"; a reader may
   write "sıcak su"), tr `vegen` "Daha mutfağı süpürmem gerekiyor." (initial "daha" with a definite object reads as
   "still", colloquial but correct), tr `onhandig` "beceriksiz" (the gloss; "sakar" is the other half of the word),
   tr `zwager` "eniştem" (count "kayınbiraderim" as a match, per the writer's notes), en `discussiëren` "have a discussion
   about", en `samenwonen` "live together with", en `doorsturen` "Will you forward ...".
6. Sensitive and touchy (owner rule 10 of 2026-12-04 and the rulings of 2026-12-11 and 2026-12-12): no pilot word needs
   a skip; the three touchy words (`inbreker`, `buitenlander`, `activist`) have neutral sentences and texts, none names a
   victim or a group. `zwanger` as a distractor (`tweedehands`, `eenmalig`) is a plain body-health word, as in batches 1
   to 7.
7. The 5 `cloze: false` rows (`langskomen`, `samenwonen`, `onhandig`, `ontevreden`, `alleenstaand`): Dutch natural, tr
   and en faithful; they stay `cloze: false`.

### Blind sheets re-exported
A Dutch sentence and three texts carried by the sheets changed, so the four sheets were exported again with the README
command (`npm run export-review -- --stage sentences --batch b1-pilot --ids review/sentences-b1-pilot-ids.txt --only
blind b1`), same 100 ids: `noun-regenbui` changed in all four sheets, and `review/sentences-b1-pilot-en-blind-pivot.csv`
also in `noun-spier` and `verb-tanken` (the tr pivot column). No whole-level `review/sentences-b1-*-blind-*.csv` sheet
was written. The blind passes must run on these final sheets.

No row of batches 1 to 7 changed; no `reviewed` or `review_source` was touched.
