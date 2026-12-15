# T-542 batch 4 owner sheet: 10 more A2 stories (a2-31 to a2-40) with Turkish and English (unreviewed drafts, not released)

Date 2026-12-15. Prepared by the compare editor (content-editor role; wrote neither the stories nor the translations nor
the fit check). Nothing was imported, no `reviewed` flag was set, and no story, hint or translation data was changed in
this step: every fix below is a proposal. **About 15 minutes:** A (4 rows, about 4), B (6 hint rows, about 6), C (optional,
about 3), D (word list proposals, about 2), then the native read (E, the reader's 20 minutes, not yours).

| | tr | en |
|---|---|---|
| sentences translated | 157 | 157 |
| accepted by both blind passes (OK) | 153 | 155 |
| flagged for you (A) | 4 | 2 |
| pivot pass: match / close / mismatch | 145 / 12 / 0 | 151 / 6 / 0 |
| Dutch pass: match / close / mismatch | 146 / 11 / 0 | 151 / 6 / 0 |
| findings: wrong / unsure / style | 0 / 9 / 3 | 0 / 3 / 6 |
| fit check (PR #189): FIT / WEAK / WRONG | 134 / 23 / 0 (both languages) | |
| DeepL read | not read | not read |
| story-level problems (pronoun, time, names, logic) | 0 | 0 |

**Owner rows: 10** in `review/stories-a2b4-owner.csv` (A1 to A4 on 4 sentences, B1 to B6 hint questions; B6 is for the
Ukrainian reader). Two of the A rows (a2-31-09, a2-31-12) change the **Dutch** sentence, so tr and en follow. **Recommended:
take the "recommended" column as it stands, and C or skip it.** Write your answer in the `decision` column; "Onay" for
everything is enough.

Where the 23 fit-check WEAK rows went: 2 in A as text (a2-31-01, a2-33-07), 2 in A as Dutch (a2-31-09, a2-31-12), 10 in
B as hint questions (a2-31-13, 32-14, 33-04, 35-08, 36-02, 36-03, 36-12, 39-14, 39-15, 40-09), 4 to the native reader
with a prepared fix (a2-32-09, 32-10, 39-11, 40-06), 4 writer WEAKs kept with a note (`halen` a2-31-11, `zetten` a2-32-07,
`staan` a2-33-10, `gesprek` a2-35-07), 1 optional (tr a2-36-01, read as intended by both readers).

## A. Flagged sentences (6 rows on 4 sentences)
Reasons: `review/stories-a2b4-owner.csv`, `review/stories-a2b4-tr.findings.csv`, `review/stories-a2b4-en.findings.csv`;
all four readings per row: `review/stories-a2b4-blind-compare.csv`.

| id | lang | Dutch | current | recommended | sev | DeepL (advisory) | decision |
|---|---|---|---|---|---|---|---|
| a2-31-01 | tr | Het is zaterdag en Fatima wast de kleding van de familie. | Cumartesi ve Fatima ailenin giysilerini yıkıyor. | Günlerden cumartesi ve Fatima ailenin giysilerini yıkıyor. | unsure | DeepL not read | |
| a2-33-07 | tr | Ze zegt: bij de toren gaat u naar links. | Şöyle diyor: kulede sola gidin. | Şöyle diyor: kulenin yanında sola gidin. | unsure | DeepL not read | |
| a2-31-09 | nl | Ze hangt de natte kleding aan de waslijn in de tuin. | (Dutch) | De natte kleding hangt aan de waslijn in de tuin. | unsure | DeepL not read | |
| a2-31-09 | tr | (same) | Islak giysileri bahçedeki çamaşır ipine asıyor. | Islak giysiler bahçedeki çamaşır ipinde asılı. | unsure | DeepL not read | |
| a2-31-09 | en | (same) | She hangs the wet clothes on the washing line in the garden. | The wet clothes hang on the washing line in the garden. | unsure | DeepL not read | |
| a2-31-12 | nl | Ze hangt de kleding in de badkamer om te drogen. | (Dutch) | Nu hangt de kleding in de badkamer om te drogen. | unsure | DeepL not read | |
| a2-31-12 | tr | (same) | Giysileri kurumaları için banyoya asıyor. | Şimdi giysiler kurumaları için banyoda asılı. | unsure | DeepL not read | |
| a2-31-12 | en | (same) | She hangs the clothes in the bathroom to dry. | Now the clothes hang in the bathroom to dry. | unsure | DeepL not read | |

(6 translation rows; the two `nl` lines are the Dutch change those rows depend on.)

- **a2-31-01:** "Cumartesi ve Fatima ... yıkıyor" can be read as "Saturday and Fatima wash". Both tr readers wrote
  "Günlerden cumartesi ve ...". a2-34-01 ("Ocak ayı ve ...") and a2-36-01 ("Sonbahar ve ...") were written word for word
  the same by both readers, so they stay (a2-36-01 is in C).
- **a2-33-07:** "kulede" is in or on the tower; "bij de toren" is at it. The Dutch "naar links" (for "linksaf", not in the
  lists) goes to the native reader (part 1 row 10).
- **a2-31-09 and a2-31-12, transitive `hangen`:** the Dutch is natural, but the hint of `verb-hangen` is tr "asılı durmak",
  uk "висіти" (to be hanging). The pilot rewrote the same pattern (a2-01 s8, a2-09 s6). The hint cannot simply take the
  transitive sense: tr "asmak" and uk "вішати" are the prompts of `verb-ophangen` (B1). With the rewrite Fatima's action
  is implied, not told; "Nu" keeps the time step after s11. Re-run `story-check` after the change. The other two
  `hangen` rows (a2-37-03, a2-37-14) are intransitive and fine. Alternative: keep the Dutch and accept the hint, if the
  native reader marks rows 1 and 3 OK (they will; the question is the hint, not the Dutch).
- **Not flagged** (a reader chose another word, the stored text is right and as exact): tr a2-31-11 "alıyor" / "topluyor";
  a2-32-06 "götürüyor" / "bırakıyor"; a2-33-02 "geçiyor" / "yürüyor"; a2-34-12 "bakıyor" / "inceliyor"; a2-34-13 "bozuk" /
  "kopmuş"; a2-35-03 "bir iş" / "iş ilanı"; a2-36-13 "dal için"; a2-38-09 "büyükannesi" / "babaannesi"; a2-40-03 "kayıp" /
  "kaybetmiş"; en a2-37-05 and 37-07 "mill" / "windmill" (the hint; B info). en "jumper", "lorry", "driving licence" are
  the British convention, the readers wrote US forms. Every clock time and duration (`uur` 10 rows), number, price
  ("veertig euro", tr "kırk avro" as the hint) and name was read right by all four passes.
- **DeepL:** not read. No `DEEPL_API_KEY` in this environment (`mt-check` did not run), and `three-readers` has no stories
  stage. Your rule of 2026-12-13: a missing reading is a warning, not a blocker. Nothing is released by a script; all 10
  rows are yours. No obvious typo was found in the 157 Dutch sentences.

## B. Word-hint questions (stored `word_id` against the sentence)
Hints live in `data/translations/`, outside T-542; any change goes into a small follow-up PR with the round trip of
ADR-012. Each proposal was checked against the existing prompts so that no two words get the same prompt. No stored
`word_id` points to another word. The sentence texts are right in every row below (all four readers agree).

| # | Word | Rows | Hint now | Finding | Recommended | Your answer |
|---|---|---|---|---|---|---|
| B1 | `drogen` | a2-31-12, a2-31-13 | tr "kurutmak", uk "сушити" | Used intransitively (the clothes dry): "kuruyorlar", "kurumaları için". | tr "kurumak, kurutmak", uk "сохнути, сушити" (both free) | |
| B2 | `vragen om` | a2-33-04, a2-39-14, a2-40-09 | tr "sormak", uk "питати" | "vragen om" = ask for; texts "istiyor". "istemek" is the prompt of `willen`. a2-35-10/12 ("vraagt naar") fit "sormak". | tr "sormak; rica etmek", uk "питати, просити" | |
| B3 | `vrouw` (wife) | a2-35-08, a2-36-02, a2-36-12 (and batch 3 a2-21) | tr "kadın", en "woman" | Texts "karısı" / "wife". The pilot rewrote one such row; here "met zijn vrouw" is the everyday Dutch. "eş (kadın)" / "wife" are the prompts of `echtgenote`. | **keep** (alternative: tr "kadın; karı", en "woman; wife") | |
| B4 | `rekening` | a2-39-14, a2-39-15 | tr "fatura" | A restaurant bill is "hesap"; texts "hesabı" / "Hesap". | tr "hesap, fatura" ("hesap (kullanıcı)" of `account` stays apart) | |
| B5 | `glas` (material) | a2-32-14 | tr "bardak", uk "склянка" | The glass of a lamp; text "camı". a2-39-06 "een glas water" fits the hint. | tr "bardak, cam", uk "склянка, скло" (alternative: Dutch "De lamp is mooi, maar hij is kapot.", tr "Lamba güzel ama kırık.", en "The lamp is nice, but it is broken.") | |
| B6 | `hard` (wind) | a2-36-03 | uk "твердий" | "waait hard" is strong wind; tr "sert" fits. uk only. | uk "твердий, сильний", for the Ukrainian reader pack | |

`ar` shows the same narrow sense for `drogen` (جَفَّفَ), `rekening` (فَاتُورَة) and `hard` (صُلْب), and `hangen` (عَلَّقَ) is
the transitive one: the follow-up PR should check ar together with tr and uk.

Kept, no answer needed (say so if you disagree):
- Writer's WEAKs: `halen` (a2-31-11, "haalt de kleding van de waslijn" = takes off; "to fetch" / "gidip almak" is a looser
  fit, texts "alıyor" / "takes ... off"); `zetten` in "handtekening zetten" (a2-32-07; your hint "koymak (dik)", texts
  "imzasını atıyor" / "puts her signature"); `staan` for a building (a2-33-10, as batch 3 B1); `gesprek` for a job interview
  (a2-35-07, texts "görüşme" / "interview").
- Known questions: `uur` clock times against tr "saat (süre)" (6 rows; still the open pilot question 1-6); `liggen` of
  things against tr "uzanmak" (a2-34-09, 36-08, 36-10, 40-08; batch 3 B5 follow-up); `brengen` "getirmek" for "take"
  (a2-32-06, 33-12; texts "götürüyor"); `molen` en "mill" where both en readers wrote "windmill" (a2-37-05, 37-07; optional
  follow-up "mill, windmill"); `jas` tr "ceket" in a2-40-04 (a pocket, as batch 3 a2-26).

## C. Optional style fixes (not flagged; bulk "Onay" or skip)
| id | lang | current | proposal |
|---|---|---|---|
| a2-38-13 | tr | Çok güzel bir kutlama. | Güzel bir kutlama. |
| a2-40-04 | tr | Ceketine ve pantolonuna bakıyor. | Ceketinde ve pantolonunda arıyor. |
| a2-36-01 | tr | Sonbahar ve bir fırtına geliyor. | Mevsim sonbahar ve bir fırtına geliyor. |
| a2-32-07 | en | His neighbour Ingrid puts her signature on a small screen. | His neighbour Ingrid signs on a small screen. |
| a2-35-11 | en | Ahmed tells about his work as a driver in his country. | Ahmed talks about his work as a driver in his country. |
| a2-38-04 | en | Noor has no nice dress. | Noor does not have a nice dress. |
| a2-40-01 | en | Ingrid takes the bus to her work every day. | Ingrid takes the bus to work every day. |
| a2-31-10 | en | After an hour a heavy shower comes. | After an hour there is a heavy shower. |

## D. Names and words the lists lack
- **Names:** no new name. Fatima, Mehmet, Ingrid, Sara, Olena, Ahmed, Daan, Pieter, Emma, Noor, Lisa, Tom, Anna and
  Amsterdam are among the 18 proposed names of the pilot (cap 20); all four passes kept every name. Names recur across
  stories as separate people (Daan is married in a2-36 and marries in a2-38), as in earlier batches.
- **Proposed additions** (writer's list, `data/stories/pilot-findings.md` batch 4; nothing is added without your word; an
  addition goes through the word-list pipeline and its own round trip, ADR-012): `linksaf`, `blij`, `zich`, `mee`, `terug`,
  `iets`, `niets`, `iedereen`, `boek`, `menu`, `sollicitatiegesprek`, `vanavond`, plus the pilot table. Recommended first:
  `linksaf` (a2-33-07) and `boek` (an A1 word the lists lack). Your answer (add / skip): ____

## E. The next step: the native Dutch reader (go/stop bar)
- **Bar (decided 2026-12-08):** go when **at most 4% of the sentences** are marked unnatural (X) and **no story** is marked
  unnatural as a whole. For 157 sentences that is **at most 6 X** (7 is 4.5%). `?` is not an error.
- **Sheet:** `review/stories-a2b4-native-read-sheet.md`, Dutch only, with `review/sentences-b1-reader-instructions.md`.
  Part 1 holds 20 sentences (the fit check's Dutch rows a2-32-09, 39-11, 40-06, 38-08, 38-11, the `hangen` and `drogen`
  rows, the writer's WEAKs and a few more), part 2 the 10 stories as running text. About 20 minutes. The PM writes
  `review/stories-a2b4-native-read.md` after.
- **Prepared fixes if the reader marks X** (tr and en follow; re-run `story-check`):

| row | id | Dutch now | if X |
|---|---|---|---|
| 7 | a2-32-09 | Het bericht zegt: uw pakket is bij huisnummer twaalf. | Het bericht is kort: uw pakket is bij nummer twaalf. / tr "Mesaj kısa: paketiniz on iki numarada." / en "The message is short: your parcel is at number twelve." |
| 8 | a2-32-10 | Om half zes gaat Mehmet naar huisnummer twaalf. | Om half zes gaat Mehmet naar nummer twaalf. (tr and en already say "number twelve"; if both rows change, `huisnummer` leaves the story) |
| 9 | a2-32-14 | De lamp is mooi, maar het glas is kapot. | B5 alternative |
| 10 | a2-33-07 | Ze zegt: bij de toren gaat u naar links. | the reader's version, or `linksaf` if D adds it |
| 17 | a2-39-11 | Maar de pasta heeft te veel zout. | Maar er zit te veel zout in de pasta. (`zitten` hint "oturmak" does not fit things: one more hint question) |
| 19 | a2-40-06 | In de portemonnee zijn haar geld en haar rijbewijs. | In de portemonnee zitten haar geld en haar rijbewijs. (same `zitten` note; a2-40-14 "zijn er nog" stays) |

  An X on rows 1 or 3 confirms A3/A4; rows 15 ("heeft een witte jurk", `draagt` has the hint "taşımak") and 16 ("tot
  twaalf uur in de nacht"; "'s nachts" is not in the lists) take the reader's version.

## Method
1. **Writer** (content-editor): 10 stories and the token check (`data/stories/pilot-findings.md`, Batch 4).
2. **Independent fit check** (PR #189): 134 FIT, 23 WEAK, 0 WRONG.
3. **Four independent Sonnet blind passes**, run by the PM, each in an empty folder with only its own sheet (tr and en,
   from the Dutch with the sentence before, and from the Dutch plus the other language). Outputs committed unchanged
   (first commit of this PR) before any comparison; `validate-blind-pass --append` passes on all four (157 rows; the two
   Dutch passes were checked against their input without `context_prev`, which the output drops by design).
4. **Compare editor** (this sheet): each reading compared with the stored text, with the story in mind (`match`, `close`,
   `mismatch`). A row is flagged when a pass mismatches, both passes are close and the stored text is the weaker one, a
   continuity problem shows, or on a fit-check or editor finding that only the owner can settle. No pass mismatched.
5. **DeepL not read** (no key; advisory only).

Marks in `review/stories-a2b4-ids.txt`: the 157 ids in story order.
