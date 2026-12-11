# T-483f: fit check (B1 batch 6, 150 rows)

## Independent fit check (2026-12-11)

By a content-editor run that wrote none of the rows (Opus, PM item T-483f), on the data as committed in `3773b8e`, before
the blind passes. Same scale as `review/sentences-b1e-fit-check.md` and `data/sentences/README.md` "Distractor fit check":
FIT = the sentence is sensible with the distractor; WEAK = a likely second reading, a natural phrase that only one other
word excludes, a same-kind word a learner could defend, or grammar that gives the answer away; OK = neither. All 150 rows
(450 distractors) were read in their frame with the Dutch sentence, the tr and en text and the level, article, category
and B1 use count of every distractor (dumped from `data/words*.json`, `data/annotations.json` and the sentence file).

| Result | Distractors |
|---|---|
| FIT | 1 |
| WEAK | 3 |
| OK | 446 |
| Wrong level, part of speech or article | 0 |
| Dutch sentences changed | 0 |
| tr or en texts changed | 1 (tr `noun-omschrijving`) |
| `cloze: false` added | 0 |

Rows: 147 clean as written, 3 rows with a replaced distractor (below). The sentences are natural B1 Dutch, each word in
the B1 sense the writer's notes give.

FIT (1): `verb-irriteren` kalmeren. `kalmeren` is also transitive ("de baby kalmeren"), so "De muziek van de buren begint
mij te kalmeren" (the music starts to calm me) is a sensible sentence.

WEAK (3):
- A sensible meaning a learner could defend (2): `verb-irriteren` troosten (music that starts to comfort you, same frame
  as above); `verb-kletsen` redeneren ("We zitten in het café te redeneren": sitting in a café arguing a point is normal
  Dutch).
- A likely second reading (1): `adj-gelijktijdig` eenmalig ("De twee treinen vertrekken eenmalig": two special trains
  that run once, a normal timetable phrase).

| word_id | replaced | new | uses after (B1) |
|---|---|---|---|
| verb-irriteren | troosten, kalmeren | bekritiseren, uitwisselen (opinion-communication) | 1, 5 |
| verb-kletsen | redeneren | formuleren | 5 |
| adj-gelijktijdig | eenmalig | egoïstisch (feelings-character, as `verlegen`, `sympathiek`) | 4 |

`verb-irriteren` borrows two speech verbs because the field has only five verbs (`kwetsen`, `bewonderen`, `troosten`,
`irriteren`, `kalmeren`) and `kwetsen` ("music that starts to hurt me") is a defendable reading too. None of the eleven
capped words is used. No word is over 7 uses over the 983 B1 rows (script, max 7).

Translation (1), changed in `data/sentences/translations/tr.json`:
- `noun-omschrijving` "Evinin kısa bir tarifini ver." to "Evini kısaca anlat.". "Evin tarifi" first reads as directions
  to the house (adres tarifi), not a description of it. The en text is unchanged. This text is in the en pivot sheet,
  so `review/sentences-b1f-en-blind-pivot.csv` was re-exported with the README command (that one line changed; the
  other three sheets came out identical).

Agreed with the writer's list of rows to read with care (left OK after a second look):
1. Grammar does part of the work, but the meaning is also nonsense: `oneens` ("ik ben het ironisch met"), `instemmen`
   (members "cheering with" or "whispering with" the plan), `formuleren` ("hard to doubt / insult this well"),
   `kalmeren` (after a fright, admiring or hurting or cheering).
2. Second readings: `asociaal` dapper (an ironic "brave" only), `gezelligheid` eenzaamheid (a figure of speech; "ik houd
   van" with loneliness is not the plain reading), `schuldgevoel` geduld, `verveling` opluchting, `fanatiek` gerust: none
   is a sensible plain sentence.
3. Speech-noun frames: `bewering` ("I do not believe his speaker / dialogue"), `aanbeveling`, `opinie` (routine,
   dialoog: odd in "writes her ... in the newspaper"), `toelichting`, `uitdrukking`: clean.
4. Same-kind sets against a stated fact: `etmaal`, `kalenderjaar`, `halfjaar`, `braaf`, `nuchter`, `optimistisch`,
   `tolerant`, `opluchting`, `amateur`. Same position as the owner's batch 4 and 5 rulings; OK.
5. Also read with care and OK: `gebaar` accent, dialect ("met een accent vraagt hij om stilte" is grammatical, but the
   frame asks how he signals, and an accent is not a signal); `doordeweeks` and `tijdig` eenmalig (not a natural adverb
   there, unlike the departure frame); `komedie` melodie (laughing at a melody is not the plain reading).
6. Translations: the writer's choices listed in the writer's notes are faithful and natural; `uitwisselen` "numaralarımızı
   değişelim" (colloquial "exchange") and `sprookje` "bir masal okuyor" (voorlezen, aloud) are left for the blind passes
   to judge.
7. Sensitive and touchy rules (owner 2026-12-04 and the batch 2 to 5 decisions of 2026-12-11): no skip is needed in the
   range; the nine touchy words have neutral sentences and none names a victim or a group.
