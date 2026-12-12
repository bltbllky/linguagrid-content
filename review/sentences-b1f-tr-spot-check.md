# B1 batch 6 spot check, tr (seed 20261211, drawn from the OK rows of review/sentences-b1f-tr-result.csv)

Seed: 20261211 (the draw date, as batch 5). Drawn 2026-12-11 with `npm run spot-check -- draw --stage sentences --lang tr --level B1 --seed 20261211 --from-result review/sentences-b1f-tr-result.csv`. The tally (`spot-check -- tally`) asks for 20 ("draw"). Released ids (ADR-019): none, so none of the 20 comes from released rows.
Read the 20 rows; mark a row wrong if the tr text does not say what the Dutch sentence says. 0 errors pass; 1 error: read the 30 extension rows too (at most 1 error in 50 passes); 2 or more in the 20 fail.

Initial (20):
- adj-naïef: Zij gelooft elk verhaal, zij is erg naïef. | Her hikâyeye inanıyor, çok saf.
- noun-taalgebruik: Let op je taalgebruik bij je oma. | Büyükannenin yanında diline dikkat et.
- verb-aanmoedigen: Ouders moeten hun kinderen aanmoedigen. | Anne babalar çocuklarını cesaretlendirmeli.
- adj-nuchter: Zij blijft altijd rustig, zij is heel nuchter. | Her zaman sakin kalır, çok aklı başında biri.
- noun-leugenaar: Hij liegt vaak, hij is een leugenaar. | Sık sık yalan söylüyor, tam bir yalancı.
- adj-wanhopig: Zij zoekt al weken werk en is nu wanhopig. | Haftalardır iş arıyor ve artık çaresiz.
- verb-afzeggen: Ik ben ziek, dus ik moet de afspraak afzeggen. | Hastayım, bu yüzden randevuyu iptal etmem gerekiyor.
- verb-redeneren: Met een boze klant kun je niet redeneren. | Kızgın bir müşteriyle mantıklı konuşamazsın.
- noun-uitdrukking: Wat betekent deze uitdrukking? | Bu deyim ne anlama geliyor?
- noun-dagboek: Elke avond schrijft zij in haar dagboek. | Her akşam günlüğüne yazıyor.
- adj-wreed: Het is wreed om een dier pijn te doen. | Bir hayvana acı çektirmek zalimce.
- noun-bewering: Ik geloof zijn bewering niet. | Onun iddiasına inanmıyorum.
- verb-fluisteren: In de bibliotheek moet je fluisteren. | Kütüphanede fısıldamalısın.
- noun-toelichting: De leraar geeft een korte toelichting bij de opdracht. | Öğretmen ödev hakkında kısa bir açıklama yapıyor.
- adj-arrogant: Hij vindt zijn collega's dom, hij is arrogant. | Meslektaşlarını aptal buluyor, çok kibirli.
- noun-genre: Welk genre film vind jij leuk? | Hangi tür filmleri seversin?
- noun-zondagavond: Op zondagavond is de stad heel stil. | Pazar akşamları şehir çok sessiz.
- noun-schema: Op het schema staat de les om negen uur. | Programda ders saat dokuzda yazıyor.
- adj-brutaal: Hij lacht de leraar uit, dat is brutaal. | Öğretmenle alay ediyor, bu çok küstahça.
- adj-dringend: De patiënt heeft dringend hulp nodig. | Hastanın acilen yardıma ihtiyacı var.

Extension (30, after one error):
- noun-dialoog: De twee landen zoeken een open dialoog. | İki ülke açık bir diyalog arıyor.
- noun-mentaliteit: Ons team heeft een sterke mentaliteit. | Takımımızın güçlü bir zihniyeti var.
- adj-sceptisch: Over dat nieuwe dieet ben ik erg sceptisch. | O yeni diyet konusunda çok kuşkuluyum.
- adj-telefonisch: U kunt ons ook telefonisch bereiken. | Bize telefonla da ulaşabilirsiniz.
- noun-woede: Hij gooit van woede het glas op de grond. | Öfkeden bardağı yere fırlatıyor.
- noun-sporter: Een goede sporter eet gezond en slaapt veel. | İyi bir sporcu sağlıklı beslenir ve çok uyur.
- adj-dapper: Het was dapper om de hond te redden. | Köpeği kurtarmak cesurcaydı.
- adj-alert: In het verkeer moet je altijd alert zijn. | Trafikte her zaman tetikte olmalısın.
- verb-zwijgen: Tijdens de film moet je zwijgen. | Film sırasında susmalısın.
- noun-namiddag: In de namiddag drinken we thee. | İkindi vakti çay içiyoruz.
- verb-beoefenen: Welke sport wil je graag beoefenen? | Hangi sporla uğraşmak istersin?
- verb-afwisselen: Ik wil werk en rust afwisselen. | İş ve dinlenmeyi dönüşümlü olarak yapmak istiyorum.
- noun-jaartal: Weet jij het jaartal van die foto? | O fotoğrafın yılını biliyor musun?
- noun-toneel: Zij speelt al jaren toneel bij een club. | Yıllardır bir kulüpte tiyatro oynuyor.
- verb-kletsen: We zitten in het café te kletsen. | Kafede oturup sohbet ediyoruz.
- adj-sympathiek: Ze lacht veel en helpt graag, ze is sympathiek. | Çok güler ve yardım etmeyi sever, sempatik biri.
- noun-vrijdagavond: Op vrijdagavond gaan we vaak uit eten. | Cuma akşamları sık sık dışarıda yemek yiyoruz.
- noun-dilemma: Ik moet kiezen, het is een groot dilemma. | Seçmem gerekiyor, bu büyük bir ikilem.
- noun-marathon: Hij loopt dit jaar een marathon. | Bu yıl bir maraton koşuyor.
- verb-filmen: Ik wil het feest met mijn telefoon filmen. | Partiyi telefonumla filme almak istiyorum.
- noun-inspiratie: Zij vindt haar inspiratie in de natuur. | İlhamını doğada buluyor.
- adj-objectief: Een journalist moet altijd objectief zijn. | Bir gazeteci her zaman tarafsız olmalı.
- adj-hopeloos: Ik heb het tien keer geprobeerd, het is hopeloos. | On kez denedim, umutsuz bir durum.
- noun-biografie: Deze biografie gaat over het leven van een schrijver. | Bu biyografi bir yazarın hayatını anlatıyor.
- verb-aanraden: Kun je mij een goed restaurant aanraden? | Bana iyi bir restoran tavsiye edebilir misin?
- noun-strip: Mijn zoon leest graag een strip. | Oğlum çizgi roman okumayı sever.
- adj-gelijktijdig: De twee treinen vertrekken gelijktijdig. | İki tren aynı anda kalkıyor.
- adj-braaf: Ze doen wat de leraar zegt, ze zijn braaf. | Öğretmenin dediğini yapıyorlar, çok uslular.
- noun-oordeel: Wat is jouw oordeel over deze film? | Bu film hakkındaki görüşün ne?
- noun-ergernis: Tot mijn ergernis is de trein weer te laat. | Trenin yine geç kalması beni çok sinirlendiriyor.
