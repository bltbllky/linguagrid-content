# Ukrainian A1: full DeepL comparison (2026-12-01)

**Why this check:** on 2026-12-01 the owner said they cannot judge Ukrainian. They asked the PM to compare our texts with DeepL
instead of doing the 20-word spot check in `review/spot-check-uk-a1.csv`. This file replaces that spot check for uk A1.

## Words (408)

**Method:** `npm run mt-check -- --live --lang uk --ids <all 408 uk A1 ids>` sent each Dutch word to DeepL (nl→uk; 3,039
characters). Nouns carried their article. A script then compared DeepL's output with `data/translations/uk.json`. Before
comparing, it ignored case, the apostrophe variant and glosses in brackets.

**Result:**

| Outcome | Rows | What it means |
|---|---|---|
| Same | 301 | DeepL wrote the same text. |
| Different | 107 | Listed with the PM verdict in `a1-deepl-compare.csv`. |

**Of the 107 different rows, 0 texts were changed:**

- **Grammar differences (about 70 rows):**
  - DeepL saw a bare word and gave another verb aspect (`відповідати` and `відповісти`);
  - or another word class: an adverb for an adjective (`швидкий` and `швидко`), a noun for a verb (`курити` and `куріння`),
    or a plural or inflected form (`у вересні`).
- **Synonyms (about 25 rows):** both are correct, for example `потяг` and `поїзд`, `крамниця` and `магазин`, `станція` and `вокзал`.
  We kept ours when it is unique in the file and matches the Turkish sense:
  - `пані` is already used for mevrouw;
  - `готувати (страву)` is already used for bereiden;
  - pan is `каструля`, the same sense as Turkish tencere.
- **DeepL wrong sense (6 rows):**
  - links became "посилання" (a web link);
  - heet became "називається" (is called);
  - hoeven became "коні" (horses);
  - voet became "основа" (base);
  - wonen became "житло" (housing);
  - lopen became "бігати" (run).
- **Owner rows (5):** naam, neef, flat, hand and wakker, decided by the owner on 2026-12-01.

## Category titles (52)

**Method:** the English titles were translated en→uk with DeepL.

**Result:**

| Outcome | Titles |
|---|---|
| Same | 34 |
| Synonym only | 17 |
| DeepL wrong sense | 1 |

- **Synonyms:** `родина` and `сім’я`, `Дозвілля` and `Вільний час`, `Спілкування` and `Комунікація`.
- **DeepL wrong sense:** Home became "Головна", which means a home page.
- **One B1 title to improve:** b1-traffic-travel "Рух та подорожі" should become "Дорожній рух та подорожі". On its own, "рух" means
  movement. This change goes with the uk B1 batch; B1 has no uk words yet.

**Limit:** this is a machine-plus-PM check, not a native speaker's review. It catches wrong senses and wrong words. It does
not judge style. The README's spot check is replaced only for uk A1, by owner decision.
