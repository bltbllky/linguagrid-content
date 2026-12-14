# T-542 batch 3 owner sheet: 10 more A2 stories (a2-21 to a2-30) with Turkish and English (unreviewed drafts, not released)

Date 2026-12-14. Prepared by the compare editor (content-editor role; wrote neither the stories nor the translations).
Nothing was imported, no `reviewed` flag was set, and no story or translation data was changed in this step: every fix
below is a proposal. **About 25 minutes:** A (11 rows, about 10), B (word questions, about 7), C (optional, about 5), D (word
list proposals, about 3), then the native read (E).

| | tr | en |
|---|---|---|
| sentences translated | 144 | 144 |
| accepted by both blind passes (OK) | 136 | 141 |
| flagged for you | 8 | 3 |
| pivot pass: match / close / mismatch | 132 / 12 / 0 | 132 / 12 / 0 |
| Dutch pass: match / close / mismatch | 129 / 15 / 0 | 131 / 13 / 0 |
| findings: wrong / unsure / style | 1 / 7 / 9 | 1 / 2 / 9 |
| DeepL read | not read | not read |
| story-level problems (pronoun, time, names, logic) | 1 (a2-29) | 1 (a2-29) |

The flags fall on **8 sentences** (a2-22-14, a2-24-10, a2-24-14, a2-25-08, a2-26-10, a2-29-03, a2-30-05, a2-30-11); three
of them (a2-24-14, a2-26-10, a2-29-03) propose a change to the **Dutch** sentence, so tr and en follow. **Recommended: take
the "recommended" column of A as it stands, the B recommendations, and C or skip it.** Write your answer in the `decision`
column; "Onay" for everything is enough.

Differences by class (sentences, both languages counted once): meaning 7 (a2-24-10, a2-25-03, a2-25-08, a2-26-10,
a2-29-03, a2-30-05, a2-30-15), register or word choice 12 (a2-21-01, a2-22-02, a2-22-03, a2-23-01, a2-23-14, a2-24-14,
a2-25-02, a2-25-05, a2-26-07, a2-28-01, a2-30-04, a2-30-07), tense 4 (a2-25-14, a2-26-14, a2-26-15, a2-29-13), id or sense
of the stored word 6 (a2-22-14 `jas`; a2-22-01, a2-22-12, a2-22-13 `kast`; a2-23-09 `broodje`; a2-24-09 `liggen`), word
hint of another word 1 (a2-30-11), number 0, level 0, name 0.

## A. Flagged translations (11 rows on 8 sentences)
Reasons: `review/stories-a2b3-tr.findings.csv` and `review/stories-a2b3-en.findings.csv`; the classes:
`review/stories-a2b3-{tr,en}-result.csv`.

| id | lang | Dutch | current | recommended | sev | DeepL (advisory) | decision |
|---|---|---|---|---|---|---|---|
| a2-29-03 | nl | De brief is van zijn oom in Utrecht. | (Dutch) | De brief is van zijn oom in een ander land. | wrong | DeepL not read | |
| a2-29-03 | tr | (same) | Mektup Utrecht'teki amcasından. | Mektup başka bir ülkedeki amcasından. | wrong | DeepL not read | |
| a2-29-03 | en | (same) | The letter is from his uncle in Utrecht. | The letter is from his uncle in another country. | wrong | DeepL not read | |
| a2-26-10 | nl | De buur heeft een andere sleutel. | (Dutch) | De buur heeft ook een sleutel. | unsure | DeepL not read | |
| a2-26-10 | tr | (same) | Komşunun başka bir anahtarı var. | Komşuda da bir anahtar var. | unsure | DeepL not read | |
| a2-26-10 | en | (same) | The neighbour has another key. | The neighbour has a key too. | unsure | DeepL not read | |
| a2-24-14 | nl | Welk seizoen is jouw seizoen? | (Dutch) | Welk seizoen vind jij het mooist? | unsure | DeepL not read | |
| a2-24-14 | tr | (same) | Hangi mevsim senin mevsimin? | Sence en güzel mevsim hangisi? | unsure | DeepL not read | |
| a2-24-14 | en | (same) | Which season is your season? | Which season do you like best? | unsure | DeepL not read | |
| a2-22-14 | tr | Sara zet haar jassen in de kast. | Sara ceketlerini dolaba koyuyor. | Sara montlarını dolaba koyuyor. | unsure | DeepL not read | |
| a2-24-10 | tr | Soms kan Emma op het ijs schaatsen. | Bazen Emma buzda kayabiliyor. | Bazen Emma buzda paten kayabiliyor. | unsure | DeepL not read | |
| a2-25-08 | tr | Noor is nerveus. | Noor heyecanlı. | Noor gergin. | unsure | DeepL not read | |
| a2-30-05 | tr | Een verkoper roept dat zijn appels vers en goedkoop zijn. | Bir satıcı elmalarının taze ve ucuz olduğunu söylüyor. | Bir satıcı elmalarının taze ve ucuz olduğunu bağırarak söylüyor. | unsure | DeepL not read | |
| a2-30-11 | tr | De bakker is vriendelijk. | Fırıncı çok nazik. | Fırıncı güler yüzlü. | unsure | DeepL not read | |

(11 translation rows; the three `nl` lines are the Dutch change those rows depend on.)

- **a2-29-03** is the one clear error, a story-logic slip: the uncle lives in Utrecht, yet he asks "hoe het in Nederland
  is" (s5) and the letter needs two weeks (s13). "een ander land" uses listed words (a2-21-11, a2-27-05) and needs no new
  name; with it, `approved-names.json` drops a2-29 from Utrecht's story list. Re-run `story-check` after the change.
- **a2-26-10:** "een andere sleutel" is *a different* key, which would not open Tom's door in s11; the story means a spare.
  The tr Dutch reader wrote "yedek". "ook een sleutel" keeps to listed words. s15 ("Die geeft hij aan zijn buur": the new key
  goes to the neighbour) was read the same way by all four passes; with s10 as "ook een sleutel" it reads as replacing the
  key the neighbour used. If you prefer, the native reader can judge s10 and s15 first (Part 1 rows 15, 16).
- **a2-24-14** is the writer's open point. All four passes kept the literal form; it is unidiomatic in tr and en, and a
  Dutch speaker would ask for a favourite season. "mooist" is derived from `adj-mooi` by the checker (-st). Alternative:
  keep the Dutch if the native reader marks it OK, and only make tr/en natural ("Sence en güzel mevsim hangisi?" / "Which
  season do you like best?") at the price of a looser match.
- **a2-22-14:** "ceket" is a jacket; the `jas` hint is "mont" and the en text says "coats". Separate Dutch question for the
  native reader (Part 1 row 3): coats go *hung* in a wardrobe ("Sara hangt haar jassen in de kast"; `verb-hangen` is listed).
- **a2-25-08:** "heyecanlı" = excited; `nerveus` is "gergin". **a2-24-10:** bare "kayabiliyor" is sliding or skiing.
  **a2-30-05:** "roept" is calling out, not saying. **a2-30-11:** the text adds "çok" and uses "nazik", the tr hint of
  `aardig`; `vriendelijk` is "güler yüzlü" (same pattern as batch 2 a2-14-05).
- **Not flagged** (a reader chose another word, the stored text is right and as exact): a2-21-02/05 en "a man of sixty" /
  "sixty-year-old"; a2-21-14 tr "Bu güzel" / "Bu çok güzel"; a2-23-02 tr "hazırlıyor" / "yapıyor"; a2-23-11 en "warm" /
  "hot"; a2-26-05 tr "göremiyor" / "görmüyor"; a2-27-05 tr "kız kardeşim" / "ablam" (one reader); a2-29-01 en "gets" /
  "receives"; a2-30-15 tr "yine". Every duration (`uur` in a2-22-08, 22-12, 23-12) and every number and price was read right
  by all four passes; all names were kept.
- **The four rewritten sentences** (a2-23-02 `maakt`, a2-25-05 "soms moeilijk", a2-28-10 `tuin`, a2-29-07 "pen en papier"):
  all four passes match in meaning; a2-25-05 en "pleasant" / "fun" is the gezellig rendering (B 9). No problem left.
- **DeepL:** not read. No `DEEPL_API_KEY` is set in this environment (no key, so `mt-check` did not run), and `three-readers`
  has no stories stage. Your rule of 2026-12-13: a missing reading is a warning, not a blocker. Nothing is released by a
  script; all 11 rows are yours. No text was changed in the data; no obvious typo was found in the 144 Dutch sentences.

## B. The writer's open points and the word-sense questions (stored `word_id` against the sentence)
I checked every point of `data/stories/pilot-findings.md` ("Left for the independent read to judge", batch 3) and the
other stored ids of the 144 sentences against the word hints in `data/translations/`. Hints live outside T-542; any change
goes into a small follow-up PR with the round trip of ADR-012. No stored `word_id` points to another word.

| # | Word | Rows | Hint now | Finding | Recommended | Your answer |
|---|---|---|---|---|---|---|
| 1 | `staat` (a person) | a2-26-01 | `staan` = "to stand", tr "ayakta durmak" | Tom stands at the door: texts "duruyor" / "stands", all four readers agree. Hint fits. | keep | |
| 2 | `fijn` | a2-21-14 | en "lovely", tr "hoş" | Texts "Bu güzel" / "That is nice"; all readers agree. | keep | |
| 3 | `aardig` | a2-21-03, a2-27-11, a2-29-09 | en "kind", tr "nazik" | Texts match the hint; the en Dutch reader wrote "nice" each time. | keep | |
| 4 | `valt er veel regen` | a2-24-07 | `vallen` = "to fall" | en "a lot of rain falls" carries the verb; tr "çok yağmur yağıyor" is the natural form. All readers agree. | keep | |
| 5 | `ligt er sneeuw`, `ligt in een doos` | a2-24-09, a2-22-03 | `liggen` = "to lie (down)", tr "uzanmak" | Texts "kar var" / "there is snow" and "duruyor" / "is in" drop the verb; the Dutch readers added "on the ground" / "yerde". The tr hint "uzanmak" fits only people and animals. | keep texts (C offers "yerde"); follow-up: tr hint "yatmak, durmak (yatay)" or similar | |
| 6 | `haalt` | a2-22-02 | en "to fetch", tr "gidip almak" | tr "getiriyor", en "fetches"; readers "getiriyor" / "picks up". | keep tr; en see C | |
| 7 | `zaal` | a2-25-09 | en "hall (large room)", tr "salon" | The concert is in a café (s6); all passes say "the hall" / "salon". Fine if a native reader accepts "de zaal" for the room with the audience (Part 1 row 13). | keep; if the reader marks X: "Ze kijkt naar de mensen en ze ziet haar moeder." / "İnsanlara bakıyor ve annesini görüyor." / "She looks at the people and sees her mother." | |
| 8 | `ontbijt` (verb) | a2-23-01 | `ontbijten` = "to have breakfast", tr "kahvaltı etmek" | Correct sense; all readers agree. tr "yapıyor" / hint "etmek" is optional (C). | keep | |
| 9 | `gezellig` | a2-23-14, a2-25-05, a2-30-04 | en "cosy", tr "samimi ve keyifli" | en says "pleasant" in all three (consistent); readers wrote "cozy", "fun", "lively". tr "keyifli" fits. | keep | |
| 10 | `kast` | a2-22 s1, s2, s3, s12, s13, s14 | en "cupboard" | A bedroom kast for coats is a wardrobe; both en readers wrote "wardrobe" in all six rows. The text keeps the hint (as `broodje` in batch 2). | keep; optional follow-up hint "cupboard, wardrobe" | |
| 11 | `jas` | a2-22-14, a2-26-02, a2-26-03 | en "coat", tr "mont" | a2-26: key in the pocket, texts "jacket" / "ceket" and all readers agree (natural). a2-22-14 tr is in A. | keep a2-26 | |
| 12 | `op bezoek komt` | a2-27-14 | `bezoek` = "visit" | All passes "ziyarete gelmesini" / "comes to visit". | keep | |
| 13 | `uur` (duration) | a2-22-08, a2-22-12, a2-23-12 | tr "saat (süre)" | All three are durations; hint fits. No clock time in batch 3. | keep (pilot question still open) | |
| 14 | `mensen` | a2-24-05, 25-07, 25-11, 28-03, 29-09 | en "human being", tr "insan" | Texts "people" / "insanlar"; same as the pilot's hint question. | keep | |
| 15 | `roept dat` | a2-30-05 | en "to call (out)", tr "seslenmek" | en fits; tr is in A. | follow A | |

More items found while checking (no decision needed unless you want a change):
- **Native-read questions on the Dutch** (Part 1): "speelt de drum" (a2-25-04; drums are usually plural or "drumt"), "Ze heeft
  een kleine groep met vrienden" (a2-25-02; alternative with listed words: "Ze speelt in een kleine groep met vrienden"),
  "De zon is er vaak" (a2-24-03), "Een kilogram appels" (a2-30-07; a Dutch speaker says "een kilo", see D).
- **`euro`:** tr "euro" in a2-30-07 and batch 2 a2-12-10, "avro" in the pilot and the word hint (C).

## C. Optional style fixes (not flagged; bulk "Onay" or skip)
| id | lang | current | proposal |
|---|---|---|---|
| a2-21-01 | tr | Benim adım Olena ve Rotterdam'da oturuyorum. | Benim adım Olena ve Rotterdam'da yaşıyorum. |
| a2-28-01 | tr | Lisa Amsterdam'da oturuyor, kız kardeşi ise bir köyde oturuyor. | Lisa Amsterdam'da yaşıyor, kız kardeşi ise bir köyde yaşıyor. |
| a2-23-01 | tr | Pazar günleri aile birlikte kahvaltı yapıyor. | Pazar günleri aile birlikte kahvaltı ediyor. |
| a2-24-09 | tr | Kışın hava soğuk ve bazen kar var. | Kışın hava soğuk ve bazen yerde kar var. |
| a2-25-14 | tr | Gelecek hafta başka bir kafede çalıyorlar. | Gelecek hafta başka bir kafede çalacaklar. |
| a2-26-07 | tr | Sonra anlıyor: anahtar işyerinde. | Sonra anlıyor: anahtar ofiste. |
| a2-26-14 | tr | Yarın yeni bir anahtar alıyor. | Yarın yeni bir anahtar alacak. |
| a2-26-15 | tr | Onu komşusuna veriyor. | Onu komşusuna verecek. |
| a2-29-13 | tr | İki hafta sonra amcası mektubu okuyor. | İki hafta sonra amcası mektubu okuyacak. |
| a2-30-07 | tr | Bir kilo elma iki euro. | Bir kilo elma iki avro. |
| a2-22-02 | en | He fetches the cupboard by car. | He picks up the cupboard by car. |
| a2-23-09 | en | Her husband takes a roll with cheese. | Her husband takes a bread roll with cheese. |
| a2-24-09 | en | In winter it is cold and sometimes there is snow. | In winter it is cold and sometimes there is snow on the ground. |
| a2-25-02 | en | She has a small group with friends. | She plays in a small group with friends. |
| a2-25-03 | en | Every Thursday they practise in a room next to the school. | Every Thursday they practise in a room near the school. |
| a2-30-15 | en | Next Saturday Anna wants to go to the market too. | Next Saturday Anna wants to go to the market again. |

## D. Names and words the lists lack
- **Names:** no new name. Olena, Pieter, Sara, Ahmed, Fatima, Emma, Noor, Daan, Tom, Lisa, Yusuf, Anna and the places
  Rotterdam, Amsterdam, Utrecht, Nederland are among the 18 proposed names of the pilot (cap 20). All four passes kept every
  name. If A a2-29-03 is taken, Utrecht loses a2-29.
- **Proposed additions to the word lists** (the writer's list for batch 3; same proposals as the pilot table, nothing is added
  without your word; an addition goes through the word-list pipeline and its own round trip, ADR-012):

| Word | Class | Used instead (writer's note) | Your answer (add / skip) |
|---|---|---|---|
| `eerst` | adverb | - | |
| `daarna` | adverb | - | |
| `iets` | pronoun | - | |
| `niemand` | pronoun | - | |
| `alles` | pronoun | - | |
| `ooit` | adverb | - | |
| `bijna` | adverb | - | |
| `vooral` | adverb | - | |
| `liever` | adverb | - | |
| `beter` | adjective (comparative of `goed`) | - | |
| `kleren` | noun (plural) | - | |
| `tas` | noun | - | |
| `blij` | adjective | - | |
| `kilo` | noun | `kilogram` (a2-30-07) | |
| `postzegel` | noun | - | |
| `pannenkoek` | noun | `broodje` (a2-23) | |
| `ei` | noun | `appel` (a2-23) | |

  Recommended first: `kilo` and `blij` (the most natural everyday words the stories had to avoid).

## E. The next step: the native Dutch reader (go/stop bar)
- **Bar (decided 2026-12-08):** go when **at most 4% of the sentences** are marked unnatural (X) and **no story** is marked
  unnatural as a whole. For 144 sentences that is **at most 5 X** (6 is 4.2%). `?` is not an error.
- **Sheet:** `review/stories-a2b3-native-read-sheet.md`, Dutch only, with `review/sentences-b1-reader-instructions.md` (marks
  OK / X / ?). Part 1 holds 20 sentences (the writer's open points, the Dutch questions behind A and B, and three of the four
  rewritten sentences), part 2 the 10 stories as running text. About 20 minutes. The reader is yours to name; the PM writes
  `review/stories-a2b3-native-read.md` after.
- An X on a flagged sentence changes its translation with it (a2-22-14, a2-24-14, a2-25-09, a2-26-10 above).

## Method
1. **Writer** (content-editor): 10 stories and the token check (`data/stories/pilot-findings.md`, Batch 3).
2. **Four independent Sonnet blind passes**, run by the PM, each in an empty folder with only its own sheet (tr and en,
   from the Dutch, and from the Dutch plus the other language). The Dutch-only passes also saw the sentence before. The
   outputs were committed unchanged (`c081106`) before any comparison.
3. **Compare editor** (this sheet): each reading compared with the stored text, with the story in mind (`match`, `close`,
   `mismatch`). A row is flagged when a pass mismatches, both passes are close and the stored text is the weaker one, a
   continuity problem shows, a word-hint sense is in doubt, or on an editor finding. No pass mismatched; 8 sentences are
   flagged, two of them (a2-26-10, a2-29-03) by an editor finding on the Dutch that no reader raised.
4. **DeepL not read** (no key; advisory only).

Marks in `review/stories-a2b3-ids.txt`: the 144 ids in story order.
