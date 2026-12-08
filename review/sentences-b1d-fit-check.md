# T-483d — independent fit check (B1 batch 4, 150 rows)

Date 2026-12-08. Second reader (content-editor, did not write the rows). All 150 rows read in their sentence frame (450 distractors) with the Dutch sentence, the en text and the level, part of speech, article and field of every distractor. FIT = the sentence is sensible with the distractor; WEAK = it half fits: a likely second reading, a natural phrase that only one other word excludes, a same-kind word a learner could defend, or grammar that gives the answer away; OK = neither. Same method and shape as `review/sentences-b1c-fit-check.md`; for same-kind words the standard is batch 2's (a same-kind word that a learner could defend is WEAK).

| Result | Distractors |
|---|---|
| FIT | 2 |
| WEAK | 21 |
| OK | 427 |
| Wrong level, part of speech or article | 0 (all 450 distractors are B1, of the target's part of speech, and noun distractors keep the target's article; checked by script against `data/words*.json` and `data/annotations.json`) |
| Sentences changed | 0 |
| Translations changed | 0 |
| `cloze: false` added | 0 (every frame had a clean set after replacement; three rows are listed as candidates below) |

All 23 FIT and WEAK distractors were replaced (20 rows changed, distractors only). No word is over 7 uses over the 684 B1 rows (script); this check brought no word to 7 (`rugzak` went to 6). `sentence-check` passes 684 of 684, `validate --stage sentences` is valid, `reviewed` stays `false`. No pilot or batch 1 to 3 row was touched (the first 534 rows are equal to `origin/content/T-483c-b1-batch3`).

FIT (2): `noun-overstroming` helling ("Door de helling staat onze straat onder water": a street at the foot of a slope floods; a sensible sentence); `noun-omweg` bumper ("Door het ongeluk moeten wij een bumper maken": "maken" also means "to repair", and a bumper is what one repairs after an accident).

WEAK (21):
- A likely second reading (9): `noun-omweg` truck, brommer (the same "maken" = repair reading, with a vehicle); `noun-stikstof` neerslag ("Planten gebruiken neerslag uit de grond om te groeien": plants do take rain water from the soil); `noun-koopkracht` leverancier (a supplier is a company, and a company can "kleiner worden" through high prices; the two people in the row cannot); `verb-klikken` googelen ("googelen op ..." is the normal phrase for the search term: google for "the green button"); `verb-herstarten` googelen ("moet je hem googelen": the usual advice for a frozen computer, with "hem" read loosely); `noun-database` chip (names stored in a chip); `noun-wifi` koptelefoon (a device one connects to; a pairing code is a password to a learner); `noun-scooter` afrit ("Met mijn afrit ben ik snel in de stad": my motorway exit gets me into town fast).
- A natural phrase that one word excludes (3): `noun-neerslag` bewolking (a forecast word: "Morgen ... veel bewolking in het land" is normal, only "valt" bars it); `noun-zeespiegel` bewolking ("ligt onder de bewolking" is normal, only "twee meter" bars it); `verb-verspillen` recyclen ("Je moet geen eten recyclen" is a clause one can say; only the second clause excludes it).
- A same-kind word a learner could defend (5): `noun-windmolen` kerncentrale ("maakt stroom" is true of it; only "van de wind" excludes it); `noun-wesp` vlinder (yellow and black butterflies exist; only "kan prikken" excludes it); `noun-teek` tijger (an animal in an animal slot: a small tiger on my leg is odd but possible); `noun-aardbeving` waterval (the ground does tremble at a large waterfall); `verb-activeren` herstarten (a neighbouring device action; "restart the card" reads as "activate it again").
- A loose causal claim in a "Door de ..." frame (2): `noun-bewolking` stikstof (air pollution that hides the sun), vorst (a weather state; batch 2 pattern 2).
- Bare count noun in a mass slot (1): `noun-drinkwater` natuurgebied ("schoon natuurgebied" without an article; `weiland` and `platteland` can stand bare).
- A route that "brings" (1): `noun-veerboot` omweg ("De omweg brengt ons over zee naar het eiland": a way can bring one somewhere).

Replacements (old to new), all B1, same part of speech and article; same field except the two marked:

| word_id | replaced | new |
|---|---|---|
| noun-koopkracht | leverancier | zakenman |
| noun-windmolen | kerncentrale | oever |
| noun-teek | tijger | woestijn |
| noun-overstroming | helling | struik |
| noun-neerslag | bewolking | duurzaamheid |
| noun-stikstof | neerslag | geur |
| noun-aardbeving | waterval | voorspelling |
| noun-zeespiegel | bewolking | opwarming |
| noun-drinkwater | natuurgebied | graan (food-cooking; the environment field has five het-nouns, the target, two in the row and `zonnepaneel`, a count noun) |
| verb-verspillen | recyclen | remmen (traffic-travel; of the environment verbs four are at the cap and the others make a normal clause with "geen eten": `bevriezen`, `verbruiken`, `hergebruiken`, `inzamelen`, `afkoelen`, `vervuilen`) |
| noun-bewolking | vorst, stikstof | streek, mier |
| noun-wesp | vlinder | beer |
| noun-scooter | afrit | laadpaal |
| noun-veerboot | omweg | rugzak |
| noun-omweg | truck, brommer, bumper | voetganger, botsing, accommodatie |
| verb-klikken | googelen | streamen |
| verb-activeren | herstarten | inloggen |
| noun-database | chip | storing |
| verb-herstarten | googelen | uitvinden |
| noun-wifi | koptelefoon | filter |

Borrowed distractors are now 17 in 11 rows (the writer's 15 plus these 2; `verb-verspillen` now has two traffic verbs beside `zaaien`).

`cloze: false` candidates (not set; the owner may prefer it to a borrowed set): `adj-winstgevend`, `adj-draadloos`, `adj-virtueel`. All three are clean as written but easy: `adj-winstgevend` has three money adjectives (`contant`, `netto`, `bruto`) because the field's only other adjective, `innovatief`, fits ("Dit bedrijf is innovatief en verdient veel geld"); `adj-draadloos` and `adj-virtueel` each have the field's one other adjective and two borrowed ones that cannot describe a headphone or a museum. 3 rows is 2.0% of the batch. No other row needs it.

`noun-filter` ("Met deze filter zie je alleen goedkope hotels", stored `de`): the row is safe as written. "deze" agrees with the stored article, the three distractors are de-nouns, so the article gives nothing away, and none fits. Both articles are standard; Team Taaladvies says `de filter` is the usual choice in Belgium and `het filter` in the Netherlands, and asks only for consistency. For the owner (an article question, not decided here): if the stored article becomes `het`, the sentence must read "Met dit filter ..." and the three distractors must become het-nouns (`account`, `wachtwoord`, `computerspel` do not fit the frame).

The writer's flagged patterns, as read:
1. Same-kind distractors against a stated fact (15 rows). Fixed above: `noun-windmolen` kerncentrale, `noun-wesp` vlinder, `noun-aardbeving` waterval. OK and left: `noun-orkaan` (aardbeving, hittegolf, droogte: "is een storm met heel harde wind" is false of each by its own meaning; `regenbui` would have been WEAK and is not in the row); `noun-tijger` (geit, mier, duif: none eats meat, two are not big; `beer` would be FIT and is not in the row); `noun-geit` (duif, teek, mier give no milk); `noun-mier` (beer, tijger, geit are not "heel klein"); `noun-vlinder` and `noun-duif` (the verb "vliegt" excludes inside the clause); `noun-helikopter` (truck, veerboot, brommer: "vliegt laag boven de stad" has no road reading); `noun-schildpad`; `noun-hittegolf` and `noun-vorst` (each other: a contradiction by the word's own meaning, as batch 3's `noun-welvaart` recessie); `noun-overstroming` droogte (the same); `noun-duurzaamheid` and `noun-vervuiling` (each other, definition frames). The rule used: the excluding fact is the core meaning of the distractor (what the animal, vehicle or weather is), not a class a learner need not know. These are the hardest questions of the batch.
2. "Door de ..." and "Tijdens de ..." frames (8 rows): `noun-overstroming` helling (FIT) and `noun-bewolking` vorst, stikstof are fixed above. `noun-vorst`, `noun-opwarming` ("van de aarde" excludes), `noun-botsing`, `noun-drukte` ("op de weg"), `noun-storing`, `noun-hittegolf` are OK: objects, animals, people and one opposite. `noun-omweg` ("Door het ongeluk moeten wij een ... maken") is the frame that failed, through "maken".
3. Verbs: OK except the four fixed above. `verb-zaaien` (verbruiken, vervuilen, verspillen: no one is told to waste or pollute flowers in spring; `oogsten`, `inzamelen`, `hergebruiken` would be worse); `verb-inzamelen` (old paper is not frozen, cooled or polluted "in de buurt"); `verb-leasen` (oversteken, opstijgen, instappen take no "een auto" object; `inhalen` would fit and is not in the row); `verb-opstijgen` (overnachten, leasen, verdwalen: a plane does not plan to get lost "over tien minuten"; `tanken` would be FIT and is not in the row); `verb-opstarten` and `verb-crashen` (transitive verbs without an object and with a laptop as subject; `vastlopen`, `herstarten` are not in the rows); `verb-recyclen` ("tot nieuwe flessen" excludes); `verb-laden` (klikken: a website does not click); `verb-oogsten` (vervuilen, recyclen, hergebruiken with "hun appels": odd enough to keep, and the frame has no better verbs in the field).
4. Bare mass-noun slots (7 rows): OK after the fixes in `noun-neerslag` and `noun-stikstof`; all distractors can stand bare. `noun-voorrang` drukte ("heeft hier drukte") is not a phrase.
5. A thing in a person, place or vehicle slot (easy, not a FIT): OK. `noun-koopkracht` is the reverse case (people in a thing slot) and had the one company word.
6. Small het pools: `noun-toetsenbord`, `noun-wachtwoord`, `noun-beeldscherm` are OK (`beeldscherm` is not in `noun-toetsenbord`, where a touch screen would fit); `noun-drinkwater` is fixed above.

Checked and left: `noun-weiland` drinkwater ("De paarden staan in het drinkwater"); `noun-apparatuur` zoekmachine, hacker ("De zoekmachine in dit ziekenhuis is erg duur"; every device noun of the field would fit, these do not); `noun-uitstoot` neerslag; `noun-warmte` modder; `noun-bedrijfstak` kostprijs; `noun-motorfiets` plattegrond; `noun-rijstrook` landing; `noun-caravan` veerboot; `noun-beveiliging` uitvinding; `noun-wifi` handleiding; `verb-downloaden` afdrukken; `verb-aanmaken` afdrukken; `noun-database` router; `noun-vervuiling` stikstof (plastic is not nitrogen); `adj-draadloos` virtueel. None of these gives a sensible sentence.

Patterns for the next batches:
1. "maken" means "to repair": never give a "... maken" frame vehicles, parts or devices as distractors. "brengt ons" takes routes as well as vehicles.
2. "Door de ..." also takes places and landscape (a slope, a container in the way); "Met mijn ..." takes anything one carries or uses. Read each distractor as a cause or a tool, not only as an event.
3. `googelen` fits "op ..." and any "hem/het" object; `bewolking` fits most weather frames; `neerslag` is water. Animals in an animal slot fit by size words alone ("kleine"): let a verb or a body fact exclude them.
4. A second clause after a comma still does not exclude (`verb-verspillen`, batch 2 pattern 1).
5. Small pools: environment-nature has 5 het-nouns, 1 adjective and 12 verbs (4 at the cap); technology-internet 2 adjectives and 5 het-nouns; economy-business 2 adjectives. At 7 after this check, from this batch's fields: `bloeien`, `zaaien`, `oogsten`, `smelten`, `bewolkt`, `helm`, `oplader`. At 6: `kabel`, `microfoon`, `accu`, `stekker`, `printer`, `opladen`, `geit`, `gordel`, `zitplaats`, `veerboot`, `luchtvaart`, `rugzak`, `kostprijs`, `recessie`, `schriftelijk`; `neerslag` dropped to 5. Unused so far and free for batch 5: `innovatie`, `import`, `innovatief`, `aanbieder`, `winstgevend`, `botsen`, `motorfiets`, `inhalen`, `mobiliteit`, `stadscentrum`, `afslaan`, `camper`, `tankstation`, `navigatie`, `apparatuur`, `downloaden`, `laden`, `activeren`, `beveiliging`, `beveiligen`, `tablet`, `programmeren`, `elektronica`, `doorsturen`, `wifi`, `scannen`, `uploaden`.
6. Time: about 30 minutes for 150 rows (read plus 20 row edits).

Blind sheets: `review/sentences-b1d-{tr,en}-blind-{nl,pivot}.csv` (150 rows each) were exported after this check with `npm run export-review -- --stage sentences B1` and filtered to the batch ids, as `review/sentences-b1a-README.md` says; reader instructions and commands are in `review/sentences-b1d-README.md`. The export writes the whole B1 level (684 rows) as `sentences-b1-*.csv`, so the filter and rename are a separate step each batch.
