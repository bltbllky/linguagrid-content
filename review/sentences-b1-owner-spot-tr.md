# B1 level spot check, tr (T-485, seed 20261213, drawn from all roundtrip-accepted B1 sentences)

Seed: 20261213 (the draw date). Drawn 2026-12-13 with `npm run spot-check -- draw --stage sentences --lang tr --level B1 --seed 20261213` (no `--from-result`: the pool is every B1 tr sentence text with `review_source: roundtrip`, 1105 rows, after batches 1 to 7 and the pilot rows were imported). The tally (`spot-check -- tally --stage sentences --lang tr --level B1`) asks for 20 ("draw"). Released ids (ADR-019): none, so none of the 20 comes from released rows.
Read the 20 rows; mark a row wrong if the tr text does not say what the Dutch sentence says. 0 errors pass; 1 error: read the 30 extension rows too (at most 1 error in 50 passes); 2 or more errors stop the tr B1 sentence import (ADR-026 rule 6). The result goes to `review/spot-check-tally.csv` as sheet `sentences-b1`.

Initial (20):
- noun-godsdienst: Elke godsdienst heeft eigen feesten en regels. | Her dinin kendi bayramları ve kuralları vardır.
- verb-vastmaken: Je moet je fiets met een slot vastmaken. | Bisikletini bir kilitle sabitlemen gerekiyor.
- noun-stilte: Na zijn vraag was er een lange stilte. | Sorusundan sonra uzun bir sessizlik oldu.
- verb-voorlezen: Papa wil de kinderen een verhaal voorlezen. | Babam çocuklara yüksek sesle bir hikâye okumak istiyor.
- noun-voedselbank: Elke week haalt zij eten bij de voedselbank. | Her hafta gıda bankasından yiyecek alıyor.
- noun-campus: Op de campus staan veel gebouwen en een bibliotheek. | Kampüste birçok bina ve bir kütüphane var.
- adj-naïef: Zij gelooft elk verhaal, zij is erg naïef. | Her hikâyeye inanıyor, çok saf.
- verb-terugbrengen: Ik moet de lamp terugbrengen naar de winkel. | Lambayı mağazaya geri götürmem gerekiyor.
- verb-kletsen: We zitten in het café te kletsen. | Kafede oturup sohbet ediyoruz.
- noun-wachtrij: Bij de kassa staat een lange wachtrij. | Kasada uzun bir kuyruk var.
- noun-garantie: Deze telefoon heeft twee jaar garantie. | Bu telefonun iki yıl garantisi var.
- noun-hygiëne: Goede hygiëne is belangrijk in een ziekenhuis. | Hastanede iyi hijyen önemlidir.
- noun-expertise: Zij heeft veel expertise met geld. | Paraya dair çok uzmanlığı var.
- adj-doordeweeks: Doordeweeks ga ik vroeg naar bed. | Hafta içi erken yatarım.
- adj-dringend: De patiënt heeft dringend hulp nodig. | Hastanın acilen yardıma ihtiyacı var.
- noun-bewustzijn: Na een uur kwam hij weer bij bewustzijn. | Bir saat sonra bilinci yeniden yerine geldi.
- adj-dapper: Het was dapper om de hond te redden. | Köpeği kurtarmak cesurcaydı.
- noun-beterschap: Ik wens je veel beterschap met je been. | Bacağın için çok geçmiş olsun.
- noun-minderheid: Een minderheid van de inwoners is tegen het plan. | Sakinlerin bir azınlığı plana karşı.
- verb-ruilen: Deze broek is te klein, kan ik hem ruilen? | Bu pantolon çok küçük, değiştirebilir miyim?

Extension (30, after one error):
- verb-afdrukken: Ik wil dit document afdrukken op papier. | Bu belgeyi kâğıda yazdırmak istiyorum.
- noun-werkwijze: Haar werkwijze is snel en erg duidelijk. | Çalışma yöntemi hızlı ve çok net.
- noun-wand: De wand tussen de twee kamers is dun. | İki oda arasındaki duvar ince.
- adj-stabiel: De prijs van het brood blijft al jaren stabiel. | Ekmeğin fiyatı yıllardır sabit kalıyor.
- noun-struik: Deze struik krijgt in de lente witte bloemen. | Bu çalı ilkbaharda beyaz çiçekler açıyor.
- verb-afraden: Ik zou je die oude auto afraden. | O eski arabayı almanı tavsiye etmem.
- noun-reservering: Ik heb een reservering voor twee personen. | İki kişilik bir rezervasyonum var.
- noun-rondleiding: De gids geeft ons een rondleiding door het museum. | Rehber bize müzeyi gezdiriyor.
- verb-overmaken: Ik wil het geld naar mijn zus overmaken. | Parayı kız kardeşime havale etmek istiyorum.
- verb-exporteren: De boer wil zijn kaas naar het buitenland exporteren. | Çiftçi peynirini yurt dışına ihraç etmek istiyor.
- adj-dramatisch: Hij doet altijd erg dramatisch over kleine problemen. | Küçük sorunlar konusunda hep çok dramatik davranıyor.
- noun-tijdperk: Wij leven in het tijdperk van de computer. | Bilgisayar çağında yaşıyoruz.
- verb-samenwonen: Mijn zus wil graag met haar vriend samenwonen. | Kız kardeşim erkek arkadaşıyla birlikte yaşamak istiyor.
- noun-vrijgezel: Mijn broer is nog vrijgezel, hij heeft geen vriendin. | Erkek kardeşim hâlâ bekâr, kız arkadaşı yok.
- adj-schokkend: Het nieuws over de brand was schokkend. | Yangınla ilgili haber şok ediciydi.
- noun-zeespiegel: Ons dorp ligt twee meter onder de zeespiegel. | Köyümüz deniz seviyesinin iki metre altında.
- noun-bijstand: De bijstand is voor mensen zonder werk. | Sosyal yardım işi olmayan insanlar içindir.
- noun-ambulance: De ambulance rijdt snel naar het ziekenhuis. | Ambulans hızla hastaneye gidiyor.
- verb-oogsten: In de herfst oogsten de boeren hun appels. | Sonbaharda çiftçiler elmalarını hasat ediyor.
- noun-detailhandel: In de detailhandel werk je vaak op zaterdag. | Perakendede çoğu zaman cumartesi günleri çalışırsın.
- verb-fotograferen: Hij wil de vogels in het park fotograferen. | Parktaki kuşların fotoğrafını çekmek istiyor.
- noun-toiletpapier: In de badkamer is geen toiletpapier meer. | Banyoda hiç tuvalet kâğıdı kalmadı.
- noun-puzzel: Op zondag maakt opa een puzzel in de krant. | Dedem pazar günleri gazetedeki bulmacayı çözüyor.
- adj-eindeloos: De rij bij de kassa was eindeloos. | Kasadaki kuyruk bitmek bilmiyordu.
- noun-correctie: De leraar schrijft elke correctie met rode pen. | Öğretmen her düzeltmeyi kırmızı kalemle yazıyor.
- noun-rubriek: Ik lees in de krant altijd de rubriek sport. | Gazetede her zaman spor bölümünü okuyorum.
- adj-steil: Deze berg is te steil voor mijn fiets. | Bu tepe bisikletim için fazla dik.
- verb-vertragen: De sneeuw kan het verkeer vertragen. | Kar trafiği yavaşlatabilir.
- verb-inleveren: Je moet de opdracht voor vrijdag inleveren. | Ödevi cumadan önce teslim etmelisin.
- adj-vlot: De reis met de trein ging heel vlot. | Trenle yolculuk çok sorunsuz geçti.
