# B1 pilot rows (T-563) spot check, tr (seed 20261212, drawn from the OK rows of review/sentences-b1-pilot-tr-result.csv)

Seed: 20261212 (the draw date, as batches 5 to 7). Drawn 2026-12-12 with `npm run spot-check -- draw --stage sentences --lang tr --level B1 --seed 20261212 --from-result review/sentences-b1-pilot-tr-result.csv`. The tally (`spot-check -- tally`: tr 190 words, 2 errors, about 1.1%, under 2%) asks for 20. Released ids (ADR-019): none, so none of the 20 comes from released rows.
Read the 20 rows; mark a row wrong if the tr text does not say what the Dutch sentence says. 0 errors pass; 1 error: read the 30 extension rows too (at most 1 error in 50 passes); 2 or more in the 20 fail.

Initial (20):
- noun-navigatie: De navigatie wijst de weg naar het station. | Navigasyon istasyonun yolunu gösteriyor.
- noun-heup: Mijn heup doet pijn na het fietsen. | Bisiklete bindikten sonra kalçam ağrıyor.
- noun-pretpark: Mijn kinderen willen graag naar het pretpark. | Çocuklarım eğlence parkına gitmeyi çok istiyor.
- noun-carnaval: Wij vieren carnaval met de familie. | Karnavalı ailecek kutluyoruz.
- noun-toespraak: Zij houdt een korte toespraak voor haar vriend. | Arkadaşı için kısa bir konuşma yapıyor.
- verb-scheuren: Voorzichtig, je gaat het papier scheuren. | Dikkat, kâğıdı yırtacaksın.
- verb-afrekenen: Ik wil in de winkel afrekenen. | Mağazada ödeme yapmak istiyorum.
- adj-begrijpelijk: De tekst is kort en begrijpelijk. | Metin kısa ve anlaşılır.
- adj-zoet: Deze koffie is te zoet voor mij. | Bu kahve benim için fazla tatlı.
- noun-zwager: Mijn zwager werkt bij een bank. | Eniştem bir bankada çalışıyor.
- noun-regenbui: Op weg naar huis kreeg ik een korte regenbui. | Eve giderken kısa bir sağanağa yakalandım.
- noun-werkwoord: Dit woord is een werkwoord. | Bu kelime bir fiil.
- noun-elleboog: Hij leunt met zijn elleboog op de tafel. | Dirseğini masaya dayıyor.
- noun-visum: Mijn visum is nog een jaar geldig. | Vizem bir yıl daha geçerli.
- noun-tarief: Het tarief voor de trein is hoog. | Tren ücreti yüksek.
- verb-aanzetten: Kun je de computer aanzetten? | Bilgisayarı açabilir misin?
- verb-instappen: Wij moeten nu in de trein instappen. | Şimdi trene binmemiz gerekiyor.
- noun-creditcard: Kan ik met een creditcard betalen? | Kredi kartıyla ödeyebilir miyim?
- verb-verven: Wij gaan dit weekend de kamer verven. | Bu hafta sonu odayı boyayacağız.
- verb-inpakken: Ik moet vandaag nog mijn koffer inpakken. | Bugün bavulumu toplamam gerekiyor.

Extension (30, read only after one error in the 20):
- verb-tanken: Ik moet vandaag nog benzine tanken. | Bugün benzin almam gerekiyor.
- noun-buitenlander: De buitenlander vraagt de weg naar het station. | O yabancı istasyonun yolunu soruyor.
- verb-inloggen: Ik kan niet op mijn account inloggen. | Hesabıma giriş yapamıyorum.
- verb-afslaan: Bij het station moet u links afslaan. | İstasyonda sola dönmeniz gerekiyor.
- noun-presentatie: Ik maak een presentatie met de computer. | Bilgisayarda bir sunum hazırlıyorum.
- noun-kers: In de zomer eet ik graag kersen. | Yazın kiraz yemeyi severim.
- noun-mand: Zij legt het brood in de mand. | Ekmeği sepete koyuyor.
- verb-samenwonen: Mijn zus wil graag met haar vriend samenwonen. | Kız kardeşim erkek arkadaşıyla birlikte yaşamak istiyor.
- verb-doorsturen: Wil je deze brief naar mij doorsturen? | Bu mektubu bana iletir misin?
- noun-droogte: Door de droogte is de grond erg droog. | Kuraklık yüzünden toprak çok kuru.
- noun-tent: Wij slapen met vier mensen in een tent. | Dört kişi bir çadırda uyuyoruz.
- adj-nuttig: Deze les is erg nuttig voor mij. | Bu ders benim için çok yararlı.
- adj-onhandig: Mijn broer is erg onhandig. | Erkek kardeşim çok beceriksiz.
- noun-rooster: Op mijn rooster staat elke dag een les. | Ders programımda her gün bir ders var.
- noun-zonnepaneel: Wij hebben een zonnepaneel op ons dak. | Çatımızda bir güneş paneli var.
- adj-zelfgemaakt: Het brood is zelfgemaakt. | Ekmek ev yapımı.
- noun-pannenkoek: Ik bak een pannenkoek met kaas. | Peynirli bir krep yapıyorum.
- adj-alleenstaand: Mijn buur is alleenstaand. | Komşum yalnız yaşıyor.
- noun-glimlach: Hij zegt het met een glimlach. | Bunu gülümseyerek söylüyor.
- noun-spier: Na het zwemmen doet elke spier pijn. | Yüzdükten sonra bütün kaslarım ağrıyor.
- adj-oneerlijk: Dat spel is erg oneerlijk. | O oyun hiç adil değil.
- noun-redacteur: De redacteur leest de krant. | Editör gazeteyi okuyor.
- adj-schadelijk: Te veel zon is schadelijk voor de huid. | Fazla güneş cilde zararlı.
- adj-schuin: De tafel staat schuin. | Masa eğik duruyor.
- adj-rauw: Ik eet geen rauw vlees. | Çiğ et yemem.
- noun-hoofdletter: Een naam begint met een hoofdletter. | Bir isim büyük harfle başlar.
- noun-slager: De slager verkoopt vers vlees. | Kasap taze et satıyor.
- verb-bezichtigen: Wij willen volgende week het huis bezichtigen. | Gelecek hafta evi gezip görmek istiyoruz.
- noun-activist: De activist praat over de toekomst. | Aktivist gelecek hakkında konuşuyor.
- verb-lekken: De fles begint te lekken. | Şişe sızdırmaya başlıyor.
