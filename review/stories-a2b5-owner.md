# T-542 batch 5 owner sheet: 10 more A2 stories (a2-41 to a2-50) with Turkish and English (unreviewed drafts, not released)

Date 2026-12-23. Prepared by the compare editor (content-editor role; wrote neither the stories nor the translations; the
fit check and the compare are the editor's, the four blind passes are four separate Sonnet runs). Nothing was imported, no
`reviewed` flag was set, and no story, hint or translation data was changed in this step: every fix below is a proposal.
**About 20 minutes:** A (8 sentences, about 8), B (8 hint rows, about 6), C (optional, 1), D (word proposals, about 2),
content question F (about 3), then the native read (E, the reader's time, not yours).

| | tr | en |
|---|---|---|
| sentences translated | 162 | 162 |
| accepted by both blind passes (OK) | 154 | 158 |
| flagged for you (A) | 8 | 4 |
| pivot pass: match / close / mismatch | 155 / 7 / 0 | 160 / 2 / 0 |
| Dutch pass: match / close / mismatch | 155 / 7 / 0 | 160 / 2 / 0 |
| findings: wrong / unsure / style (tr file includes the Dutch rows) | 4 / 8 / 3 | 2 / 2 / 4 |
| fit check (independent): FIT / WEAK / WRONG | 146 / 14 / 2 (both languages) | |
| DeepL read | not run (no key; `three-readers` has no stories stage) | not run |
| native Dutch read | not run (owner's side) | |
| story-level problems (pronoun, time, names, logic) | 3 (a2-47-12, a2-47-14, a2-50-09) | 3 |

**Owner rows** in `review/stories-a2b5-owner.csv`: A1 to A8 on 8 sentences (16 rows), B1 to B8 hint questions, one C row,
D three words, and the content question F. Four of the A sentences (a2-41-15, 47-12, 47-14, 50-09) change the **Dutch** sentence, so tr and en
follow. **Recommended: take the "recommended" column as it stands.** Write your answer in the `decision` column; "Onay" for
everything is enough.

Where the 14 WEAK and 2 WRONG fit rows went (16): 4 in A as Dutch with tr and en (a2-47-12, a2-47-14 WRONG; a2-50-09,
a2-41-15), 2 in A as tr text (a2-44-12, a2-49-15), 2 in B as hint questions (a2-44-04 = B7, a2-43-11 = B8), 8 to the native
reader with a prepared fix in E (a2-41-12, 44-08, 44-10, 47-15, 50-06, 50-16, 49-08, 49-10). The writer's 8 WEAK marks
(hints) are in B or kept with a note; the editor agrees with all 8 (a2-41-02, 45-12, 49-14 kept FIT with a note).

## A. Flagged sentences (16 rows on 8 sentences)
Reasons: `review/stories-a2b5-tr.findings.csv`, `review/stories-a2b5-en.findings.csv`; all four readings per row:
`review/stories-a2b5-blind-compare.csv`.

| id | lang | Dutch | current | recommended | sev | DeepL (advisory) | decision |
|---|---|---|---|---|---|---|---|
| a2-47-12 | nl | Na twaalf weken heeft hij honderd euro. | (Dutch) | Na zeven weken heeft hij honderd euro. | wrong | DeepL not run | |
| a2-47-12 | tr | (same) | On iki hafta sonra yüz avrosu oluyor. | Yedi hafta sonra yüz avrosu oluyor. | wrong | DeepL not run | |
| a2-47-12 | en | (same) | After twelve weeks he has a hundred euros. | After seven weeks he has a hundred euros. | wrong | DeepL not run | |
| a2-47-14 | nl | Nu is de telefoon goedkoop. | (Dutch) | Nu kan hij de telefoon kopen. | wrong | DeepL not run | |
| a2-47-14 | tr | (same) | Şimdi telefon ucuz. | Artık telefonu alabilir. | wrong | DeepL not run | |
| a2-47-14 | en | (same) | Now the phone is cheap. | Now he can buy the phone. | wrong | DeepL not run | |
| a2-50-09 | nl | Ze wil de wekker niet horen. | (Dutch) | Ze hoort de wekker niet. | unsure | DeepL not run | |
| a2-50-09 | tr | (same) | Çalar saati duymak istemiyor. | Çalar saati duymuyor. | unsure | DeepL not run | |
| a2-50-09 | en | (same) | She does not want to hear the alarm clock. | She does not hear the alarm clock. | unsure | DeepL not run | |
| a2-41-15 | nl | Om tien uur is de aankomst. | (Dutch) | Om tien uur is ze er. | unsure | DeepL not run | |
| a2-41-15 | tr | (same) | Saat onda varış var. | Saat onda orada. | unsure | DeepL not run | |
| a2-41-15 | en | (same) | The arrival is at ten o'clock. | At ten o'clock she is there. | unsure | DeepL not run | |
| a2-45-07 | tr | Dan zijn de spelers er. | Sonra oyuncular geliyor. | Sonra oyuncular sahada. | unsure | DeepL not run | |
| a2-44-06 | tr | Dan gaan ze naar een aap in een boom. | Sonra ağaçtaki bir maymuna gidiyorlar. | Sonra ağaçtaki bir maymunun yanına gidiyorlar. | unsure | DeepL not run | |
| a2-44-12 | tr | De jongen wil graag een konijn als huisdier. | Oğlan evde bir tavşan beslemek istiyor. | Erkek çocuk evde bir tavşan beslemeyi çok istiyor. | unsure | DeepL not run | |
| a2-49-15 | tr | Lisa geeft Anna een link naar een leuke film. | Lisa, Anna'ya komik bir filmin bağlantısını veriyor. | Lisa, Anna'ya eğlenceli bir filmin bağlantısını veriyor. | unsure | DeepL not run | |

- **a2-47-12 (wrong):** he has 30 euros and puts 10 a week in the box; the price is 100 (a2-47-03). After twelve weeks he
  would have 150 (or 120 without the 30). Seven weeks gives 100. Both readers matched the literal text, so no pass can
  catch this: it is a story-logic fix.
- **a2-47-14 (wrong):** the price stays 100 euros and a2-47-02 says the phone is expensive; "goedkoop" now has no cause.
  The sense is that he can buy it now. `goedkoop` then drops out of the story (one A2 word less, `kopen` is used anyway).
- **a2-50-09:** the alarm clock is broken (a2-50-13), so she cannot hear it; "wil de wekker niet horen" says it rang.
  After the change a2-50-10 "Ze slaapt nog even." still reads as she stays asleep.
- **a2-41-15:** "Om tien uur is de aankomst" is a noun phrase no one says; both readers wrote it literally. Alternative:
  keep and let the native reader decide (row in E).
- **a2-45-07, a2-44-06, a2-44-12, a2-49-15 (tr):** both tr passes differ from the stored text in the same direction
  (class close in both passes). a2-49-15: "komik" means funny; the Dutch "leuke film" is a nice or fun film (hint of `leuk`
  "eğlenceli, hoş"). Dutch and en are unchanged.
- **Close/close rows kept OK** (stored text is right or as exact): tr a2-41-02 ("kalkıyor" is explicit, B6), tr a2-48-15
  ("kek" cake; `koek` = biscuit, "kurabiye" fits), en a2-44-04 (both "trunk", inferred; Dutch says "neus", B7), en a2-45-13
  ("shouts at"; Dutch "roept naar").
- **Not flagged** (a reader chose another word, the stored text is right): "hands" for "gives", "trip" for "journey",
  "mom" for "mum", "apartment" for "flat", "grade" for "mark", "cookie" for "biscuit", "euro" for "avro", `bagage`
  "çok"; en quote style (readers wrote quotation marks, stored text uses a colon). Every clock time, number, price,
  name was read right by all four passes (also a2-47-12 "twaalf").
- **DeepL:** not run (no key; `mt-check` did not run and `three-readers` has no stories stage). Your rule of 2026-12-13: a
  missing reading is a warning, not a blocker. Nothing is released by a script; all 16 A rows are yours.

## B. Word-hint questions (stored `word_id` against the sentence)
Hints live in `data/translations/`, outside T-542; any change goes into a small follow-up PR with the round trip of ADR-012.
The writer and the editor read every stored id against its English and Turkish hint; B1 to B6 are the writer's, B7 and B8
the editor's; the sentence texts are right in the rows below.

| # | Word | Rows | Hint now | Finding | Recommended | Your answer |
|---|---|---|---|---|---|---|
| B1 | `brengen` | a2-41-03 | tr "getirmek", en "to bring" | "brengt haar naar de luchthaven" is "to take"; text "götürüyor". Same open question as batch 4 (a2-32-06, a2-33-12). | tr "getirmek; götürmek" (check the prompt is free) | |
| B2 | `fan` | a2-45-01 | tr "hayran" | A club fan is "taraftar"; "hayran" is an admirer. Text "taraftar". | tr "hayran; taraftar" | |
| B3 | `vriendin` | a2-49-01, a2-49-14 | tr "kız arkadaş", en "friend (female)" | Two girls who text each other are friends, not girlfriends; text "arkadaş". | tr "arkadaş (kadın); kız arkadaş" (alternative: keep, the en hint is right) | |
| B4 | `gelijk` | a2-45-12 | en "equal", tr "eşit" | "Nu is het gelijk" = the score is level; natural Dutch, the hint is the general sense. | **keep** | |
| B5 | `excuus` | a2-49-08, a2-49-10 | tr "özür", en "apology" | Dutch usually says "excuses" (plural): "mijn excuses", "je excuses". The word list holds the singular. | **keep**, native reader decides (E row 3) | |
| B6 | `gaan` (a flight) | a2-41-02 | en "to go" | "Haar vlucht gaat om acht uur" = leaves at eight; "vertrekken" is not in the lists. | **keep** (alternative: rewrite "Haar vlucht is om acht uur.") | |
| B7 | `neus` | a2-44-04 | tr "burun", en "nose" | Dutch "lange neus" of an elephant; tr text "hortum" (trunk), en text "nose"; both en readers wrote "trunk". Tap hint and tr text disagree. | **keep** the Dutch, en "nose" and the hint; tr text "hortum" is the natural Turkish (alternative: tr "uzun bir burnu var") | |
| B8 | `kapot` (a bone) | a2-43-11 | tr "bozuk", en "broken" | "Het bot is niet kapot": Dutch says "gebroken" for a bone ("gebroken" is not in the lists); tr text "kırık", hint "bozuk" (machine). | **keep**, native reader decides (E row) | |

Kept, no answer needed (say so if you disagree):
- `student` tr "üniversite öğrencisi" fits a2-42-01. `slagen` "(sınavı) geçmek" fits a2-42-16. `bakken` is not used (a first
  draft had "bakt de worst in een pan"; the hint is "bake in the oven", so the sentence was rewritten with `koken`).
- Rewrites made before the check was final because the hint would mislead: `dik` = "fat" for a swollen foot (a2-43, now
  "rood"), `hard` for a loud alarm (a2-50, now "maakt veel geluid"), `lage prijs` (a2-47, now "goedkoop"), `vriendin` as
  "girlfriend" (a2-42, now only the name), `vinden` for "to think" (a2-44, a2-49).
- The usual open pilot questions repeat here: `uur` clock times against tr "saat (süre)" (11 rows: a2-41-02, 41-15, 43-08, 44-14,
  44-15, 45-06, 46-04, 48-08, 48-11, 49-12, 50-02), `liggen` of a lion against tr "uzanmak" (a2-44-10).

## C. Optional style fixes (not flagged; bulk "Onay" or skip)
| id | lang | current | proposal |
|---|---|---|---|
| a2-41-12 | en | The pilot says: welcome on the plane. | The pilot says: welcome aboard the plane. |

## D. Names and words the lists lack
- **Names:** no new name; all 14 names used (Olena, Daan, Yusuf, Utrecht, Noor, Tom, Lisa, Pieter, Rotterdam, Emma, Mehmet,
  Fatima, Ahmed, Anna) are among the 18 proposed names (cap 20). a2-49 has 13 name tokens (Anna and Lisa only).
- **Words the batch wanted and the lists lack** (nothing is added without your word; an addition goes through the word-list
  pipeline and its own round trip, ADR-012): `vertrekken` (a flight "leaves"), `gate`, `paspoort`, `koffer`, `stil`, `zich`,
  `bijna`, `eerst`, `daarna`, `later`, `iedereen`, `alles`, `balie`, `knippen` (hairdresser), `afspraak` (hairdresser's
  appointment), `appt` (the OpenTaal list has `appen`, not `appt`). Recommended first: `vertrekken`, `knippen`, `afspraak`.
  Your answer (add / skip): ____

| Word | Class | Used instead (writer's note) | Your answer (add / skip) |
|---|---|---|---|
| vertrekken | verb | `gaan` (a2-41-02) | |
| knippen | verb | `kort maken` (a2-46-13) | |
| afspraak | noun | `tijd hebben` (a2-46-04) | |

## E. The next step: the native Dutch reader (go/stop bar)
- **Bar (decided 2026-12-08):** go when **at most 4% of the sentences** are marked unnatural (X) and **no story** is marked
  unnatural as a whole. For 162 sentences that is **at most 6 X** (7 is 4.3%). `?` is not an error.
- **Sheet:** not written yet (`review/stories-a2b5-native-read-sheet.md` is the PM's next step; the native read is not run).
- **Rows to show the reader first:** the 8 prepared rows below, then a2-41-02, a2-45-12, a2-43-13 (the `twee weken geen
  voetbal` line) and the A rows if the owner keeps their Dutch.

| row | id | Dutch now | if X |
|---|---|---|---|
| 1 | a2-49-08 | Dan schrijft Lisa: mijn excuus, het was maar een grap. | Dan schrijft Lisa: mijn excuses, het was maar een grap. (tr and en unchanged; B5 hint stays) |
| 2 | a2-49-10 | Ze schrijft: dat was geen goede grap, maar ik accepteer je excuus. | ... maar ik accepteer je excuses. (same) |
| 3 | a2-41-02 | Haar vlucht gaat om acht uur. | Haar vlucht is om acht uur. |
| 4 | a2-41-12 | De piloot zegt: welkom in het vliegtuig. | the reader's version ("welkom aan boord" if the reader says so; `aan boord` is not in the lists, so tokens need a glossed extra or a word proposal) |
| 5 | a2-43-11 | Het bot is niet kapot. | the reader's version ("gebroken" is not in the lists) |
| 6 | a2-44-08 | Een aap kijkt naar de kinderen. | De aap kijkt naar de kinderen. / tr "Maymun çocuklara bakıyor." / en "The monkey looks at the children." |
| 7 | a2-44-10 | De leeuw ligt in de zon en slaapt. | Een leeuw ligt in de zon en slaapt. / tr "Bir aslan güneşte yatıyor ve uyuyor." / en "A lion lies in the sun and sleeps." |
| 8 | a2-47-15 | Mehmet betaalt het bedrag aan de man bij het loket. | Mehmet betaalt het bedrag aan de man in de winkel. / tr "Mehmet tutarı dükkandaki adama ödüyor." / en "Mehmet pays the amount to the man in the shop." (`kassa` is not in the lists) |
| 9 | a2-50-06 | Wekelijks gaat ze op woensdag naar het zwembad. | Wekelijks gaat ze naar het zwembad. (or "Elke woensdag ..."; tr and en follow; the wanted word `wekelijks` stays with the first) |
| 10 | a2-50-16 | Tom zegt: dat is het verleden, koop een nieuwe! | Tom zegt: dat is verleden tijd, koop een nieuwe! (tr and en unchanged in meaning) |

## F. Content question (ADR-026 rule 5), a2-43 "Een blessure"
Not a language problem; the text of the rule does not settle it, so only the following words are for you.
- **Rule 5 as written** (ADR-026): "Neutral everyday topics; no politics, religion, violence, medicine advice, brands or
  sensitive personal facts." `data/stories/README.md` applies it to the stories.
- **What the text does settle:** the topic is neutral and everyday (sport, a hospital visit; `a2-health` is an A2 category and
  `blessure`, `arts`, `ziekenhuis`, `pijn` are list words). No violence (a training injury, no one is hurt by anyone), no
  politics, religion, brand or sensitive fact. The story names no medicine, dose, diagnosis method or treatment; the doctor
  says "het is een kleine blessure", "het bot is niet kapot" and "twee weken geen voetbal".
- **What it does not settle (the two ambiguous words):** "**medicine advice**". It can mean (a) advice about medicines or
  treatment (what to take, how much, what to do for an illness), or (b) any medical advice at all. Under (a) the line is
  allowed (a rest period is no medicine or treatment); under (b) "twee weken geen voetbal" is medical advice in a narrative
  and the story would not fit. A second, smaller point: the rule sits in an ADR written for single example sentences; the
  README carries it over to stories without saying whether a character's line in a story counts as advice given to the learner.
- **Recommended:** reading (a): keep the story as it is. If you read (b): the smallest change is a2-43-13 "De arts zegt:
  kom over twee weken terug." (tr "Doktor diyor ki: İki hafta sonra gel.", en "The doctor says: come back in two weeks.").
  a2-43-14 ("Tom is niet gelukkig, want hij wil spelen") would then lose its cause; the editor would also rewrite it:
  "Tom is niet gelukkig." Your answer (a keep / b change): ____

## Method
1. **Writer** (content-editor): 10 stories and the token check (`data/stories/pilot-findings.md`, Batch 5).
2. **Independent fit check** (`review/stories-a2b5-fit-check.csv`, editor): 146 FIT, 14 WEAK, 2 WRONG. The sheet was
   committed before the writer's marks (`stories-a2b5-writer-fit.csv`) were opened; the editor had read the writer's list of
   8 WEAK ids in the earlier version of this owner sheet, so the check is independent in the stories' text, not in those 8 ids.
3. **Four independent Sonnet blind passes** (tr-nl, en-nl, tr-pivot, en-pivot), each its own `claude -p --model sonnet` run in
   an empty scratch folder with only its input sheet and the batch-4 instruction, no repo, no translations of the language
   under test, no other pass's input or output. Raw outputs committed unchanged before any comparison. One format slip:
   the en-pivot output escaped quotes as `\"` (invalid CSV, 21 rows); the compare script reads it with `\"` as `""`, the
   file is unchanged. The `validate-blind-pass` script was not run (it is for word sheets).
4. **Compare editor** (this sheet): each reading compared with the stored text, with the story in mind
   (`stories-a2b5-blind-compare.csv`, `-tr-result.csv`, `-en-result.csv`). Flagged when both passes are close and the stored
   text is the weaker one, a continuity or logic problem shows, or a finding only the owner can settle. No pass mismatched;
   the blind passes cannot see story logic (a2-47-12, 47-14, 50-09 were matched literally), the fit check did.
5. **DeepL: not run. Native Dutch read: not run** (owner's side).
6. The writer's FIT/WEAK marks: `review/stories-a2b5-writer-fit.csv` (162 rows, 8 WEAK). The 162 ids in story order:
   `review/stories-a2b5-ids.txt`.
