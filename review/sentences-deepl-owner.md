# Owner review — DeepL ile işaretlenen cümle satırları (T-447), 2026-11-30

Kararlar `review/sentences-deepl-owner.csv` dosyasının `decision` sütununa yazılır (içe aktarma ondan; metin değişirse `review_source: owner`). Bu dosya aynı satırların okunaklı hali.

- **Karar:** "OK" (mevcut metin kalsın), "Ö" (benim önerimi kabul), ya da kendi metnin. Boş satır = karar yok.
- DeepL yalnızca ikinci okuyucu: tek başına hiçbir satırı değiştirmez, hiçbir satır otomatik onaylanmaz (ADR-019, ADR-026 adım 3).
- İşaretlenenler yalnızca **anlam** farkları. Kelime sırası/üslup farkları (yaklaşık 1.600 satır) ve DeepL'in kendi hataları (ör. `half drie` = 2:30'u "üç buçuk" yapması, `pond` = "pound", `omdraaien` = "turn the tables") işaretlenmedi.
- Süre: 7 satır, yaklaşık 10 dakika.
- **Karar kaydı (2026-11-30, PM oturumu):** sahip "Öneriler onay" dedi. 1, 2, 3, 4 ve 7. satırlarda öneri metni CSV'deki `decision` hücresine tam metin olarak yazıldı (araç "Ö" kodunu tanımaz; `import-review -- --stage sentences --live`). 5 ve 6. satırlar (noun-neef) boş bırakıldı: metin ve `review_source: roundtrip` değişmez.

| # | Id | Dil | Felemenkçe | Mevcut | DeepL | Sorun | Öneri | Karar |
|---|---|---|---|---|---|---|---|---|
| 1 | noun-attractie | TR | Deze attractie is leuk voor kinderen. | Bu eğlence aracı çocuklar için eğlenceli. | Bu eğlence tesisi çocuklar için eğlencelidir. | "eğlence aracı" yerleşik bir ifade değil; attractie = lunaparkta/eğlence parkında bir oyun. DeepL: "eğlence tesisi" (tesis = yer, o da tam değil). | Bu lunapark oyunu çocuklar için eğlenceli. | |
| 2 | noun-hemd | TR | Ik draag een wit hemd onder mijn trui. | Kazağımın altında beyaz bir atlet giyiyorum. | Kazakımın altına beyaz bir gömlek giyiyorum. | hemd bu satırda "atlet", noun-vest satırında (sen "OK" dedin) "gömlek"; aynı kelime iki ayrı anlamda. DeepL: gömlek. | Kazağımın altında beyaz bir gömlek giyiyorum. | |
| 3 | noun-hemd | EN | Ik draag een wit hemd onder mijn trui. | I wear a white vest under my sweater. | I’m wearing a white shirt under my jumper. | hemd bu satırda "vest" (İngiltere'de atlet, ABD'de yelek), noun-vest satırında "shirt". DeepL: shirt. Aynı satırda trui için "sweater", noun-trui satırında "jumper". | I wear a white shirt under my jumper. | |
| 4 | noun-kant | EN | Ik zit aan de kant van het raam. | I sit on the side of the window. | I’m sitting by the window. | "on the side of the window" doğal İngilizce değil, anlam bulanık. DeepL: "by the window". | I sit on the window side. | |
| 5 | noun-neef | TR | Mijn neef speelt graag voetbal met mij. | Kuzenim benimle futbol oynamayı seviyor. | Yeğenim benimle futbol oynamayı çok seviyor. | neef = kuzen ya da yeğen. Cümle bağlamı ikisini de taşır; DeepL "yeğen" seçti. Bizde tüm neef satırlarında (veertien, logeren dahil) tutarlı "kuzen". | (OK) Kuzenim benimle futbol oynamayı seviyor. | |
| 6 | noun-neef | EN | Mijn neef speelt graag voetbal met mij. | My cousin likes to play football with me. | My nephew likes to play football with me. | Aynısı: DeepL "nephew", bizde "cousin" (tr satırıyla aynı karar). | (OK) My cousin likes to play football with me. | |
| 7 | noun-vriendin | EN | Mijn vriendin is vandaag bij haar moeder. | My friend is with her mother today. | My girlfriend is at her mum’s today. | TR satırı senin düzeltmenle "Kız arkadaşım"; EN hâlâ "My friend". verb-missen EN satırı "girlfriend". DeepL: "My girlfriend". | My girlfriend is with her mother today. | |
