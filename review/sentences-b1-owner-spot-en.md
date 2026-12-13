# B1 level spot check, en (T-485, seed 20261213, drawn from all roundtrip-accepted B1 sentences)

Seed: 20261213 (the draw date). Drawn 2026-12-13 with `npm run spot-check -- draw --stage sentences --lang en --level B1 --seed 20261213` (no `--from-result`: the pool is every B1 en sentence text with `review_source: roundtrip`, 1127 rows, after batches 1 to 7 and the pilot rows were imported). The tally (`spot-check -- tally --stage sentences --lang en --level B1`) asks for 20 ("draw"). Released ids (ADR-019): none, so none of the 20 comes from released rows.
Read the 20 rows; mark a row wrong if the en text does not say what the Dutch sentence says. 0 errors pass; 1 error: read the 30 extension rows too (at most 1 error in 50 passes); 2 or more errors stop the en B1 sentence import (ADR-026 rule 6). The result goes to `review/spot-check-tally.csv` as sheet `sentences-b1`.

Initial (20):
- noun-wesp: Een wesp is geel en zwart en kan prikken. | A wasp is yellow and black and can sting.
- noun-browser: Open de website in een andere browser. | Open the website in another browser.
- noun-recessie: Tijdens een recessie verliezen veel mensen hun baan. | During a recession many people lose their jobs.
- noun-sprookje: Mijn moeder leest elke avond een sprookje voor. | My mother reads a fairy tale aloud every evening.
- noun-lidmaatschap: Mijn lidmaatschap van de sportschool kost veel geld. | My gym membership costs a lot of money.
- verb-terugbrengen: Ik moet de lamp terugbrengen naar de winkel. | I have to take the lamp back to the shop.
- noun-kleinzoon: De zoon van mijn zoon is mijn kleinzoon. | My son's son is my grandson.
- noun-uitvinding: Het wiel is een heel oude uitvinding. | The wheel is a very old invention.
- verb-rondlopen: We gaan een uur in het park rondlopen. | We are going to walk around the park for an hour.
- verb-aansteken: Bij het eten wil zij een kaars aansteken. | She wants to light a candle at dinner.
- adj-onacceptabel: Dit gedrag is voor mij onacceptabel. | This behaviour is unacceptable to me.
- noun-dialoog: De twee landen zoeken een open dialoog. | The two countries are seeking an open dialogue.
- verb-kopiëren: Je mag de tekst van een ander niet kopiëren. | You may not copy someone else's text.
- noun-agressie: De winkel accepteert geen agressie van klanten. | The shop does not accept aggression from customers.
- noun-scooter: Met mijn scooter ben ik snel in de stad. | With my scooter I am in town quickly.
- noun-beeldscherm: Deze film is mooier op een groot beeldscherm. | This film is nicer on a big screen.
- noun-musical: De musical heeft veel mooie liederen. | The musical has many beautiful songs.
- noun-leugenaar: Hij liegt vaak, hij is een leugenaar. | He often lies, he is a liar.
- verb-beleggen: Hij wil zijn geld slim beleggen. | He wants to invest his money wisely.
- verb-aarzelen: Hij aarzelt even voor hij antwoordt. | He hesitates for a moment before he answers.

Extension (30, after one error):
- noun-ontspanning: Voor ontspanning ga ik graag zwemmen. | For relaxation I like to go swimming.
- noun-zoekmachine: Met een zoekmachine vind je snel informatie. | With a search engine you find information quickly.
- noun-hogeschool: Mijn zus studeert aan een hogeschool in het noorden. | My sister studies at a university of applied sciences in the north.
- noun-suggestie: Heb jij een suggestie voor een leuk cadeau? | Do you have a suggestion for a nice present?
- adj-onzichtbaar: Lucht is onzichtbaar, maar je kunt het voelen. | Air is invisible, but you can feel it.
- noun-psychologie: Psychologie gaat over hoe mensen denken en voelen. | Psychology is about how people think and feel.
- noun-bonus: Van mijn bonus koop ik een nieuwe fiets. | I am buying a new bike with my bonus.
- noun-voorziening: Een bibliotheek is een belangrijke voorziening in de wijk. | A library is an important facility in the neighbourhood.
- noun-bezorger: De bezorger brengt het pakket naar mijn huis. | The delivery person brings the parcel to my house.
- noun-hoofdkantoor: Het hoofdkantoor van het bedrijf staat in de stad. | The company's head office is in the city.
- verb-adverteren: Wij adverteren elke week in de krant. | We advertise in the newspaper every week.
- adj-tweetalig: Onze dochter groeit tweetalig op. | Our daughter is growing up bilingual.
- adj-voordelig: In deze winkel zijn de prijzen voordelig. | In this shop the prices are good value.
- noun-waardering: Hij krijgt veel waardering van zijn baas. | He gets a lot of appreciation from his boss.
- noun-volger: Zij heeft een nieuwe volger op haar account. | She has a new follower on her account.
- verb-exporteren: De boer wil zijn kaas naar het buitenland exporteren. | The farmer wants to export his cheese abroad.
- adj-geliefd: Deze leraar is erg geliefd bij de leerlingen. | This teacher is much loved by the pupils.
- noun-antibioticum: De arts geeft mij een antibioticum voor mijn keel. | The doctor gives me an antibiotic for my throat.
- verb-kletsen: We zitten in het café te kletsen. | We are sitting in the café chatting.
- noun-instructie: Lees de instructie voor het apparaat goed. | Read the instructions for the device carefully.
- noun-matras: Ik slaap slecht op dit harde matras. | I sleep badly on this hard mattress.
- noun-hittegolf: Tijdens de hittegolf was het elke dag erg warm. | During the heatwave it was very warm every day.
- noun-woonruimte: De woonruimte is te klein voor ons. | The living space is too small for us.
- verb-activeren: Je moet de nieuwe kaart activeren voor je betaalt. | You have to activate the new card before you pay.
- noun-telefoontje: Ik wacht op een telefoontje van de arts. | I am waiting for a phone call from the doctor.
- verb-bijhouden: Hij wil zijn gewicht elke week bijhouden. | He wants to keep track of his weight every week.
- noun-woningbouw: De woningbouw in onze stad groeit snel. | Housing construction in our city is growing fast.
- adj-houdbaar: Deze melk is tot volgende week houdbaar. | This milk keeps until next week.
- noun-verpleeghuis: Mijn oma woont nu in een verpleeghuis. | My grandma now lives in a nursing home.
- verb-glijden: Op het ijs glijden de kinderen heel snel. | The children slide very fast on the ice.
