# T-542 owner sheet: 10 A2 stories with Turkish and English (unreviewed drafts, not released)

Date 2026-12-13. Prepared by the compare editor (content-editor role; wrote neither the stories, the independent read nor
the translations). Nothing was imported, no `reviewed` flag was set, and no story or translation data was changed in this
step: every fix below is a proposal. **About 45 minutes:** the 10 stories (about 30), the decisions A to D (about 15).

| | tr | en |
|---|---|---|
| sentences translated | 148 | 148 |
| accepted by both blind passes (OK) | 144 | 145 |
| flagged for you | 4 | 3 |
| pivot pass: match / close / mismatch | 142 / 6 / 0 | 145 / 2 / 1 |
| Dutch pass: match / close / mismatch | 145 / 2 / 1 | 144 / 3 / 1 |
| findings: wrong / unsure / style | 0 / 3 / 1 | 0 / 2 / 1 |
| DeepL read | 0 of 4 (not read) | 0 of 3 (not read) |
| story-level problems (pronoun, time, names) | 0 | 0 |

The flags fall on **5 sentences** (a2-01 s6 and s7, a2-06 s2 and s9, a2-07 s11). **Recommended: take the "recommended"
column of A as it stands, and the recommendations of B, C and D.** Write your answer in the `decision` column or the
"Your answer" lines; "Onay" for everything is enough.

## A. Flagged translations (7 rows on 5 sentences)
The reasons are in `review/stories-a2-tr.findings.csv` and `review/stories-a2-en.findings.csv`; the classes in
`review/stories-a2-{tr,en}-result.csv`.

| id | lang | Dutch | current | recommended | DeepL (advisory) | decision |
|---|---|---|---|---|---|---|
| a2-01-06 | tr | Twee buren helpen hen met de zware kast. | İki komşu ağır dolapta onlara yardım ediyor. | İki komşu ağır dolabı taşımalarına yardım ediyor. | DeepL not read | |
| a2-01-06 | en | (same) | Two neighbours help them with the heavy cupboard. | OK (keep) | DeepL not read | |
| a2-01-07 | tr | Dan ruimen ze samen de dozen op. | Sonra kutuları birlikte topluyorlar. | Sonra kutuları birlikte toparlıyorlar. | DeepL not read | |
| a2-01-07 | en | (same) | Then they put the boxes away together. | Then they sort out the boxes together. | DeepL not read | |
| a2-06-02 | tr | Op zaterdag gaat ze met haar zus naar het centrum. | Cumartesi günü kız kardeşiyle şehir merkezine gidiyor. | OK (keep) | DeepL not read | |
| a2-06-09 | tr | Haar zus weet een andere winkel met goedkope kleding. | Kız kardeşi ucuz kıyafetler satan başka bir dükkân biliyor. | OK (keep) | DeepL not read | |
| a2-07-11 | en | In het café van het zwembad eten ze een broodje. | In the pool café they eat a sandwich. | In the pool café they each eat a bread roll. | DeepL not read | |

- **a2-01-07** is also a native-read sentence. Three of the four readers took "de dozen opruimen" as *unpacking*. The
  recommended texts cover both readings ("toparlamak" and "sort out" match the word hint "to tidy up"). If the native
  reader says the Dutch means unpacking, use tr "Sonra kutuları birlikte boşaltıyorlar." and en "Then they unpack the boxes
  together." instead. If the reader rewrites the Dutch, both texts follow the new sentence.
- **zus:** both tr readers wrote "abla" (older sister), and one marked itself unsure. "zus" does not say older or
  younger; "kız kardeş" is the neutral word and the word hint. Keep it, the same in both sentences.
- **kast:** both en readers wrote "wardrobe". The Dutch does not say the cupboard is for clothes, and "cupboard" is the
  word hint. Keep it.

**Not flagged** (a reader chose another word, the stored text is right and as exact): tr "avro" / "euro", "kutu" /
"koli", "güler yüzlü" / "nazik" (`vriendelijk`, the word hint), "patron" for `baas` (all four readings agree; the
reader's doubt was only whether a woman can be "patron": she can), "sofrada" / "sofraya oturuyor", "ekmek ve peynir" /
"peynirli ekmek", "Felemenkçe" / "Hollandaca"; en "cupboard" aside, "cook" / "boil" for the soup, "checkout" / "till",
"municipality" / "council" / "town hall", "At nine" / "By nine", "is sitting" / "sits down at the table". One reader only
(row OK): a2-01-14 (tr pivot and en Dutch pass read a future "will like living here"; a native-read sentence anyway),
a2-04-05 (tr pivot added "kira", rental), a2-04-11 (tr pivot "bir hafta içinde", within a week). Every clock time was read
right by all four passes (09:30, 07:30, 07:50), and `neef` is "kuzen" / "cousin" in all four.

**DeepL:** not read. No `DEEPL_API_KEY` is available outside your own checkout, so `mt-check` did not run, and
`three-readers` has no stories stage (not run). Your rule of 2026-12-13: a missing reading is a warning, not a blocker.
Nothing is released by a script; all 7 rows are yours.

## B. The 12 word-hint questions of the independent read (`review/stories-a2-read.md`)
The hints live in `data/translations/`, which T-542 may not change. Any change you approve goes into a small follow-up
content PR with the round trip of ADR-012. I checked each proposal against the existing prompts so that no two words
get the same prompt.

| # | Word | Rows (story, sentence) | Hint now | Recommended | Why | Your answer |
|---|---|---|---|---|---|---|
| 1-6 | `uur` | a2-01 s12; a2-02 s11; a2-03 s2, s8, s14; a2-05 s2; a2-09 s7, s15; a2-10 s2, s15 (6 rows, 10 clock times) | tr "saat (süre)" | tr **"saat"** | "(süre)" says duration, but 10 of the 14 `uur` tokens are clock times ("om acht uur"). "saat" fits both and is free (`klok` is "duvar saati"). The one that matters most. | |
| 7 | `werkplek` | a2-03 s7 (also a2-01 s10) | en "workplace" | en **"workspace"** | "workplace" is the employer's site; here it is a desk or a room. "workspace" is free. | |
| 8 | `vorig` | a2-03 s9 | tr "geçen" | tr **"geçen, önceki"** | "geçen" fits "vorige week", not "zijn vorige werk" (önceki iş). | |
| 9 | `scherm` | a2-05 s4 | tr "ekran (telefon)" | **keep** | Plain "ekran" is the prompt of `beeldscherm`; "(telefon)" keeps the two apart. A story-stage context hint can say "ekran" later. | |
| 10 | `goed` | a2-07 s2, s13 | en "good" | **keep** | "zwemt goed" (swims well) is the normal adverb use; the A1 prompt "good" is clearer than "good, well". | |
| 11 | `pakken` | a2-07 s4 | en "to grab" | **keep** | "to take" is the prompt of `nemen`; the stored sentence says "packs". | |
| 12 | `maken` | a2-08 s1, s5 | tr "yapmak (üretmek)" | **keep** | Plain "yapmak" is the prompt of `doen`. "een wandeling maken" and "foto's maken" are translated as phrases in the sentence text. | |
| note | `woning` | a2-04 s5 | en "house" | en **"home"** | Not one of the 12 (counted as a native-read row), but "house" is also the prompt of `huis`: two words, one prompt. "home" is free. | |

## C. The 18 proposed names (`data/stories/approved-names.json`)
**Recommended: approve all 18.** They are short, neutral, easy to read at A2, and mix Dutch names with names a newcomer
or a neighbour may have; no name is used for a person in a bad light. The places are four large Dutch cities and the
country (a country is a place name; `Nederlands`, the language, is not a name and is in D).

| Name | Type | Story | Recommended | Your answer |
|---|---|---|---|---|
| Sara | first name | a2-01 | yes | |
| Ahmed | first name | a2-01 | yes | |
| Fatima | first name | a2-02 | yes | |
| Mehmet | first name | a2-03 | yes | |
| Ingrid | first name | a2-03 | yes | |
| Olena | first name | a2-04 | yes | |
| Tom | first name | a2-05 | yes | |
| Anna | first name | a2-06 | yes | |
| Daan | first name | a2-07 | yes | |
| Lisa | first name | a2-08 | yes | |
| Pieter | first name | a2-08 | yes | |
| Yusuf | first name | a2-09 | yes | |
| Emma | first name | a2-10 | yes | |
| Noor | first name | a2-10 | yes | |
| Nederland | place | a2-04 | yes | |
| Utrecht | place | a2-01, a2-05 | yes | |
| Amsterdam | place | a2-05 | yes | |
| Rotterdam | place | a2-03 | yes | |

## D. Everyday words the stories wanted but the lists lack (`data/stories/pilot-findings.md`, the independent read)
Nothing is added in T-542. Your answer makes this the input of later tasks: a new word needs its tr, en and uk texts and
the round trip (ADR-012); a new function word changes the sentence check (a developer task). I checked each word against
`data/words-own.json`: none of them is an A1 or A2 word today, and `mouw`, `korting`, `ruilen`, `ophangen` and
`uitpakken` are B1 words.

| Word(s) | Wanted for | Recommended | Your answer |
|---|---|---|---|
| `boek` (het) | library, presents | **word, A1** (missing at every level) | |
| `kennen` | "haar zus kent een winkel" (a2-06 s9 now uses "weet") | **word, A1** | |
| `Nederlands` | learning the language (a2-04 s14, now the one glossed extra) | **word, A1** | |
| `blij` | a2-01 s12, a2-09 s14 use "gelukkig" where "blij" is the everyday word | **word, A1** | |
| `tas` | shopping | **word, A1** | |
| `plek` | "geen plek meer" (a2-05 s9 uses "plaats") | **word, A2** | |
| `tevreden`, `schijnen` | shopping, weather ("de zon schijnt") | **word, A2** | |
| `beetje` | "een beetje" | **function word** | |
| `eerst`, `daarna`, `later`, `eindelijk` | story order (the a2-04 time slip came from having only "dan") | **function words** (the most useful of this list) | |
| `toch`, `pas`, `net`, `bijna` | narration (`toch` cost a2-05 a rewrite) | **function words** | |
| `zich` | reflexive verbs | **function word** | |
| `iets`, `niets`, `iemand`, `niemand`, `iedereen`, `alles` | everyday pronouns | **function words** | |
| `mee`, `terug`, `af`, `toe` | particles of separable verbs (`meenemen`, `toevoegen`) | **function words**, counted only with the stored id of the whole verb | |
| `eerste`, `tweede`, `derde`, `laatste` | "de eerste werkdag", floors | **function words** (ordinals) | |
| `sinds` | "woont sinds een maand" | **function word** | |
| `hele` | "de hele avond" | **function word** (form of `heel`) | |
| `'s avonds`, `'s ochtends` | time of day | **function words** (fixed phrases) | |
| `mouw`, `korting`, `ruilen` | shopping | **stays a gloss** (B1 words; in an A2 story only as a glossed extra) | |
| `ophangen`, `uitpakken` | a2-01 s7, s8 and a2-09 s6 (the natural Dutch) | **stays a gloss** (B1); the stories keep "hangen" and "opruimen" unless the native reader marks them X | |

## E. The next step: the native Dutch reader (go/stop bar)
- **Bar (decided 2026-12-08):** go when **at most 4% of the sentences** are marked unnatural (X) and **no story** is
  marked unnatural as a whole. For 148 sentences that is **at most 5 X** (6 is 4.1%). `?` is not an error.
- **Sheet:** `review/stories-a2-native-read-sheet.md`, Dutch only, with the instructions of
  `review/sentences-b1-reader-instructions.md` (same marks OK / X / ?). Part 1 holds the 20 sentences an editor doubted or
  changed (9 left for the native reader by the independent read, 11 changed by it); part 2 holds the 10 stories as
  running text for one verdict per story and any further X. About 20 minutes.
- The reader is yours to name (owner item); the date moves with the pilot (about 2027-02-22 onward). After the read the PM
  writes `review/stories-a2-native-read.md` (reader, date, counts), and the go or stop is your call.
- An X on a sentence of A changes its translation with it (a2-01 s7 above).

## Method
1. **Writer** (content-editor, Claude): 10 stories, the token check (0 unknown tokens, 1 glossed extra), the findings
   (`data/stories/pilot-findings.md`).
2. **Independent reader** (another content-editor run, not the writer): word ids, hints, naturalness and plot
   (`review/stories-a2-read.md`); 11 sentences fixed in 7 stories, 12 hint questions (B), 9 sentences for the native
   reader.
3. **Translator** (a third run): tr and en for all 148 sentences (`data/stories/translations/`), and the four blind
   sheets (`review/stories-a2-README-blind.md`).
4. **Four independent Sonnet blind passes**, run by the PM, each in an empty folder with only its own sheet: tr from the
   Dutch, tr from the Dutch and the English, en from the Dutch, en from the Dutch and the Turkish. The Dutch-only passes
   also saw the sentence before, for pronouns and time. No pass saw the text under test or another pass. The outputs were
   committed unchanged (`535ebdc`) before any comparison.
5. **Compare editor** (this sheet): each reading compared with the stored text by meaning, per sentence with the story in
   mind (`match` = same meaning, `close` = the key word narrows or shifts, `mismatch` = another sense). A row is
   flagged when a pass mismatches, both passes are close, a continuity problem shows (pronoun, time, name) or a word-hint
   sense is in doubt, or on an editor finding. Then this sheet.
6. **DeepL not read** (no key; advisory only, owner 2026-12-13). `three-readers` does not know stories, so nothing was
   released by script.

Marks in the stories below: **FLAG** = a row of A, with the recommended fix under the table; **N** = a native-read
sentence of the independent read; **c** = changed by the independent read (also on the native sheet).

## The 10 stories

### a2-01 "Een nieuw appartement" (a2-home, 14 sentences)

| n | Dutch | Turkish | English |
|---|---|---|---|
| 1 c | Sara en Ahmed verhuizen deze week naar een nieuw appartement in Utrecht. | Sara ve Ahmed bu hafta Utrecht'te yeni bir daireye taşınıyor. | Sara and Ahmed are moving to a new flat in Utrecht this week. |
| 2 c | Het appartement heeft een woonkamer, een keuken en twee slaapkamers. | Dairede bir oturma odası, bir mutfak ve iki yatak odası var. | The flat has a living room, a kitchen and two bedrooms. |
| 3 | Er is ook een klein balkon. | Küçük bir balkon da var. | There is also a small balcony. |
| 4 | Op zaterdag brengen ze alle dozen naar boven. | Cumartesi günü bütün kutuları yukarı taşıyorlar. | On Saturday they carry all the boxes upstairs. |
| 5 | De lift is kapot, dus ze nemen de trap. | Asansör bozuk, bu yüzden merdivenden çıkıyorlar. | The lift is broken, so they take the stairs. |
| 6 **FLAG tr, en** | Twee buren helpen hen met de zware kast. | İki komşu ağır dolapta onlara yardım ediyor. | Two neighbours help them with the heavy cupboard. |
| 7 **FLAG tr, en** N | Dan ruimen ze samen de dozen op. | Sonra kutuları birlikte topluyorlar. | Then they put the boxes away together. |
| 8 c | In de woonkamer hangen nu nieuwe gordijnen. | Oturma odasında artık yeni perdeler asılı. | New curtains now hang in the living room. |
| 9 | Ze zijn geel, want Sara wil veel licht in huis. | Perdeler sarı, çünkü Sara evde bol ışık istiyor. | They are yellow, because Sara wants a lot of light in the house. |
| 10 | Ahmed richt de kleine slaapkamer in als werkplek. | Ahmed küçük yatak odasını çalışma odası olarak döşüyor. | Ahmed sets up the small bedroom as a workspace. |
| 11 | Daar zet hij zijn computer en een lamp. | Oraya bilgisayarını ve bir lamba koyuyor. | He puts his computer and a lamp there. |
| 12 | Om negen uur zijn ze erg moe, maar ook gelukkig. | Saat dokuzda çok yorgunlar, ama mutlular da. | At nine o'clock they are very tired, but happy too. |
| 13 | Dan brengen de buren een taart, en het wordt gezellig. | Sonra komşular bir pasta getiriyor ve ortam çok keyifli oluyor. | Then the neighbours bring a cake, and it becomes really cosy. |
| 14 N | Sara en Ahmed weten nu al dat ze hier graag wonen. | Sara ve Ahmed burada yaşamayı sevdiklerini şimdiden biliyor. | Sara and Ahmed already know that they like living here. |

Recommended fixes:
- **6:** tr → "İki komşu ağır dolabı taşımalarına yardım ediyor." (style: "dolapta" reads as "inside the cupboard"); en: keep "cupboard" (both readers "wardrobe"; "cupboard" is the word hint).
- **7:** tr → "Sonra kutuları birlikte toparlıyorlar.", en → "Then they sort out the boxes together." (3 of 4 readers read "unpack"; both texts then cover both readings). If the native reader says the Dutch means unpacking: tr "… boşaltıyorlar", en "Then they unpack the boxes together."

### a2-02 "Soep voor de familie" (a2-food, 15 sentences)

| n | Dutch | Turkish | English |
|---|---|---|---|
| 1 | Het is zondag en Fatima wil soep maken voor haar familie. | Bugün pazar ve Fatima ailesi için çorba yapmak istiyor. | It is Sunday and Fatima wants to make soup for her family. |
| 2 | Ze schrijft een lijst voor de supermarkt. | Süpermarket için bir liste yazıyor. | She writes a list for the supermarket. |
| 3 c | In de supermarkt koopt ze tomaten, aardappelen en wortels. | Süpermarkette domates, patates ve havuç alıyor. | At the supermarket she buys tomatoes, potatoes and carrots. |
| 4 | Bij de kassa betaalt ze twaalf euro. | Kasada on iki avro ödüyor. | At the checkout she pays twelve euros. |
| 5 | Thuis wast ze de groente en snijdt ze die in kleine stukken. | Evde sebzeleri yıkıyor ve küçük parçalar halinde doğruyor. | At home she washes the vegetables and cuts them into small pieces. |
| 6 | Dan gaat de groente in een grote pan met water. | Sonra sebzeler su dolu büyük bir tencereye giriyor. | Then the vegetables go into a big pan of water. |
| 7 c | Ze gebruikt ook peper en zout. | Tuz ve karabiber de kullanıyor. | She also uses salt and pepper. |
| 8 | De soep moet een uur koken. | Çorbanın bir saat pişmesi gerekiyor. | The soup has to cook for an hour. |
| 9 N | Haar zoon komt in de keuken en ruikt aan de pan. | Oğlu mutfağa geliyor ve tencereyi kokluyor. | Her son comes into the kitchen and sniffs at the pan. |
| 10 | Hij heeft honger, maar de soep is nog niet klaar. | Karnı aç, ama çorba henüz hazır değil. | He is hungry, but the soup is not ready yet. |
| 11 | Om zes uur zit de familie aan tafel. | Saat altıda aile sofrada oturuyor. | At six o'clock the family is sitting at the table. |
| 12 | Ze eten de soep met brood en boter. | Çorbayı ekmek ve tereyağıyla yiyorlar. | They eat the soup with bread and butter. |
| 13 | De kinderen vinden de soep heel lekker. | Çocuklar çorbayı çok lezzetli buluyor. | The children think the soup is really tasty. |
| 14 | Fatima is trots, want het recept komt van haar moeder. | Fatima gurur duyuyor, çünkü tarif annesinden geliyor. | Fatima is proud, because the recipe comes from her mother. |
| 15 | Volgende week wil haar dochter ook leren koken. | Gelecek hafta kızı da yemek yapmayı öğrenmek istiyor. | Next week her daughter wants to learn to cook too. |

### a2-03 "Een nieuwe baan" (a2-work-study, 15 sentences)

| n | Dutch | Turkish | English |
|---|---|---|---|
| 1 | Mehmet heeft een nieuwe baan bij een bedrijf in Rotterdam. | Mehmet'in Rotterdam'da bir şirkette yeni bir işi var. | Mehmet has a new job at a company in Rotterdam. |
| 2 | Op maandag begint hij om acht uur. | Pazartesi günü saat sekizde işe başlıyor. | On Monday he starts at eight o'clock. |
| 3 | Hij gaat met de fiets naar het kantoor. | Ofise bisikletle gidiyor. | He goes to the office by bike. |
| 4 | Bij de ingang wacht zijn nieuwe baas. | Yeni patronu onu girişte bekliyor. | His new boss is waiting at the entrance. |
| 5 | Ze heet Ingrid en ze is erg vriendelijk. | Adı Ingrid ve çok güler yüzlü. | Her name is Ingrid and she is very friendly. |
| 6 | Ingrid loopt met hem door het kantoor. | Ingrid onunla ofisi dolaşıyor. | Ingrid walks through the office with him. |
| 7 | Hij krijgt een laptop en een eigen werkplek bij het raam. | Ona bir dizüstü bilgisayar ve pencere kenarında kendine ait bir çalışma yeri veriliyor. | He gets a laptop and his own desk by the window. |
| 8 | Om tien uur drinken alle collega's samen koffie. | Saat onda bütün iş arkadaşları birlikte kahve içiyor. | At ten o'clock all the colleagues have coffee together. |
| 9 | Mehmet vertelt over zijn vorige werk. | Mehmet önceki işini anlatıyor. | Mehmet talks about his previous job. |
| 10 N | De collega's zijn nieuwsgierig en vragen veel. | İş arkadaşları meraklı ve çok soru soruyorlar. | His colleagues are curious and ask a lot of questions. |
| 11 | Na de lunch heeft hij een vergadering met het team. | Öğle yemeğinden sonra ekiple bir toplantısı var. | After lunch he has a meeting with the team. |
| 12 | Hij begrijpt nog niet elk woord. | Henüz her kelimeyi anlamıyor. | He does not understand every word yet. |
| 13 c | Een collega legt het werk rustig uit. | Bir iş arkadaşı ona işi sakin sakin açıklıyor. | A colleague calmly explains the work to him. |
| 14 | Om vijf uur fietst hij moe naar huis. | Saat beşte yorgun bir halde bisikletle eve dönüyor. | At five o'clock he cycles home, tired. |
| 15 c | Thuis vertelt hij zijn familie over de nieuwe collega's. | Evde ailesine yeni iş arkadaşlarını anlatıyor. | At home he tells his family about his new colleagues. |

### a2-04 "Bij de gemeente" (a2-services, 15 sentences)

| n | Dutch | Turkish | English |
|---|---|---|---|
| 1 | Olena woont nu een maand in Nederland. | Olena bir aydır Hollanda'da yaşıyor. | Olena has been living in the Netherlands for a month now. |
| 2 | Vandaag heeft ze een afspraak bij de gemeente. | Bugün belediyede bir randevusu var. | Today she has an appointment at the municipality. |
| 3 | Ze moet een formulier invullen. | Bir form doldurması gerekiyor. | She has to fill in a form. |
| 4 | Om half tien staat ze bij het loket. | Saat dokuz buçukta gişenin önünde duruyor. | At half past nine she is standing at the counter. |
| 5 N | Ze geeft de ambtenaar haar paspoort en het contract van de woning. | Memura pasaportunu ve evin sözleşmesini veriyor. | She gives the official her passport and the contract for her home. |
| 6 | De ambtenaar is vriendelijk en spreekt langzaam. | Memur güler yüzlü ve yavaş konuşuyor. | The official is friendly and speaks slowly. |
| 7 | Olena vult het formulier in. | Olena formu dolduruyor. | Olena fills in the form. |
| 8 | Ze weet haar postcode niet, maar die vindt ze op het contract. | Posta kodunu bilmiyor, ama onu sözleşmede buluyor. | She does not know her postcode, but she finds it on the contract. |
| 9 | De ambtenaar controleert het formulier en haar paspoort. | Memur formu ve pasaportunu kontrol ediyor. | The official checks the form and her passport. |
| 10 | Na tien minuten is het klaar. | On dakika sonra işlem tamam. | After ten minutes it is done. |
| 11 | Over een week krijgt ze een brief van de gemeente. | Bir hafta sonra belediyeden bir mektup alacak. | In a week she will get a letter from the municipality. |
| 12 c | Na de afspraak gaat ze naar de bibliotheek in het centrum. | Randevudan sonra şehir merkezindeki kütüphaneye gidiyor. | After the appointment she goes to the library in the town centre. |
| 13 | Daar leent ze een woordenboek en een roman. | Orada bir sözlük ve bir roman ödünç alıyor. | There she borrows a dictionary and a novel. |
| 14 | Ze wil haar Nederlands snel verbeteren. | Felemenkçesini hızla geliştirmek istiyor. | She wants to improve her Dutch quickly. |
| 15 N | Het is een drukke dag, maar een goede dag. | Yoğun bir gün, ama iyi bir gün. | It is a busy day, but a good day. |

### a2-05 "Vertraging" (a2-city-transport, 14 sentences)

| n | Dutch | Turkish | English |
|---|---|---|---|
| 1 | Tom werkt in Amsterdam, maar hij woont in Utrecht. | Tom Amsterdam'da çalışıyor, ama Utrecht'te yaşıyor. | Tom works in Amsterdam, but he lives in Utrecht. |
| 2 | Elke ochtend neemt hij de trein van acht uur. | Her sabah saat sekiz trenine biniyor. | Every morning he takes the eight o'clock train. |
| 3 | Vandaag staat hij om tien voor acht op het perron. | Bugün sekize on kala peronda duruyor. | Today he is standing on the platform at ten to eight. |
| 4 | Op het scherm ziet hij dat de trein vertraging heeft. | Ekranda trenin gecikmeli olduğunu görüyor. | On the screen he sees that the train is delayed. |
| 5 | Er is een probleem met een andere trein. | Başka bir trenle ilgili bir sorun var. | There is a problem with another train. |
| 6 | Tom wacht twintig minuten in de kou. | Tom soğukta yirmi dakika bekliyor. | Tom waits in the cold for twenty minutes. |
| 7 | Hij stuurt een bericht naar zijn collega. | İş arkadaşına bir mesaj gönderiyor. | He sends a message to his colleague. |
| 8 | Dan komt de trein, maar hij is erg vol. | Sonra tren geliyor, ama çok dolu. | Then the train comes, but it is very full. |
| 9 | Tom moet staan, want er is geen plaats meer. | Tom ayakta durmak zorunda, çünkü boş yer kalmamış. | Tom has to stand, because there are no seats left. |
| 10 | In Amsterdam moet hij overstappen op de metro. | Amsterdam'da metroya aktarma yapması gerekiyor. | In Amsterdam he has to change to the metro. |
| 11 | De metro komt snel. | Metro çabuk geliyor. | The metro comes quickly. |
| 12 | Hij komt een half uur te laat op kantoor. | Ofise yarım saat geç varıyor. | He arrives at the office half an hour late. |
| 13 | Zijn baas zegt dat het niet erg is. | Patronu bunun önemli olmadığını söylüyor. | His boss says that it does not matter. |
| 14 | Morgen neemt Tom de trein van half acht. | Yarın Tom yedi buçuk trenine binecek. | Tomorrow Tom will take the half past seven train. |

### a2-06 "Een warme jas" (a2-shopping, 15 sentences)

| n | Dutch | Turkish | English |
|---|---|---|---|
| 1 | Het wordt koud, en Anna heeft geen warme jas. | Havalar soğuyor ve Anna'nın sıcak tutan bir montu yok. | It is getting cold, and Anna does not have a warm coat. |
| 2 **FLAG tr** | Op zaterdag gaat ze met haar zus naar het centrum. | Cumartesi günü kız kardeşiyle şehir merkezine gidiyor. | On Saturday she goes to the town centre with her sister. |
| 3 | In een groot warenhuis hangen veel jassen. | Büyük bir mağazada bir sürü mont asılı. | A big department store has lots of coats on the rails. |
| 4 | Anna kiest een blauwe jas, maar die is te klein. | Anna mavi bir mont seçiyor, ama mont ona küçük geliyor. | Anna chooses a blue coat, but it is too small. |
| 5 | Een verkoper brengt haar een grotere maat. | Bir satış görevlisi ona bir beden büyüğünü getiriyor. | A shop assistant brings her a bigger size. |
| 6 c | Die jas past goed, en hij is heel warm. | Bu mont tam oluyor ve çok sıcak tutuyor. | That coat fits well, and it is very warm. |
| 7 | Maar hij kost negentig euro. | Ama fiyatı doksan avro. | But it costs ninety euros. |
| 8 | Dat vindt Anna te duur. | Anna bunu çok pahalı buluyor. | Anna thinks that is too expensive. |
| 9 **FLAG tr** N | Haar zus weet een andere winkel met goedkope kleding. | Kız kardeşi ucuz kıyafetler satan başka bir dükkân biliyor. | Her sister knows another shop with cheap clothes. |
| 10 | Daar vindt Anna een grijze jas voor vijftig euro. | Orada Anna elli avroya gri bir mont buluyor. | There Anna finds a grey coat for fifty euros. |
| 11 | Met de jas aan kijkt ze in de spiegel. | Montu üzerinde aynaya bakıyor. | With the coat on, she looks in the mirror. |
| 12 | De jas is niet te groot en niet te klein. | Mont ne çok büyük ne de çok küçük. | The coat is not too big and not too small. |
| 13 | Bij de kassa betaalt ze, en ze krijgt een bon. | Kasada ödeme yapıyor ve bir fiş alıyor. | She pays at the checkout and gets a receipt. |
| 14 | Ze bewaart de bon in haar portemonnee. | Fişi cüzdanında saklıyor. | She keeps the receipt in her purse. |
| 15 | Nu heeft Anna het niet meer koud. | Artık Anna üşümüyor. | Now Anna is not cold any more. |

Recommended fixes:
- **2:** tr: keep "kız kardeş" (both readers "abla", older sister; "zus" says no age; same in s9).
- **9:** tr: keep "kız kardeşi", as s2.

### a2-07 "Naar het zwembad" (a2-free-time, 15 sentences)

| n | Dutch | Turkish | English |
|---|---|---|---|
| 1 | Elke zaterdag gaat Daan met zijn dochter naar het zwembad. | Daan her cumartesi kızıyla yüzme havuzuna gidiyor. | Every Saturday Daan goes to the swimming pool with his daughter. |
| 2 | Zijn dochter is zeven jaar, en ze zwemt al goed. | Kızı yedi yaşında ve şimdiden iyi yüzüyor. | His daughter is seven, and she already swims well. |
| 3 | Ze is niet bang voor het water. | Sudan korkmuyor. | She is not afraid of the water. |
| 4 | Daan pakt twee handdoeken en wat fruit. | Daan yanına iki havlu ve biraz meyve alıyor. | Daan packs two towels and some fruit. |
| 5 | Het zwembad is druk, want het regent buiten. | Havuz kalabalık, çünkü dışarıda yağmur yağıyor. | The pool is busy, because it is raining outside. |
| 6 | Ze zwemmen samen een half uur. | Yarım saat birlikte yüzüyorlar. | They swim together for half an hour. |
| 7 | Dan wil zijn dochter in het diepe water springen. | Sonra kızı derin suya atlamak istiyor. | Then his daughter wants to jump into the deep water. |
| 8 | Daan is nerveus, maar ze springt zonder angst. | Daan tedirgin, ama kızı korkmadan atlıyor. | Daan is nervous, but she jumps without fear. |
| 9 c | Ze lacht en zwemt snel naar haar vader. | Gülüyor ve hızla babasına doğru yüzüyor. | She laughs and swims quickly to her father. |
| 10 | Na het zwemmen hebben ze honger. | Yüzdükten sonra karınları acıkıyor. | After swimming they are hungry. |
| 11 **FLAG en** | In het café van het zwembad eten ze een broodje. | Havuzun kafesinde birer sandviç yiyorlar. | In the pool café they eat a sandwich. |
| 12 | Zijn dochter wil ook een koekje. | Kızı bir de kurabiye istiyor. | His daughter wants a biscuit too. |
| 13 | Daan zegt ja, want ze heeft goed gezwommen. | Daan evet diyor, çünkü kızı iyi yüzdü. | Daan says yes, because she has swum well. |
| 14 | Op de fiets naar huis zingt ze een lied. | Bisikletle eve dönerken bir şarkı söylüyor. | On the bike ride home she sings a song. |
| 15 | Daan vindt dit de leukste dag van de week. | Daan'a göre bu, haftanın en güzel günü. | Daan thinks this is the best day of the week. |

Recommended fixes:
- **11:** en → "In the pool café they each eat a bread roll." (both readers; "bread roll" is the word hint; tr "birer" already says "each").

### a2-08 "Een wandeling in de regen" (a2-nature-weather, 15 sentences)

| n | Dutch | Turkish | English |
|---|---|---|---|
| 1 | Op zondag maken Lisa en Pieter een wandeling in het bos. | Pazar günü Lisa ve Pieter ormanda yürüyüşe çıkıyor. | On Sunday Lisa and Pieter go for a walk in the woods. |
| 2 | Het is herfst, en de bladeren zijn geel en rood. | Mevsim sonbahar ve yapraklar sarı ve kırmızı. | It is autumn, and the leaves are yellow and red. |
| 3 | Het is zonnig, maar het waait hard. | Hava güneşli, ama rüzgâr sert esiyor. | It is sunny, but the wind is strong. |
| 4 | Ze lopen langs een kleine rivier. | Küçük bir nehir boyunca yürüyorlar. | They walk along a small river. |
| 5 | Pieter maakt foto's van de bomen en de vogels. | Pieter ağaçların ve kuşların fotoğraflarını çekiyor. | Pieter takes photos of the trees and the birds. |
| 6 | Na een uur worden de wolken donker. | Bir saat sonra bulutlar kararıyor. | After an hour the clouds turn dark. |
| 7 | Lisa kijkt naar de lucht en zegt dat er regen komt. | Lisa gökyüzüne bakıyor ve yağmur yağacağını söylüyor. | Lisa looks at the sky and says that rain is coming. |
| 8 | Ze zijn hun paraplu vergeten. | Şemsiyelerini unutmuşlar. | They have forgotten their umbrella. |
| 9 | Dan begint het hard te regenen. | Sonra şiddetli bir yağmur başlıyor. | Then it starts to rain hard. |
| 10 | Ze rennen naar een oude boerderij. | Eski bir çiftliğe koşuyorlar. | They run to an old farm. |
| 11 | De boer ziet hen en zegt dat ze binnen mogen wachten. | Çiftçi onları görüyor ve içeride bekleyebileceklerini söylüyor. | The farmer sees them and says that they can wait inside. |
| 12 | Ze krijgen een handdoek en een kopje thee. | Onlara bir havlu ve bir fincan çay veriliyor. | They get a towel and a cup of tea. |
| 13 N | Na twintig minuten stopt de regen. | Yirmi dakika sonra yağmur diniyor. | After twenty minutes the rain stops. |
| 14 | Dan zien ze een mooie regenboog boven het bos. | Sonra ormanın üzerinde güzel bir gökkuşağı görüyorlar. | Then they see a beautiful rainbow over the woods. |
| 15 | Ze bedanken de boer en lopen nat maar vrolijk naar huis. | Çiftçiye teşekkür ediyorlar ve ıslak ama neşeli bir halde eve yürüyorlar. | They thank the farmer and walk home, wet but cheerful. |

### a2-09 "Een feest in de tuin" (a2-people, 15 sentences)

| n | Dutch | Turkish | English |
|---|---|---|---|
| 1 | Yusuf wordt vandaag dertig jaar. | Yusuf bugün otuz yaşına giriyor. | Yusuf turns thirty today. |
| 2 | Hij geeft een feest in zijn tuin en nodigt zijn buren uit. | Bahçesinde bir parti veriyor ve komşularını davet ediyor. | He is having a party in his garden and invites his neighbours. |
| 3 | Ook zijn collega's en zijn familie komen. | İş arkadaşları ve ailesi de geliyor. | His colleagues and his family are coming too. |
| 4 | Zijn moeder bakt een grote taart met fruit. | Annesi meyveli büyük bir pasta yapıyor. | His mother bakes a big cake with fruit. |
| 5 | Zijn vader maakt soep, en er is brood met kaas. | Babası çorba yapıyor, ayrıca ekmek ve peynir var. | His father makes soup, and there is bread and cheese. |
| 6 c | In de bomen hangen vlaggen. | Ağaçlarda bayraklar asılı. | There are flags hanging in the trees. |
| 7 | Om vier uur komen de gasten. | Misafirler saat dörtte geliyor. | The guests arrive at four o'clock. |
| 8 | Elke gast feliciteert Yusuf en geeft hem een cadeau. | Her misafir Yusuf'un doğum gününü kutluyor ve ona bir hediye veriyor. | Every guest congratulates Yusuf and gives him a present. |
| 9 | Van zijn buren krijgt hij een mooie plant. | Komşularından güzel bir bitki alıyor. | He gets a beautiful plant from his neighbours. |
| 10 N | Zijn collega's geven hem een ticket voor een concert. | İş arkadaşları ona bir konser bileti veriyor. | His colleagues give him a ticket for a concert. |
| 11 | De kinderen spelen met een bal in de tuin. | Çocuklar bahçede topla oynuyor. | The children play with a ball in the garden. |
| 12 | Na de taart speelt zijn neef gitaar. | Pastadan sonra kuzeni gitar çalıyor. | After the cake his cousin plays the guitar. |
| 13 | De gasten zingen samen een lied voor Yusuf. | Misafirler Yusuf için hep birlikte bir şarkı söylüyor. | The guests sing a song together for Yusuf. |
| 14 | Het is een gezellig feest, en Yusuf is erg gelukkig. | Keyifli bir parti ve Yusuf çok mutlu. | It is a lovely party, and Yusuf is very happy. |
| 15 | Om twaalf uur gaan de gasten naar huis. | Saat on ikide misafirler evlerine gidiyor. | At twelve o'clock the guests go home. |

### a2-10 "Een drukke week" (a2-time, 15 sentences)

| n | Dutch | Turkish | English |
|---|---|---|---|
| 1 | Emma heeft deze week een volle agenda. | Emma'nın bu hafta ajandası dolu. | Emma has a full diary this week. |
| 2 | Op maandag werkt ze tot zes uur in de winkel. | Pazartesi günü saat altıya kadar dükkânda çalışıyor. | On Monday she works in the shop until six o'clock. |
| 3 | Op dinsdag heeft ze een afspraak bij de tandarts. | Salı günü diş hekiminde randevusu var. | On Tuesday she has an appointment at the dentist's. |
| 4 | Op woensdag haalt ze haar zoon van school. | Çarşamba günü oğlunu okuldan alıyor. | On Wednesday she picks her son up from school. |
| 5 | Op donderdag komt haar moeder op bezoek. | Perşembe günü annesi ziyarete geliyor. | On Thursday her mother comes to visit. |
| 6 | En op vrijdag moet ze een cadeau kopen voor een verjaardag. | Cuma günü de bir doğum günü için hediye alması gerekiyor. | And on Friday she has to buy a present for a birthday. |
| 7 | In het weekend wil ze rustig thuisblijven. | Hafta sonu sakin sakin evde kalmak istiyor. | At the weekend she wants to stay at home and rest. |
| 8 | Maar op vrijdag belt haar vriendin Noor. | Ama cuma günü arkadaşı Noor arıyor. | But on Friday her friend Noor calls. |
| 9 | Noor wil op zaterdag met haar naar een concert. | Noor cumartesi günü onunla bir konsere gitmek istiyor. | Noor wants to go to a concert with her on Saturday. |
| 10 | Emma twijfelt, want ze is erg moe. | Emma kararsız, çünkü çok yorgun. | Emma is not sure, because she is very tired. |
| 11 | Dan kijkt ze in haar agenda. | Sonra ajandasına bakıyor. | Then she looks in her diary. |
| 12 | Op zondag heeft ze geen plannen. | Pazar günü hiçbir planı yok. | On Sunday she has no plans. |
| 13 | Ze zegt ja tegen Noor, en op zondag blijft ze thuis. | Noor'a evet diyor, pazar günü de evde kalacak. | She says yes to Noor, and on Sunday she will stay at home. |
| 14 | Het concert is geweldig, en de vriendinnen dansen veel. | Konser harika ve iki arkadaş çok dans ediyor. | The concert is great, and the friends dance a lot. |
| 15 | Op zondag slaapt Emma tot elf uur. | Pazar günü Emma saat on bire kadar uyuyor. | On Sunday Emma sleeps until eleven o'clock. |

## Owner decisions
Not yet given. The PM records your answers here with the date (A to D), and later the native read and your go or stop.
No name counts as approved and no word is added without them.
