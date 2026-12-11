# T-483e: B1 batch 5, writer's notes (150 words, 149 rows written)

Date 2026-12-11. All rows are `reviewed: false`, no `review_source`. Built on content main `efbeb4d` (batches 1 to 4 merged
with the owner's decisions of 2026-12-11). No row of the pilot or of batches 1 to 4 changed: against `origin/main` the
diff has additions only (1,639 + 745 + 745 lines in the three data files, 0 deletions).

## Range and order
The order is batch 1's: the B1 words of `data/words-own.json` in file order, minus the 100 pilot ids. Batch 5 is items
601 to 750 of that list: `verb-scannen` to `adj-somber` (10 technology-internet, 51 consumer-shopping, 27 food-cooking,
32 relationships-family, 30 feelings-character). Checked from the data, not from the board note: item 600 is
`noun-wifi` (batch 4's last), item 601 is `verb-scannen`. Words of the pilot in this stretch of the word list
(`handleiding`, `koptelefoon`, `router`, `printer`, `aanbieding`, `verpakking`, `mand`, `laars`, `afrekenen`, `alleenstaand`,
`langskomen`, `samenwonen` and others) keep their pilot rows. **Batch 6 starts at the item after `adj-somber`, item 751.**

## Numbers
| Measure | Value |
|---|---|
| Words in the range | 150 |
| Rows written | 149: 62 de-nouns, 23 het-nouns, 37 verbs, 27 adjectives |
| Skipped as sensitive | 1: `noun-uitvaart` (below) |
| "No suitable sentence" | 0 |
| `cloze: false` | 0 |
| Token check, first pass | 131 of 153 drafts (4 drafts were pilot words and were dropped); after rewrites 149 of 149 |
| Length | 5 to 9 tokens, at most 57 characters |
| Distractor cap | no word above 7 uses over the 833 B1 rows (script). At 7 after this batch: `etiket`, `mand`, `mouw`, `opzeggen`, `passie`, `tweedehands` (new) and `printer`, `saus`, `stekker`, `zeep` (one use each here) |

Tokens that are in no list (avoid in batch 6): `vanavond`, `ken` (`kennen`), `wasmachine`, `ophalen`, `wc`, `eieren`,
`chocolade`, `aardbeien`, `ober`, `eerst`, `patat`, `jarig`, `iedereen`, `buurman`, `gelogen`, `snoep`, `alles`,
`publiek`, `cadeaus`.

## Sensitive and touchy (owner's rule 10 of 2026-12-04 and the rulings of 2026-12-11)
Skipped: `noun-uitvaart` (funeral). The reading of "and similar" that the owner kept on 2026-12-11 includes death of a
person (`omkomen`, `verdrinken`, as `overlijden` at A1); a funeral is the same topic. Not used as a distractor.

Touchy, written with a neutral sentence (the owner kept every such word in batches 2 to 4):
`verb-pesten` (a school rule), `verb-bedriegen` (not telling the truth), `noun-haat` (no love any more),
`verb-kwetsen` (words), `adj-gemeen` (laughing at children), `verb-uitlachen` (when I fall), `adj-vijandig` (a meeting),
`noun-tatoeage` (on an arm), `verb-flirten`, `verb-daten`, `verb-adopteren`. None names a victim.

## Distractors
B1 only, same part of speech, same article for nouns, all lemma forms (checked by script against `data/words*.json` and
`data/annotations.json`); same field as the target except 18 borrowed ones in 12 rows:
- relationships-family has 1 het-noun and 3 adjectives: `gezinslid` (menu, assortiment, katoen), `bevriend` (tweedehands,
  houdbaar), `gehuwd` (houdbaar);
- persons fit almost every person frame, so two frames got abstract nouns of the feelings field: `gastheer`, `jarige`
  (`stilte`);
- consumer-shopping verbs fit each other's frames (send, return, cancel), so `ruilen` (proeven, mengen) and `verzenden`
  (mengen, vergeven) borrow; `mixen` (annuleren) because the food verbs are at the cap or fit;
- `exclusief` (zelfgemaakt), `mengsel` (etiket), `kwetsen` (adopteren, verwelkomen), `wantrouwen` (lidmaatschap).

Same-kind distractors kept against a stated fact (definition and age frames): the in-law rows (`kleinzoon`, `schoonzoon`,
`schoonvader`, `schoonmoeder`: other family members contradict "the son of my son" and so on), `kleuter` and `puber`
and `peuter` (age stated), `grootouder`, `verloofde`, `vrijgezel` ("no girlfriend"), `plagen` (`pesten` after "he is not
mean"), `romantisch` (`somber`, `vijandig`, `gemeen` after "gives her roses").

## Translations
Written by the writer, no machine translation. Places where a blind reader may choose another word:
- tr follows the natural word where the gloss is a dictionary form: `reparatie` "tamiri" (gloss "onarım"),
  `assortiment` "ayakkabı çeşidi" (gloss "ürün yelpazesi"), `streamen` "internetten film izlemek", `ruilen`
  "değiştirmek" (gloss "takas etmek"), `verwelkomen` "hoş geldin demek".
- tr keeps the gloss: `frustratie` "hüsran", `gevuld` "dolu", `mixen` "mikserle karıştırmak", `airfryer` "yağsız fritöz",
  `uitlachen` "alay etmek", `kleuter` "anaokulu çağında", `wantrouwen` "güvensizlik".
- en: `ontvangst` "After receipt of the parcel", `exclusief` "excludes", `jarige` "the one whose birthday it is",
  `opvoeding` "Raising children", `geliefd` "much loved by the pupils", `verbazing` "To my astonishment".
- British English as the glosses: colour, jumper, till, DIY store, neighbours.
