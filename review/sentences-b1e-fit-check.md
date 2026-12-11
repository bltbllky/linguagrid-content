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
