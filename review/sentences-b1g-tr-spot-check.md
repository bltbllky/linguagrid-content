# B1 batch 7 spot check, tr (seed 20261212, drawn from the OK rows of review/sentences-b1g-tr-result.csv)

Seed: 20261212 (the draw date, as batches 5 and 6). Drawn 2026-12-12 with `npm run spot-check -- draw --stage sentences --lang tr --level B1 --seed 20261212 --from-result review/sentences-b1g-tr-result.csv`. The tally (`spot-check -- tally`) asks for 20 ("draw"). Released ids (ADR-019): none, so none of the 20 comes from released rows.
Read the 20 rows; mark a row wrong if the tr text does not say what the Dutch sentence says. 0 errors pass; 1 error: read the 30 extension rows too (at most 1 error in 50 passes); 2 or more in the 20 fail.

Initial (20):
- verb-neerleggen: Je kunt je jas hier neerleggen. | Ceketini buraya bırakabilirsin.
- verb-tillen: Deze doos is te zwaar om te tillen. | Bu kutu kaldırmak için çok ağır.
- adj-drastisch: Hij wil zijn leven drastisch veranderen. | Hayatını radikal biçimde değiştirmek istiyor.
- noun-fictie: Deze film is fictie, het is niet echt gebeurd. | Bu film kurgu, gerçekten yaşanmadı.
- adj-onzichtbaar: Lucht is onzichtbaar, maar je kunt het voelen. | Hava görünmezdir ama onu hissedebilirsin.
- adj-ongelooflijk: Het is ongelooflijk hoe snel kinderen groeien. | Çocukların ne kadar hızlı büyüdüğü inanılmaz.
- adj-fris: Na de regen is de lucht buiten heel fris. | Yağmurdan sonra dışarıda hava çok temiz.
- verb-tegenkomen: In de supermarkt kunt u vaak buren tegenkomen. | Süpermarkette sık sık komşulara rastlayabilirsiniz.
- adj-ongeschikt: Deze film is ongeschikt voor kinderen. | Bu film çocuklar için uygun değil.
- verb-gillen: De kinderen gillen van plezier in het zwembad. | Çocuklar havuzda sevinçten çığlık atıyor.
- adj-verzorgd: Zij ziet er altijd verzorgd uit. | Her zaman bakımlı görünüyor.
- verb-overwinnen: Hij wil zijn angst voor water overwinnen. | Su korkusunu yenmek istiyor.
- adj-eindeloos: De rij bij de kassa was eindeloos. | Kasadaki kuyruk bitmek bilmiyordu.
- verb-uitlenen: Wil jij mij je fiets uitlenen? | Bisikletini bana ödünç verir misin?
- adj-consequent: Ouders moeten consequent zijn met regels. | Anne babalar kurallar konusunda tutarlı olmalı.
- adj-permanent: Hij krijgt een permanent contract bij het bedrijf. | Şirketten kalıcı bir sözleşme alıyor.
- adj-zinvol: Ik vind dit werk heel zinvol. | Bu işi çok anlamlı buluyorum.
- noun-poster: Er hangt een grote poster aan de muur. | Duvarda büyük bir poster asılı.
- verb-uitzetten: Wil jij de radio even uitzetten? | Radyoyu biraz kapatır mısın?
- verb-losmaken: Wil jij deze knoop voor mij losmaken? | Bu düğümü benim için çözer misin?

Extension (30, after one error):
- adj-waardeloos: Mijn oude telefoon is nu waardeloos. | Eski telefonum artık değersiz.
- adj-netjes: Zijn kamer is altijd netjes opgeruimd. | Odası her zaman derli toplu.
- verb-uitzoeken: Ik ga uitzoeken hoe deze machine werkt. | Bu makinenin nasıl çalıştığını araştırıp bulacağım.
- adj-compact: Deze camera is klein en compact. | Bu fotoğraf makinesi küçük ve kompakt.
- adj-privé: Mijn dagboek is privé, lees het niet. | Günlüğüm özel, okuma.
- adj-glad: Pas op, de weg is glad door het ijs. | Dikkat, buz yüzünden yol kaygan.
- adj-elegant: Haar nieuwe jurk is heel elegant. | Yeni elbisesi çok zarif.
- adj-grof: Het zand op dit strand is grof. | Bu plajdaki kum iri taneli.
- verb-tikken: Hij tikt op het raam om ons te roepen. | Bizi çağırmak için cama hafifçe vuruyor.
- verb-struikelen: Hij struikelt over een steen en valt. | Bir taşa takılıp tökezliyor ve düşüyor.
- verb-zwaaien: Bij het afscheid zwaait zij met haar hand. | Vedalaşırken elini sallıyor.
- verb-onderbreken: Je mag de leraar niet onderbreken. | Öğretmenin sözünü kesmemelisin.
- adj-buitengewoon: Zij zingt buitengewoon mooi. | Olağanüstü güzel şarkı söylüyor.
- adj-schaars: In de zomer is water hier schaars. | Yazın burada su kıt.
- adj-vaag: Zijn antwoord was erg vaag. | Cevabı çok belirsizdi.
- adj-schattig: Die kleine baby is heel schattig. | O küçük bebek çok şirin.
- verb-weglopen: Doe de deur dicht, anders kan de hond weglopen. | Kapıyı kapat, yoksa köpek kaçıp gidebilir.
- adj-verborgen: De sleutel ligt verborgen onder een steen. | Anahtar bir taşın altında gizli.
- verb-schoppen: Hij schopt de bal in het doel. | Topu kaleye tekmeliyor.
- adj-overdreven: Zijn reactie op het nieuws was overdreven. | Habere tepkisi abartılıydı.
- verb-meevallen: Ik hoop dat de toets zal meevallen. | Umarım sınav beklediğimden iyi geçer.
- noun-atletiek: Mijn zus doet aan atletiek en loopt heel snel. | Kız kardeşim atletizm yapıyor ve çok hızlı koşuyor.
- adj-neutraal: Een journalist moet altijd neutraal blijven. | Bir gazeteci her zaman tarafsız kalmalı.
- verb-aarzelen: Hij aarzelt even voor hij antwoordt. | Cevap vermeden önce bir an tereddüt ediyor.
- verb-verkleinen: Ik wil de foto op mijn telefoon verkleinen. | Telefonumdaki fotoğrafı küçültmek istiyorum.
- verb-afpakken: Mijn broer wil altijd mijn speelgoed afpakken. | Kardeşim hep oyuncaklarımı elimden almak istiyor.
- verb-spoelen: Je moet de groente goed spoelen. | Sebzeleri iyice durulaman gerekiyor.
- verb-uitkiezen: In de winkel mag jij een cadeau uitkiezen. | Mağazada bir hediye seçebilirsin.
- verb-knikken: Zij zegt geen woord, maar knikt ja. | Hiç konuşmuyor ama evet anlamında başını sallıyor.
- verb-opzoeken: Ik moet dit woord opzoeken in het woordenboek. | Bu kelimeye sözlükte bakmam gerekiyor.
