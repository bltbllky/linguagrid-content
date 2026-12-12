# T-563: B1 pilot rows, writer's notes (100 rows, 100 tr and 100 en texts written)

Date 2026-12-12. Built on content main `c18f511` (batches 1 to 7 merged with the owner's decisions). All new tr and en
entries are `reviewed: false` with no `review_source`, as a batch writer leaves them; the pilot rows of `sentences.json`
stay `reviewed: false`. No row of batches 1 to 7 changed: against `origin/main` the two translation files have additions
only (100 entries each), and `sentences.json` changes only in the three pilot rows below. The fit check and everything
after the blind sheets are not the writer's (see `review/sentences-b1-pilot-README.md`, "Who does what").

## Numbers
| Measure | Value |
|---|---|
| Pilot rows (no tr and no en entry on `c18f511`) | 100: 46 de-nouns, 13 het-nouns, 24 verbs, 17 adjectives; 5 `cloze: false` |
| tr texts written | 100 |
| en texts written | 100 |
| Rows not translated (no natural translation) | 0 |
| Pilot Dutch sentences rewritten | 3 (below), each in its own commit |
| Token check after the rewrites | 1,147 of 1,147 |

## Rewritten pilot rows (one commit each, "T-563: rewrite pilot row <id>")
1. `noun-kers`: "In de zomer eet ik graag een kers." eats one cherry, which is unnatural; now "In de zomer eet ik graag
   kersen." with form `kersen` and the same distractor words in the plural (`stoelen`, `flessen`, `deuren`), as the
   pilot's plural row `laarzen` does. Distractor lemma counts do not change.
2. `noun-deksel`: "Doe het deksel op de fles." A bottle is closed with a `dop`; a `deksel` is the lid of a pan or pot
   (the word gloss is "kapak (tencere)"). Now "Doe het deksel op de pan."; form and distractors unchanged.
3. `verb-tanken`: "Ik moet de auto nog vol tanken." splits the compound verb `voltanken`, which is written as one word
   (it is in the OpenTaal list, pinned SHA-256 `12e5fb5e...`). Now "Ik moet vandaag nog benzine tanken."; form and
   distractors unchanged (`benzine roepen / wassen / bakken` stays nonsense, and "benzine tanken" is the everyday phrase).

The fit checker reads these three frames again (README).

## Pilot sentences kept as they are (plain, but correct; not rewritten)
- `noun-regenbui` "Op weg kreeg ik een korte regenbui." (`onderweg` is in no list; "op weg" without "naar" is a little
  bare but understood). `noun-aantekening` "Ik schrijf ... een aantekening" (`maak` would be more usual; T-482 kept it).
  `noun-toespraak` "voor haar vriend" (T-482: a little odd). `noun-kopie` "een kopie van de sleutel" (a Dutch speaker also
  says "een sleutel laten bijmaken"; understood). `adj-eenmalig` "Deze prijs is eenmalig." (`aanbieding` would be the more
  usual subject; correct). `adj-verwarrend` "Deze weg is erg verwarrend." (a route; correct).
- `verb-opschieten` "... of wij missen de trein": `of` as "or else" is correct Dutch.

## Sensitive and touchy (owner's rule 10 of 2026-12-04 and the rulings of 2026-12-11 and 2026-12-12)
No pilot word is of the kinds the owner skips (serious illness, death of a person, terror, abuse); the pilot already
left out `moordenaar`, `tumor`, `diarree`, `schietpartij`, `ontvoering`, `depressief` (T-482, not rows). Touchy, written
with a neutral sentence by T-482 and translated neutrally: `noun-inbreker` (climbs in through the window),
`noun-buitenlander` (asks the way to the station; tr "O yabancı", en "The foreigner", no group named), `noun-activist`
(talks about the future). None names a victim or a group.

## Translation choices (places where a blind reader may choose another word)
- tr follows the natural word where the gloss is a dictionary form: `aanbieding` "özel bir kampanya" (gloss "özel
  teklif"; shop language), `toespraak` "konuşma" (gloss "söylev"), `planning` "plan" (gloss "planlama"), `rooster` "ders
  programı" (gloss "çizelge"; a school timetable), `afrekenen` "ödeme yapmak" (gloss "hesabı ödemek"; in a shop, not a
  restaurant), `inpakken` "bavulumu toplamak" (gloss "paketlemek"; the suitcase idiom), `tanken` "benzin almak" (gloss
  "yakıt almak"), `ontevreden` "memnun değil" (gloss "memnuniyetsiz"), `begrijpelijk` "anlaşılır" (gloss
  "anlaşılabilir"), `oneerlijk` "hiç adil değil" (gloss "adaletsiz", odd for a game), `alleenstaand` "yalnız yaşıyor",
  `glimlach` "gülümseyerek" (the adverbial form of "with a smile"), `deksel` "Tencerenin kapağını kapat".
- tr `tarief`: "Tren ücreti yüksek." "tren tarifesi" would read as the train timetable in Turkish, so the gloss word
  "tarife" is avoided.
- tr `zwager`: Turkish has no neutral word; "eniştem" (a sister's husband) was chosen; a reader may write "kayınbiraderim"
  (a spouse's brother), which is the other half of the same Dutch word and should count as a match.
- tr `emmer` "ılık su" for "warm water" (warm, not hot); `pannenkoek` "krep" (the gloss); `router` "modem" (the gloss and
  the everyday Turkish word); `vriend` in `toespraak` is "arkadaşı" (open, as the Dutch), in `samenwonen` "erkek
  arkadaşı" (living together makes it a partner).
- en: `navigatie` "sat nav" (gloss "navigation"; the everyday British word for the device), `tarief` "train fare" (gloss
  "rate (price)"), `planning` "schedule", `printer` "is out of paper", `schuin` "at an angle" (gloss "slanted"),
  `alleenstaand` "lives alone" (gloss "single (living alone)"), `discussiëren` "have a discussion about" (gloss
  "debate"; "argue" would add a quarrel), `vergoeden` "reimburse the cost of the trip", `langskomen` "drop by our place".
- en tense follows the batches: "is ...ing" for an action now, the simple present for a habit or state; no
  contractions ("do not", "cannot").
- British English as the glosses: neighbour, petrol, sat nav, cross the road, timetable, theme park, Wi-Fi.

## Notes for the second editor
- The pilot rows keep their A1/A2 distractors (the T-482 policy); the card asks to replace only FIT or WEAK ones.
