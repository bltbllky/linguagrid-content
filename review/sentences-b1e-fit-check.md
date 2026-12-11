# T-483e: fit check (B1 batch 5, 149 rows)

Date 2026-12-11. **Not independent:** this run had no tool to start a second agent, so the writer ran the check as a
separate second read after the rows were written (a deviation from the batch method; the PM may have an independent
editor re-run it before the owner reads the sheet). All 149 rows read in their sentence frame (447 distractors) with
the Dutch sentence, the en text and the part of speech, article and field of every distractor. Same scale as
`review/sentences-b1d-fit-check.md`: FIT = the sentence is sensible with the distractor; WEAK = a likely second reading, a
natural phrase that only one other word excludes, a same-kind word a learner could defend, or grammar that gives the
answer away; OK = neither.

| Result | Distractors |
|---|---|
| FIT | 1 |
| WEAK | 13 |
| OK | 433 |
| Wrong level, part of speech or article | 0 (script) |
| Sentences changed | 3 (wording only, before the blind sheets; below) |
| `cloze: false` added | 0 |

All 14 FIT and WEAK distractors were replaced (12 rows). No word is over 7 uses over the 833 B1 rows (script).

FIT (1): `adj-exclusief` onbeperkt ("De prijs is onbeperkt eten en drinken": an all-you-can-eat price, sensible).

WEAK (13):
- A natural phrase that one word excludes (4): `adj-exclusief` vrijblijvend ("De prijs is vrijblijvend" is a normal
  phrase); `noun-saus` zalm ("Wil je zalm bij je vlees?" is a fair question); `adj-geliefd` spontaan, somber ("erg
  spontaan bij de leerlingen" reads as "with the pupils").
- A likely second reading (6): `noun-oplader` uitvinding ("forgot the invention" = forgot who invented it);
  `verb-ruilen` annuleren ("cancel it" = the order); `noun-levensduur` wachtrij (a popular bike has a waiting list);
  `noun-wachtrij` ketting (a long necklace at the till); `verb-mixen` bederven ("I am going to ruin the soup");
  `noun-mengsel` diner (dinner in a pan is food in a pan).
- A same-kind word a learner could defend (2): `verb-opgroeien` daten (teenagers dating safely); `verb-flirten`
  opgroeien ("grow up with her").
- Grammar that gives the answer away (1): `verb-ruziën` langskomen (a separable verb in a finite slot).

| word_id | replaced | new |
|---|---|---|
| noun-oplader | uitvinding | tablet |
| verb-ruilen | annuleren | proeven (food-cooking) |
| adj-exclusief | onbeperkt, vrijblijvend | luxueus, zelfgemaakt (food-cooking) |
| noun-levensduur | wachtrij | brochure |
| noun-wachtrij | ketting | reparatie |
| verb-mixen | bederven | annuleren (consumer-shopping) |
| noun-mengsel | diner | etiket (consumer-shopping) |
| noun-saus | zalm | voeding |
| verb-ruziën | langskomen | knuffelen |
| verb-opgroeien | daten | verwelkomen |
| verb-flirten | opgroeien | vergeven |
| adj-geliefd | spontaan, somber | romantisch, loyaal |

Sentence wording changed in the same pass (token check rerun, all pass): `verb-googelen` "Ik weet dit woord niet" to
"Ik begrijp dit woord niet"; `verb-bedriegen` "Hij zegt niet de waarheid" to "Hij vertelt niet de waarheid";
`adj-bescheiden` "Hij vertelt niet over zijn prijs" to "Hij praat niet over zijn prijs".

Rows read with care and left OK (the hardest questions of the batch):
1. Definition frames with same-kind distractors: `noun-kleinzoon`, `noun-schoonzoon`, `noun-schoonvader`,
   `noun-schoonmoeder` (other relatives contradict the stated relation); `noun-kleuter`, `noun-puber`, `noun-peuter`,
   `noun-grootouder` (age or generation stated); `noun-verloofde` ("trouwen volgend jaar"), `noun-vrijgezel`
   ("geen vriendin").
2. Contradiction by a clause: `verb-plagen` pesten ("niet gemeen"), `adj-romantisch` somber, vijandig, gemeen
   ("geeft haar rozen"), `adj-bitter` (none is "erg ... zonder suiker"), `adj-peperduur` ("duizend euro").
3. Bare mass slots: `noun-korting`, `noun-zeep`, `noun-garantie`, `noun-voeding`, `noun-eiwit`, `noun-discipline`,
   `noun-haat`, `noun-frustratie`; every distractor is a count or abstract noun that cannot stand there.
4. `noun-tatoeage` postzegel: "a big stamp on his arm" is a hand stamp in English, but `postzegel` is only a postage
   stamp; OK.

## Independent fit check (2026-12-11)

By a content-editor run that wrote none of the rows (Opus, PM item T-483e), on the data as committed in `2c9f11f` (after the
writer's 14 replacements). Same scale as above and as `data/sentences/README.md` "Distractor fit check". All 149 rows (447
distractors) were read in their frame with the Dutch sentence, the en text and the level, article and category of every
distractor (dumped from `data/words-own.json` and `data/annotations.json`).

| Result | Distractors |
|---|---|
| FIT | 0 |
| WEAK | 6 (5 rows) |
| OK | 441 |
| Wrong level, part of speech or article | 0 |
| Sentences changed | 0 |
| `cloze: false` added | 0 |

WEAK (6), each replaced in `data/sentences/sentences.json` (same part of speech and article, B1, at most 7 uses over the B1
rows after the change):
- A bare role noun that makes sense (1): `noun-vrijgezel` kleuter. Dutch puts stage and role nouns bare after "zijn" ("hij
  is nog student"), so "Mijn broer is nog kleuter, hij heeft geen vriendin" is a sensible sentence about a little brother.
- Sensible meaning, only the preposition excludes it (2): `noun-hekel` passie ("a passion for rain"; only "aan" instead of
  "voor" rules it out); `adj-geliefd` loyaal ("this teacher is very loyal to the pupils").
- A likely second reading (2): `noun-saus` borrel (`een borrel` is also "a drink", so "Wil je borrel bij je vlees?" reads
  as "a drink with your meat"; only the missing article rules it out); `adj-geliefd` romantisch (the writer's own
  replacement for `spontaan`: "erg romantisch bij de leerlingen" reads as a teacher romantic with pupils, the same "with
  the pupils" reading the writer flagged, and a touchy one).
- A same-kind word a learner could defend (1): `verb-opgroeien` flirten (the writer's replacement for `daten`; "Kinderen
  moeten veilig kunnen flirten" has the same online-safety reading the writer flagged for `daten`).

| word_id | replaced | new | uses after (B1) |
|---|---|---|---|
| noun-vrijgezel | kleuter | kennismaking | 3 |
| noun-hekel | passie | stilte | 6 |
| adj-geliefd | romantisch, loyaal | onbeperkt, houdbaar (consumer-shopping, food-cooking) | 3, 5 |
| noun-saus | borrel | airfryer | 4 |
| verb-opgroeien | flirten | vergeven | 5 |

`adj-geliefd` now has two borrowed adjectives: every feelings adjective of the field can describe a teacher ("erg oprecht /
slordig / wreed bij de leerlingen"), so a clean set needs adjectives that cannot. Clean but easy; not a `cloze: false`
candidate (the frame and `benieuwd` stay a fair question).

Agreed with the writer's check (left OK after a second look):
1. The writer's 14 replacements other than the two above are clean in their frames.
2. Same-kind sets against a stated fact (question (d) of the owner notes): the in-law and generation definitions, the age
   frames (`kleuter`, `puber`, `peuter`, `grootouder`), `plagen` pesten, `romantisch` somber, vijandig, gemeen,
   `boekhandel` bouwmarkt and `bouwmarkt` boekhandel (a dictionary, paint and wood). Same position as the owner's batch 2
   to 4 rulings.
3. Frames where only a preposition or object marker separates the distractor but the meaning is nonsense, so OK:
   `terugbrengen` afhalen ("naar de winkel"), `smeren` mengen ("op mijn brood"), `mengsel` deksel ("in een warme pan"),
   `benieuwd` stoer ("naar").
4. Sentences: all 149 read as natural B1 Dutch in the word's B1 sense (`exclusief` "excluding", `ontvangst` "receipt",
   `trakteren` "to treat", `stoer` "cool-looking"). "Hij vertelt niet de waarheid" (`bedriegen`) is a common spoken order
   ("de waarheid niet" is the neutral one); left as is.
5. Sensitive and touchy rules (owner 2026-12-04 and the batch 2 to 4 decisions of 2026-12-11): `noun-uitvaart` skipped
   under the same reading the owner kept; the 11 touchy words of question (b) have neutral sentences and none names a
   victim. No other word of the range needs a skip.
