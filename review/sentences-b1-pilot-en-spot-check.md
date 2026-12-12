# B1 pilot rows (T-563) spot check, en (seed 20261212, drawn from the OK rows of review/sentences-b1-pilot-en-result.csv)

Seed: 20261212 (the draw date, as batches 5 to 7). Drawn 2026-12-12 with `npm run spot-check -- draw --stage sentences --lang en --level B1 --seed 20261212 --from-result review/sentences-b1-pilot-en-result.csv`. The tally (`spot-check -- tally`: en 190 words, 2 errors, about 1.1%, under 2%) asks for 20. Released ids (ADR-019): none, so none of the 20 comes from released rows.
Read the 20 rows; mark a row wrong if the en text does not say what the Dutch sentence says. 0 errors pass; 1 error: read the 30 extension rows too (at most 1 error in 50 passes); 2 or more in the 20 fail.

Initial (20):
- noun-planning: De planning voor volgende week is klaar. | The schedule for next week is ready.
- noun-heup: Mijn heup doet pijn na het fietsen. | My hip hurts after cycling.
- noun-rooster: Op mijn rooster staat elke dag een les. | There is a lesson on my timetable every day.
- noun-abonnement: Ik heb een abonnement op de krant. | I have a subscription to the newspaper.
- noun-creditcard: Kan ik met een creditcard betalen? | Can I pay by credit card?
- verb-plakken: Wij willen de foto op de deur plakken. | We want to stick the photo on the door.
- noun-pretpark: Mijn kinderen willen graag naar het pretpark. | My children really want to go to the theme park.
- adj-begrijpelijk: De tekst is kort en begrijpelijk. | The text is short and understandable.
- adj-zoet: Deze koffie is te zoet voor mij. | This coffee is too sweet for me.
- noun-kleindochter: Mijn kleindochter speelt graag in mijn tuin. | My granddaughter likes playing in my garden.
- noun-regenbui: Op weg naar huis kreeg ik een korte regenbui. | On the way home I was caught in a short rain shower.
- noun-certificaat: Op het certificaat staat mijn naam. | My name is on the certificate.
- noun-elleboog: Hij leunt met zijn elleboog op de tafel. | He leans his elbow on the table.
- noun-wiel: Mijn fiets heeft een kapot wiel. | My bike has a broken wheel.
- noun-deksel: Doe het deksel op de pan. | Put the lid on the pan.
- verb-inpakken: Ik moet vandaag nog mijn koffer inpakken. | I still have to pack my suitcase today.
- verb-inloggen: Ik kan niet op mijn account inloggen. | I cannot log in to my account.
- noun-munt: Ik heb een oude munt in mijn hand. | I have an old coin in my hand.
- verb-aanzetten: Kun je de computer aanzetten? | Can you turn on the computer?
- verb-scheuren: Voorzichtig, je gaat het papier scheuren. | Careful, you are going to tear the paper.

Extension (30, read only after one error in the 20):
- verb-afslaan: Bij het station moet u links afslaan. | At the station you have to turn left.
- noun-zwager: Mijn zwager werkt bij een bank. | My brother-in-law works at a bank.
- verb-doorsturen: Wil je deze brief naar mij doorsturen? | Will you forward this letter to me?
- verb-oversteken: Wij mogen hier de straat niet oversteken. | We are not allowed to cross the road here.
- noun-navigatie: De navigatie wijst de weg naar het station. | The sat nav shows the way to the station.
- noun-kers: In de zomer eet ik graag kersen. | In summer I like to eat cherries.
- noun-mand: Zij legt het brood in de mand. | She is putting the bread in the basket.
- verb-langskomen: Mijn zus wil morgen bij ons langskomen. | My sister wants to drop by our place tomorrow.
- verb-vergoeden: Mijn werkgever wil de reis vergoeden. | My employer wants to reimburse the cost of the trip.
- noun-droogte: Door de droogte is de grond erg droog. | Because of the drought the ground is very dry.
- noun-tent: Wij slapen met vier mensen in een tent. | Four of us sleep in a tent.
- adj-nuttig: Deze les is erg nuttig voor mij. | This lesson is very useful for me.
- adj-onhandig: Mijn broer is erg onhandig. | My brother is very clumsy.
- noun-visum: Mijn visum is nog een jaar geldig. | My visa is valid for another year.
- noun-werkwoord: Dit woord is een werkwoord. | This word is a verb.
- adj-zelfgemaakt: Het brood is zelfgemaakt. | The bread is homemade.
- noun-pannenkoek: Ik bak een pannenkoek met kaas. | I am making a pancake with cheese.
- adj-alleenstaand: Mijn buur is alleenstaand. | My neighbour lives alone.
- noun-glimlach: Hij zegt het met een glimlach. | He says it with a smile.
- noun-spier: Na het zwemmen doet elke spier pijn. | After swimming every muscle hurts.
- adj-oneerlijk: Dat spel is erg oneerlijk. | That game is very unfair.
- noun-verf: Ik koop witte verf voor de kamer. | I am buying white paint for the room.
- adj-schadelijk: Te veel zon is schadelijk voor de huid. | Too much sun is harmful to the skin.
- adj-schuin: De tafel staat schuin. | The table is at an angle.
- adj-rauw: Ik eet geen rauw vlees. | I do not eat raw meat.
- noun-hoofdletter: Een naam begint met een hoofdletter. | A name begins with a capital letter.
- noun-slager: De slager verkoopt vers vlees. | The butcher sells fresh meat.
- verb-bezichtigen: Wij willen volgende week het huis bezichtigen. | We want to view the house next week.
- noun-buitenlander: De buitenlander vraagt de weg naar het station. | The foreigner is asking the way to the station.
- verb-vegen: Ik moet nog de keuken vegen. | I still have to sweep the kitchen.
