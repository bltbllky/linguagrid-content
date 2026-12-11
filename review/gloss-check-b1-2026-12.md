# Gloss check: B1 words with corrected example sentences (batches 2 to 4)

- **Source:** owner decisions on the B1 sentences of batches 2 to 4 (content PRs #151 to #153, imported 2026-12-11;
  `review/sentences-b1{b,c,d}-owner-notes.md`, `review/sentences-b1{b,c,d}-owner.csv`).
- **Commit read:** content `main` `a682953`. Glosses from `data/translations/{tr,en}.json`, sentences from
  `data/sentences/sentences.json`, sentence translations from `data/sentences/translations/{tr,en}.json`.
- Findings only: no data file is changed; the owner reviews any fix as usual.
- **Verdict:** `MISMATCH` = the word gloss does not name the sense the corrected sentence uses (not a style preference);
  the affected language is named in `note`. `action`: `FIX` = one clear fix; `OWNER` = the owner picks between options;
  empty = no change needed. Optional style points are in `note` and need no answer.
- **Collision check:** every suggested text was searched in the tr/en glosses of the same commit; overlaps are named.
- **Dictionary checks (meaning only):** [nakijken](https://en.wiktionary.org/wiki/nakijken) (1. check, review; 2. grade,
  mark), [stadsdeel](https://en.wiktionary.org/wiki/stadsdeel) (1. part of a city; 2. NL administrative city district),
  [ilçe](https://tr.wiktionary.org/wiki/il%C3%A7e) (administrative unit below the province),
  [semt](https://tr.wiktionary.org/wiki/semt) (residential area of a city),
  [derslik](https://tr.wiktionary.org/wiki/derslik) (room where lessons are given; synonym `sınıf`).

| id | sentence_nl | tr | en | verdict | note | suggested_fix | action |
|---|---|---|---|---|---|---|---|
| noun-stadsdeel | Wij wonen in een rustig stadsdeel met veel bomen. | ilçe | city district | MISMATCH | tr: "ilçe" is only the administrative unit; the sentence (a quiet, leafy part of town; tr sentence "semtte") uses the general sense "part of a city". en covers both senses. | tr: "semt, ilçe" | OWNER |
| noun-voorziening | Een bibliotheek is een belangrijke voorziening in de wijk. | olanak, tesis | facility | OK | "tesis" and "facility" both name a library as a public facility; the tr sentence's "hizmet" is a freer rendering, not a different sense. | | |
| verb-nakijken | De leraar moet vandaag al het huiswerk nakijken. | gözden geçirmek | to mark (homework) | MISMATCH | tr: "gözden geçirmek" (look over) misses the marking/correcting sense the sentence and en use; owner accepted "kontrol etmek" in the sentence. | tr: "(ödevi) kontrol etmek" | OWNER |
| noun-klaslokaal | In ons klaslokaal staan twintig tafels en stoelen. | sınıf odası | classroom (in a school) | MISMATCH | tr: "sınıf odası" is not idiomatic Turkish (owner notes batch 3); "derslik" is the standard word for the room and is unused in tr glosses ("sınıf" is taken by noun-klas). en OK. | tr: "derslik" | FIX |
| noun-herkomst | Op de verpakking staat de herkomst van het vlees. | köken | origin | OK | "köken" covers origin of products and of people (the main B1 use, "van buitenlandse herkomst"); "menşe" in the tr sentence is the label term for products only. Optional style: "köken, menşe". | | |
| adj-corrupt | Deze ambtenaar vraagt stiekem geld, dus hij is corrupt. | rüşvetçi | corrupt | OK | The sentence is about an official asking for bribes, which "rüşvetçi" names exactly. Optional style: "yolsuz, rüşvetçi" would share a root with noun-corruptie "yolsuzluk". | | |
| noun-recessie | Tijdens een recessie verliezen veel mensen hun baan. | resesyon | recession | OK | "resesyon" is the Turkish economic term with the same meaning; "durgunluk" in the sentence is already the gloss of noun-stagnatie, so keep it out of this gloss. | | |
| verb-bevriezen | In de winter kan het water buiten bevriezen. | buz tutmak | to freeze (turn to ice) | OK | "buz tutmak" names water turning to ice; "donmak" in the sentence is the gloss of verb-vriezen, so keeping "buz tutmak" keeps the two apart. | | |
| noun-bewolking | Door de bewolking zien wij de zon niet. | bulutluluk | cloud cover | OK | Both name the cloud cover; "bulut(lar)" in the sentence is the gloss of noun-wolk, so "bulutluluk" keeps them apart. | | |
| noun-wifi | Wat is het wachtwoord van de wifi? | kablosuz internet | wifi | OK | Same sense (the wireless network). Optional style: "Wi-Fi" is the everyday Turkish name, as in the tr sentence. | | |
| noun-bedrijfstak | De bouw is een grote bedrijfstak in ons land. | sektör | branch of industry | OK | Both name a sector of the economy. Optional style (en): "industry, sector" is shorter and is what both readers and the sentence use; neither word is in another en gloss. | | |
| noun-storing | Door een storing werkt het internet vandaag niet. | arıza | malfunction | OK | Both name a technical failure that stops something working, the sense the sentence uses. Optional style (en): "fault, outage" also fits train and network "storingen"; neither word is in another en gloss. | | |

**Summary:** 9 OK, 3 MISMATCH (noun-stadsdeel tr, verb-nakijken tr, noun-klaslokaal tr); of the mismatches 1 FIX
(noun-klaslokaal) and 2 OWNER (noun-stadsdeel: "semt" alone would equal noun-wijk "semt"; verb-nakijken: the head word
"kontrol etmek" is shared with verb-controleren and verb-checken).
