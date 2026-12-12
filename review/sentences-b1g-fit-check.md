# T-483g: fit check (B1 batch 7, 164 rows)

## Independent fit check (2026-12-12)

By a content-editor run that wrote none of the rows (Opus, PM item T-483g), on the data as committed in `6fe8ed8`, before
the blind passes. Same scale as `review/sentences-b1f-fit-check.md` and `data/sentences/README.md` "Distractor fit check":
FIT = the sentence is sensible with the distractor; WEAK = odd but possible, a likely second reading, a same-kind word a
learner could defend, or grammar that gives a distractor away; OK = neither. All 164 rows (492 distractors) were read in
their frame with the Dutch sentence, the tr and en text and the level, article, category and B1 use count of every
distractor (dumped from `data/words*.json`, `data/annotations.json` and the sentence file; inflected distractors resolved
to their lemma with `lemmaCandidates`).

| Result | Distractors |
|---|---|
| FIT | 0 |
| WEAK | 8 |
| OK | 484 |
| Wrong level, part of speech or article | 0 |
| Dutch sentences changed | 0 |
| tr texts changed | 0 |
| en texts changed | 2 (`adj-netjes`, `verb-vastzitten`) |
| `cloze: false` added | 0 |

Rows: 158 clean as written, 6 rows with a replaced distractor (below). The sentences are natural B1 Dutch, each word in
the B1 sense the writer's notes give.

WEAK (8):
- A sensible meaning a learner could defend (3, one row): `noun-danser` wielrenner, sponsor, gids. "De ... beweegt op
  het ritme van de muziek" is a plain sentence for any person; no word in the frame says the subject is a dancer.
- Odd but possible (3): `verb-skiën` breien ("In de winter gaan we breien": in winter we will knit, "in de bergen" only a
  place); `adj-zinvol` kunstmatig ("Ik vind dit werk heel kunstmatig": a contrived work of art or text is normal Dutch);
  `adj-verrassend` neutraal ("een neutraal cadeau", a gift that suits anyone, is a common phrase).
- Grammar gives the distractor away (2): `verb-splitsen` and `verb-verwarren` aansteken. Both frames have the target as
  the finite verb in second place ("We splitsen", "Veel mensen verwarren"), where a separable verb splits ("steken ...
  aan"), so the unsplit `aansteken` is ruled out by form alone. The other separable distractors of the batch stand
  after a modal or `te`, where the joined form is right.

| word_id | replaced | new | uses after (B1) |
|---|---|---|---|
| noun-danser | wielrenner, sponsor, gids | recensie, biografie, expositie (culture-sport, de) | 4, 4, 4 |
| verb-skiën | breien | tegenvallen (everyday-verbs) | 3 |
| adj-zinvol | kunstmatig | mild | 2 |
| adj-verrassend | neutraal | koel | 5 |
| verb-splitsen | aansteken | tillen | 6 |
| verb-verwarren | aansteken | bijten | 6 |

`verb-skiën` borrows an everyday verb, as batch 6 did for `irriteren`: the culture-sport verbs left are capped (`breien`,
`juichen`), sensible in the frame (`fotograferen`, `filmen`, `kamperen`, `gokken`) or need an object (`beoefenen`,
`beklimmen`, `bijwonen`). None of the 29 capped words is used. No word is over 7 uses over the 1,147 B1 rows (script,
max 7). Against `origin/main` the data diff is still additions only.

Translations (2), changed in `data/sentences/translations/en.json` (tr unchanged):
- `adj-netjes` "His room is always neatly tidied." to "His room is always neat and tidy." (the first is not natural
  English).
- `verb-vastzitten` "Because of the snow the bus stays stuck." to "Because of the snow the bus gets stuck." ("blijft
  vastzitten" is the event, not a state that goes on).
Both texts are in the tr pivot sheet, so the four sheets were exported again with the README command:
`review/sentences-b1g-tr-blind-pivot.csv` changed in these two lines, the other three came out identical.

Agreed with the writer's list of rows to read with care (left OK after a second look):
1. Second readings: `onnodig` glad ("was glad" is not said of a meeting), `vlot` knap, `ongeschikt` comfortabel,
   `voorspelbaar` comfortabel and privé, `afpakken` verwarren, `loslaten` opzoeken, `tikken` glijdt, `bewaken` overslaan,
   `privé` soepel, `ongelooflijk` privé, `omvallen` fluiten: none is a sensible plain sentence.
2. Season and object frames: `skiën` zeilen and juichen, `kamperen` skiën (a stated fact, summer and a tent, the owner's
   batch 4 to 6 position on same-kind sets).
3. Grammar does part of the work, but the meaning is also nonsense: `kamperen` bijwonen, `gokken` beklimmen.
4. Also read with care and OK: `trofee` expositie (a sports final), `tragisch` kaal, `waardeloos` schaars, `aarzelen`
   struikelt, `zwaaien` fluit, `bijten` knikken, `atletiek` fotografie ("doet aan fotografie" is excluded by "loopt heel
   snel").
5. Translations: the writer's choices in the writer's notes are faithful and natural; `weggeven` "bedavaya vermek",
   `fris` "hava çok temiz", `verraden` "betray a secret" and `losmaken` "loosen" are left for the blind passes to judge.
6. Sensitive and touchy rules (owner 2026-12-04 and the rulings of 2026-12-11 and 2026-12-12): no skip is needed in the
   range; the seven touchy words have neutral sentences and none names a victim or a group.
