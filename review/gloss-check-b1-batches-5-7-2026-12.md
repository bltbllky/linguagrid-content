# Gloss check: B1 words with corrected example sentences (batches 5 to 7)

- **Source:** the "Follow-up outside this task" lines of the owner notes of batches 5 to 7:
  `review/sentences-b1e-owner-notes.md` (tr `balie`, `mixen`, `airfryer`, `bedriegen`, `uitlachen`; en `stoer`,
  `knuffelen`, `hekel`; owner "ikisi de onay" 2026-12-11 22:00), `review/sentences-b1f-owner-notes.md` (tr `fanatiek`,
  `beledigen`, `juichen`; owner "1- Onay" 2026-12-12 06:40) and `review/sentences-b1g-owner-notes.md` (tr `soepel`; en
  `losmaken`; owner "Onay" 2026-12-12 11:40), with the rows of `review/sentences-b1{e,f,g}-owner.csv`.
- **Commit read:** content `main` `9281b26`. Glosses from `data/translations/{tr,en}.json` (all 13 `reviewed: true`,
  `review_source: roundtrip`), sentences from `data/sentences/sentences.json`, sentence texts from
  `data/sentences/translations/{tr,en}.json`.
- Findings only: no data file is changed; the owner reviews any fix as usual.
- **Verdict:** `MISMATCH` = the word gloss does not name the sense the corrected sentence uses (not a style preference);
  `OK` = it does. `action`: `FIX` = one clear fix; `OWNER` = the owner picks (a recommended text is given, so "onay"
  settles it); empty = no change needed. Optional style points are in `note` and need no answer.
- **Collision check:** every suggested text was searched in the glosses of the same language at `9281b26`; overlaps are
  named in `note`.
- **Dictionary checks (meaning only):** [balie](https://en.wiktionary.org/wiki/balie) (1. counter; 2. front desk,
  reception), [fanatiek](https://nl.wiktionary.org/wiki/fanatiek) (great dedication or passion, e.g. "de fanatieke
  voetballer"), [fanatik](https://tr.wiktionary.org/wiki/fanatik) (= bağnaz, zealot),
  [juichen](https://en.wiktionary.org/wiki/juichen) (to shout with joy), [soepel](https://en.wiktionary.org/wiki/soepel)
  (supple, flexible), [kıvrak](https://tr.wiktionary.org/wiki/k%C4%B1vrak) (canlı, hareketli, atik: lively, nimble),
  [losmaken](https://en.wiktionary.org/wiki/losmaken) (to make loose, to undo, unfasten).

| id | lang | sentence_nl | sentence_text | gloss | verdict | note | suggested_fix | action |
|---|---|---|---|---|---|---|---|---|
| noun-balie | tr | U krijgt uw sleutel bij de balie. | Anahtarınızı resepsiyondan alırsınız. | danışma masası | MISMATCH | "danışma masası" is only the information desk; the sentence (collecting a key) uses the front desk / reception sense, which en "front desk" names. Clash: "resepsiyon" alone is the gloss of noun-receptie, so it is added after the current text, not instead of it. | danışma masası, resepsiyon | OWNER |
| verb-mixen | tr | Ik ga de soep in de pan mixen. | Çorbayı tencerede blenderdan geçireceğim. | mikserle karıştırmak | OK | Same sense (mixing with an electric kitchen device); Dutch "mixen" covers mixer and blender, and "blenderdan geçirmek" is the soup idiom of the sentence. Optional style: "mikser/blenderla karıştırmak"; "blender" is in no tr gloss. | | |
| noun-airfryer | tr | In de airfryer kun je aardappels bakken zonder olie. | Airfryer'da patatesleri yağ kullanmadan pişirebilirsin. | yağsız fritöz | OK | Same appliance; the owner's fix removed the double "without oil" from the sentence, not a sense problem. "airfryer" as gloss would show the Dutch answer, so keep "yağsız fritöz". | | |
| verb-bedriegen | tr | Hij vertelt niet de waarheid, hij wil mij bedriegen. | Doğruyu söylemiyor, beni kandırmak istiyor. | aldatmak | OK | "aldatmak" names deceiving as its first sense; the cheating-on-a-partner reading is verb-vreemdgaan "(eşini) aldatmak", already marked apart. Optional style: "kandırmak, aldatmak" ("kandırmak" is in no tr gloss). | | |
| verb-uitlachen | tr | Als ik val, mogen jullie mij niet uitlachen. | Düşersem bana gülmemelisiniz. | alay etmek | OK | "alay etmek" (to mock) is the sense of uitlachen; "bana gülmek" in the sentence is that sense in context. "gülmek" is the gloss of verb-lachen, so keep "alay etmek". | | |
| adj-fanatiek | tr | Hij sport elke dag, hij is heel fanatiek. | Her gün spor yapıyor, çok tutkulu. | fanatik | MISMATCH | Turkish "fanatik" means a zealot (bağnaz), negative; the sentence uses the Dutch everyday sense, very keen and dedicated (owner accepted "çok tutkulu"). Clash: "tutkulu" alone is the gloss of adj-bevlogen and "hırslı" of adj-ambitieus; "hevesli" is in no tr gloss. Alternative without overlap: "çok hevesli". | hevesli, tutkulu | OWNER |
| verb-beledigen | tr | Ik wilde je niet beledigen met die grap. | O şakayla seni gücendirmek istemedim. | hakaret etmek | OK | Same sense (to insult, offend someone); the owner's "gücendirmek" softens the register after a joke, and the en sentence keeps "insult". Optional style: "hakaret etmek, gücendirmek" ("gücendirmek" is in no tr gloss; "incitmek" is verb-kwetsen). | | |
| verb-juichen | tr | De mensen juichen als hun team scoort. | Takımları gol atınca insanlar sevinç çığlıkları atıyor. | tezahürat yapmak | MISMATCH | "tezahürat yapmak" is supporters' chanting; juichen is to shout with joy, the sense of the owner-accepted sentence (and of juichen outside sport). Overlaps, not clashes: verb-gillen "çığlık atmak", noun-blijdschap "sevinç"; the full text is in no tr gloss. | sevinç çığlıkları atmak | FIX |
| adj-soepel | tr | Een danser moet heel soepel zijn. | Bir dansçının çok esnek olması gerekir. | kıvrak | MISMATCH | "kıvrak" is lively, nimble (atik); the sentence uses supple, flexible (owner: "esnek"), as en "supple". Clash: "esnek" alone is the gloss of adj-flexibel, so the current word stays as the second part to keep the two apart (en keeps them apart as "supple" / "flexible"). | esnek, kıvrak | OWNER |
| adj-stoer | en | Op zijn motor ziet hij er heel stoer uit. | He looks very cool on his motorbike. | tough | OK | "tough" (rugged, macho) is the stoer sense the sentence uses; "cool" is the idiomatic sentence wording of the same look. Optional style: "tough, cool" ("cool" alone is in no en gloss; adj-koel is "cool (slightly cold)"). | | |
| verb-knuffelen | en | Ik heb je gemist, ik wil je knuffelen. | I missed you, I want to hug you. | to cuddle | OK | Same sense (an affectionate embrace); knuffelen covers hug and cuddle. Optional style: "to hug, to cuddle" ("to hug" is in no en gloss; verb-omhelzen is "to embrace"). | | |
| noun-hekel | en | Ik heb een hekel aan regen. | I hate rain. | dislike | OK | The noun gloss names the sense; "een hekel hebben aan" is rendered as "hate" in the sentence. "hate" is verb-haten "to hate", so keep "dislike" (noun-afkeer is "aversion"). | | |
| verb-losmaken | en | Wil jij deze knoop voor mij losmaken? | Will you undo this knot for me? | to loosen | MISMATCH | "to loosen" is to make less tight; the sentence undoes the knot (owner: "loosen" to "undo"), as the tr gloss "(düğümü) çözmek" says. "undo" is in no en gloss; "knot" only in verb-doorhakken "to cut (the knot)", a different sense. | to undo (a knot) | FIX |

**Summary:** 8 OK, 5 MISMATCH (noun-balie tr, adj-fanatiek tr, verb-juichen tr, adj-soepel tr, verb-losmaken en); of the
mismatches 2 FIX (verb-juichen "sevinç çığlıkları atmak", verb-losmaken "to undo (a knot)") and 3 OWNER with a
recommended text (noun-balie "danışma masası, resepsiyon": "resepsiyon" is noun-receptie; adj-fanatiek "hevesli,
tutkulu": "tutkulu" is adj-bevlogen; adj-soepel "esnek, kıvrak": "esnek" is adj-flexibel).
