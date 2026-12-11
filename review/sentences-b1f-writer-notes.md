# T-483f: B1 batch 6, writer's notes (150 words, 150 rows written)

Date 2026-12-11. All rows are `reviewed: false`, no `review_source`. Built on content main `20080e6` (batches 1 to 5 merged
with the owner's decisions of 2026-12-11). No row of the pilot or of batches 1 to 5 changed: against `origin/main` the
diff has additions only (1,650 + 750 + 750 lines in the three data files, 0 deletions). The fit check and everything after
the blind sheets are not the writer's (see `review/sentences-b1f-README.md`, "Who does what").

## Range and order
The order is batch 1's: the B1 words of `data/words-own.json` in file order, minus the 100 pilot ids. Batch 6 is items
751 to 900 of that list: `noun-eenzaamheid` to `noun-komedie` (43 feelings-character, 49 opinion-communication,
25 time-planning, 33 culture-sport). Checked from the data, not from the board note: the 733 rows of batches 1 to 5 plus
their 17 skipped words make 750 items, item 750 is `adj-somber` (batch 5's last) and item 751 is `noun-eenzaamheid`.
None of the 150 had a row before. **Batch 7 starts at the item after `noun-komedie`, item 901.**

## Numbers
| Measure | Value |
|---|---|
| Words in the range | 150 |
| Rows written | 150: 55 de-nouns, 26 het-nouns, 31 verbs, 38 adjectives |
| Skipped as sensitive | 0 (below) |
| "No suitable sentence" | 0 |
| `cloze: false` | 0 |
| Token check | 150 of 150 after rewrites (16 first drafts had a token in no list) |
| Length | 4 to 9 tokens, at most 54 characters |
| Distractor cap | no word above 7 uses over the 983 B1 rows (script) |

### Distractor cap
At 7 after this batch, with their uses in this batch: `mentaliteit`, `sympathiek`, `noodzaak`, `ironisch`, `volgorde`,
`atletiek`, `speeltuin` (7 each), `loyaal` (6), `slordig` (5), `poster` (3), `telefonisch` (1). Older words at 7 are
unchanged. The small fields drive this: time-planning has 5 adjectives and 5 verbs, culture-sport has no adjective.

Tokens that are in no list (avoid in batch 7): `kat`, `dokter` (`arts` is A1), `nooit`, `weinig`, `hele`, `tv`, `last`,
`lawaai`, `hou` (`houd` passes), `kleren`, `bureau`, `paniek`, `raakt`, `nederlands`, `engels`, `turks`, `per`, `via`,
`orkest`, `klimaat`, `minister`, `rechter`, `politieke`, `gevoelens` (`gevoel` passes), `bewijs`, `bewijzen`, `meeste`,
`bedoelt`, `meent`, `terras`, `dingen`, `eerste`, `eindelijk`, `vast`, `onthouden`, `e-mail`, `ideeën`, `beste`,
`wandelen`, `volgens`, `precies`, `fans`, `liedjes` (`liederen` passes), `lijden`, `boek` (still not in the lists).

## Sensitive and touchy (owner's rule 10 of 2026-12-04 and the rulings of 2026-12-11)
Skipped: none. The range has no word of the kind the rule names or of the readings the owner kept ("and similar": serious
illness, death of a person, terror, abuse; batches 2, 3 and 5). `eenzaamheid` is written about old people, not about a
death.

Touchy, written with a neutral sentence (the owner kept every such word in batches 2 to 5):
`noun-leugenaar` (he often lies), `adj-wreed` (hurting an animal is cruel), `verb-beledigen` (a joke, "I did not want
to"), `verb-schelden` (so angry that he started swearing), `adj-asociaal` (loud music at midnight), `noun-kroeg` (going
to the pub after work), `noun-woede` (throws a glass), `noun-jaloezie` (a new bike), `noun-schaamte` (red face).
None names a victim or a group.

## Word-sense decisions
- `nuchter`: level-headed (gloss "down-to-earth", tr "aklı başında"), not "sober" or "on an empty stomach".
- `asociaal`: inconsiderate behaviour (gloss "antisocial", tr "görgüsüz"), not "unsociable".
- `toegeven`: to admit a mistake, not "to give in". `haast`: the noun "hurry" ("ik heb haast"), not the adverb "almost".
- `strip`: a comic. `rock`: rock music. `gids`: a person who guides (a town tour), not a guidebook. `toneel`: amateur
  plays ("toneel spelen"). `zang`: singing lessons. `oordeel`: a judgement of a film. `overtuiging`: a belief one keeps.
- `voornemen`: a new year's resolution (gloss "intention"). `schema`: a timetable. `etmaal`: twenty-four hours as "two
  times twelve hours" (no digits allowed, and `vierentwintig` is in no list).
- `uitwisselen`: phone numbers. `afraden`: "ik zou je die oude auto afraden". `oneens`: "het oneens zijn met".

## Distractors
B1 only, same part of speech, same article for nouns, all checked by script against `data/words*.json` and
`data/annotations.json`; inflected forms only where the target is inflected (`overdrijft`: zwijgt, fluistert, juicht;
`betwijfel`: overdrijf, fluister, juich). Same field as the target except 43 borrowed ones in 34 rows:
- opinion-communication and time-planning nouns borrow from each other: abstract time nouns (`wachttijd`, `middernacht`,
  `poos`, `routine`, `jaartal`, `etmaal`, `tijdperk`, `tijdstip`) where every speech noun (`mededeling`, `suggestie`,
  `bewering`, `omschrijving`) fits the frame; `schuldgevoel` borrows `dialect`;
- opinion-communication verbs borrow `juichen` and `zeilen` (culture-sport): most speech verbs fit each other's frames
  (whisper, chat, nag, swear);
- time-planning adjectives (5 words, 2 of them targets) borrow `naïef`, `sympathiek`, `verlegen`, `ironisch`;
  `fanatiek` borrows `objectief` and `tijdig`, `ironisch` borrows `dringend`; adjectives of judgement (`schandalig`, `onterecht`, `sceptisch`,
  `onacceptabel`) borrow `gelijktijdig` or `doordeweeks` because `telefonisch` is at the cap;
- time-planning and culture-sport verbs borrow from each other (`zeilen`, `skiën`, `filmen`, `afzeggen`, `opschieten`).

Same-kind distractors kept against a stated fact: `etmaal` (`halfjaar`, `kalenderjaar` after "twee keer twaalf uur"),
`kalenderjaar` (`etmaal`, `halfjaar` after "van januari tot december"), `halfjaar`; the personality rows where the
frame states a behaviour and the distractors contradict it (`braaf`: brutaal, asociaal after "doen wat de leraar zegt";
`nuchter`: verward, onrustig, gespannen after "blijft altijd rustig"; `optimistisch`: wanhopig; `tolerant`: arrogant,
fanatiek); `opluchting` (ergernis, schaamte, nachtmerrie after "ik ben geslaagd"); `amateur` (gids, wielrenner,
sponsor after "voetbal ... niet voor geld").

Rows for the fit checker to read with care (the writer's own doubts, not a verdict):
1. Grammar does part of the work: `oneens` (only "het eens/oneens zijn met" is grammatical), `instemmen` ("met het plan"
   with intransitive distractors), `formuleren`, `kalmeren`.
2. A possible second reading: `asociaal` dapper (an ironic "brave"), `gezelligheid` eenzaamheid ("the loneliness of a
   full pub" as a figure of speech), `schuldgevoel` geduld, `verveling` opluchting, `fanatiek` gerust.
3. Speech-noun frames where the writer avoided `mededeling`, `suggestie` and `omschrijving` as too close: `bewering`,
   `aanbeveling` (`op suggestie van` is also Dutch), `opinie`, `toelichting`, `uitdrukking`.

## Translations
Written by the writer, no machine translation. Places where a blind reader may choose another word:
- tr follows the natural word where the gloss is a dictionary form: `onderscheid` "fark" (gloss "ayrım"), `mededeling`
  "duyuru" (gloss "bildirim"), `objectief` "tarafsız" (gloss "nesnel"), `onterecht` "haksız" (gloss "yersiz"),
  `compromis` "orta yol" (gloss "uzlaşma"), `kletsen` "sohbet etmek" (gloss "gevezelik etmek"), `schandalig` "rezalet"
  (gloss "utanç verici"), `kroeg` "bar" (gloss "birahane"), `voornemen` "karar" (gloss "niyet"), `opluchting`
  "rahatlama" (gloss "ferahlama"), `gespannen` "gergin" (gloss "gerilimli"), `slordig` "dağınık" (gloss "özensiz"),
  `bevestiging` "onay" (gloss "teyit"), `oordeel` "görüş" (gloss "yargı"), `tijdstip` "saat kaçta" (gloss "vakit"),
  `redeneren` "mantıklı konuşmak" (gloss "akıl yürütmek"), `ergernis` with a verb ("beni çok sinirlendiriyor"),
  `afraden` "almanı tavsiye etmem", `omschrijving` "tarif".
- tr keeps the gloss: `naïef` "saf", `fanatiek` "fanatik", `alert` "tetikte", `asociaal` "görgüsüzlük", `arrogant`
  "kibirli", `dialect` "lehçe", `beledigen` "hakaret etmek", `zeuren` "mızmızlanmak", `afwisselen` "dönüşümlü",
  `namiddag` "ikindi vakti", `charmant` "çekici", `overtuiging` "kanaat", `uitwisselen` "değişmek".
- en: `nuchter` "level-headed" (gloss "down-to-earth"), `slordig` "messy" (gloss "sloppy"), `sporter` "athlete" (gloss
  "sportsperson"), `voornemen` "resolution" (gloss "intention"), `medelijden` "feel sorry for" (gloss "pity"),
  `schuldgevoel` "felt very guilty" (gloss "guilt"), `gezelligheid` "cosy atmosphere" (gloss "cosiness"), `toelichting`
  "explanation" (gloss "clarification"), `onderscheid` "difference" (gloss "distinction"), `strip` "comic", `etmaal`
  "a full day and night".
- British English as the glosses: colours, criticise, sceptical, neighbours, jumper, grandad, practise.
