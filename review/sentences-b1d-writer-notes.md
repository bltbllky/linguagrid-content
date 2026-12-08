# T-483d: B1 batch 4, writer's notes (150 words, 150 rows written)

Date 2026-12-08. Writer only; the independent fit check, the four blind passes, DeepL and the import have not run.
All rows are `reviewed: false`, no `review_source`. Stacked on batch 3 (`content/T-483c-b1-batch3`, PR #152, itself on
#151 and #149; owner's exception of 2026-12-08); no row of the pilot or of batches 1 to 3 was changed (the diff against
that branch has additions only).

## Range and order
The order is batch 1's: the B1 words of `data/words-own.json` in file order, minus the pilot ids. Batch 4 is items 451 to
600 of that list: `noun-marktaandeel` to `noun-wifi` (12 economy-business, 53 environment-nature, 47 traffic-travel,
38 technology-internet; the batch ends inside technology-internet). **Batch 5 starts at `verb-scannen`,
`noun-computerspel`, `noun-cookie`.**

## Numbers
| Measure | Value |
|---|---|
| Words in the range | 150 |
| Rows written | 150: 96 de-nouns, 16 het-nouns, 35 verbs, 3 adjectives (12 economy-business, 53 environment-nature, 47 traffic-travel, 38 technology-internet) |
| Skipped as sensitive | 0 |
| "No suitable sentence" | 0 |
| `cloze: false` | 0 (candidates for the fit check below) |
| Token check, first pass | 117 of 150 (78%) |
| After rewrites | 150 of 150; 32 rows took one rewrite, 1 row two (`noun-woestijn`); none is left for a human |
| Length | 5 to 9 tokens, at most 61 characters |
| Distractor cap | no word above 7 uses over the 684 B1 rows (script). At 7 after this batch: `bloeien`, `zaaien`, `oogsten`, `helm`, `oplader` (`smelten` and `bewolkt` were already at 7 and were not used). At 6: `kabel`, `microfoon`, `accu`, `opladen`, `geit`, `neerslag`, `gordel`, `zitplaats`, `veerboot`, `luchtvaart`, `kostprijs`, `schriftelijk`; `recessie` stays at 6 (not used) |

First-pass rejects were almost all tokens that are in no list. Avoid them in batch 5: `hele`, `zelf`, `nooit`, `bijna`,
`weinig`, `genoeg`, `beter`, `elkaar`, `terug`, `eerste`, `tweede`, `meeste`, `soort`, `vorm`, `volgens`, `beneden`,
`rechtdoor`, `graden`, `vannacht`, `vooral`, `prettig`, `leeft` (the verb `leven`), `bestaat`, `daalt`, `vertrekt`,
`varen`, `steken`, `verbinden`, `gestolen`, `koeien`, `tas`, `rug`, `boeken`, `fietsers`, `stoplicht`, `vliegveld`,
`bankpas`, `eenvoudig`, and `-s` plurals of loan words (`restaurants`, `telefoons`, `apps`, `cafés`; `computers`,
`hotels`, `televisies` pass). Hence `luchthaven`, `paarden`, `laptop`, "rood licht". 9 rejects were sentences of 10 tokens.
No row uses an apostrophe plural (`auto's`): the file has none so far, so those sentences were rewritten.

## Sensitive and touchy
Nothing in this range is of the kind the owner's rule names (death, violence, crime against a person), so no word was
skipped. Touchy, written with a neutral sentence, may be dropped (the owner has not yet ruled on the lists of batches 2
and 3): `noun-aardbeving` (a definition: the ground moves), `noun-overstroming` (water in the street), `noun-orkaan`
(a definition), `noun-botsing` (a broken car), `verb-botsen` ("Pas op, anders ..."), `noun-hacker` (wants to steal a
password), `noun-kerncentrale` (supplies electricity). None of them names a victim.

## Distractors
B1 only, same part of speech, same article for nouns (checked by script against `data/words*.json` and
`data/annotations.json`), same field as the target except the 15 borrowed ones below. After the fit checks of batches 2
and 3 every set is meant to fail inside the clause of the gap; no set is "plausible on purpose", and no frame relies on
a second clause to exclude a distractor. Where a same-kind distractor is used, the sentence states a fact that the
distractor's own meaning contradicts (definition frames, fit-check pattern 4 of batch 3).

Borrowed from another field (15 distractors in 10 rows):
- economy-business has 2 het-nouns, 5 verbs and 2 adjectives: `bankbiljet`, `spaargeld` in `noun-marktaandeel`;
  `uitbetalen` in `verb-concurreren`; `overmaken` in `verb-adverteren`; `contant`, `netto`, `bruto` in
  `adj-winstgevend` (all money-banking).
- environment-nature has 5 het-nouns: `kenteken` in `noun-natuurgebied`, `verkeersbord` in `noun-platteland` and
  `noun-weiland` (traffic-travel; the field's own `weiland`, `natuurgebied`, `platteland` fit each other's frames).
- environment verbs at the cap: `tanken` (traffic-travel) in `verb-verspillen`.
- technology-internet has 2 adjectives: `schriftelijk` (education-courses), `ondiep` (describing) in `adj-draadloos`;
  `mondeling` (education-courses), `contant` (money-banking) in `adj-virtueel`.

For the fit check, the rows I think are weakest:
1. Same-kind distractors against a stated fact: `noun-windmolen` (kerncentrale after "maakt stroom van de wind"),
   `noun-orkaan` (aardbeving, hittegolf, droogte in a definition), `noun-aardbeving` (hittegolf, regenbui),
   `noun-tijger` (geit, mier, duif after "een groot dier dat vlees eet"), `noun-mier` (beer, tijger, geit after
   "heel klein"), `noun-vlinder` and `noun-duif` (animals that cannot fly after "vliegt"), `noun-geit` (duif, teek,
   mier after "de melk van een"), `noun-wesp` (vlinder, schildpad, geit after "geel en zwart en kan prikken"),
   `noun-helikopter` (truck, veerboot, brommer after "vliegt"), `noun-hittegolf` and `noun-vorst` (each other),
   `noun-overstroming` (droogte), `noun-duurzaamheid` and `noun-vervuiling` (each other, definition frames).
2. "Door de ..." and "Tijdens de ..." frames (batch 2 pattern 2), given objects, animals and one opposite, not other
   events: `noun-vorst`, `noun-overstroming`, `noun-opwarming`, `noun-bewolking`, `noun-botsing`, `noun-drukte`,
   `noun-storing`, `noun-hittegolf`.
3. Verbs. Transitive or separable verbs stand only in infinitive slots; finite slots ("In de lente bloeien ...",
   "Oude fabrieken vervuilen ...", "Wij overnachten ...") have non-separable distractors only. Many sets put a
   transitive verb in an intransitive slot or the reverse. Read with care: `verb-zaaien` (verspillen),
   `verb-inzamelen` (bevriezen, afkoelen with "oud papier"), `verb-recyclen` (verspillen; "tot nieuwe flessen" is
   inside the clause), `verb-verspillen` (the second clause "eet je bord leeg" is not needed for the exclusion, but it
   is there), `verb-opstarten` and `verb-crashen` (a laptop as subject), `verb-laden` (klikken), `verb-activeren`
   (herstarten), `verb-leasen` (oversteken, instappen with "een auto"), `verb-opstijgen` (verdwalen).
4. Bare mass-noun slots: `noun-voorrang` (diesel, drukte, luchtvaart), `noun-diesel`, `noun-warmte`, `noun-neerslag`,
   `noun-stikstof`, `noun-vervuiling`, `noun-duurzaamheid`; all distractors there are mass or abstract nouns.
5. A thing in a person, place or vehicle slot (easy): `noun-accountant`, `noun-aanbieder`, `noun-ontwikkelaar`,
   `noun-hacker`, `noun-provider`, `noun-voetganger`, `noun-bedrijfstak` (people in a sector slot), `noun-chip`
   (people), and most traffic and technology object rows.
6. Small het pools: `noun-toetsenbord`, `noun-wachtwoord`, `noun-beeldscherm` use the field's other four het-nouns;
   `noun-drinkwater` uses `weiland`, `platteland`, `natuurgebied`.
7. `cloze: false` candidates if the fit check finds no clean set: `adj-draadloos`, `adj-virtueel` and
   `adj-winstgevend` (each has at most one distractor of its own field).

Dutch notes: `noun-filter` is stored as `de filter` (Van Dale has `de` and `het`; the sentence uses "deze filter");
`noun-wesp` uses `prikken` for a wasp's sting because `steken` is in no list; `noun-zadel` and `noun-wiel` are
het-nouns of traffic-travel.

For batch 5: technology-internet continues (56 words in the field; 2 adjectives, 5 het-nouns). Unused so far and free:
`innovatie`, `import`, `innovatief`, `aanbieder`, `winstgevend`, `botsen`, `motorfiets`, `inhalen`, `mobiliteit`,
`stadscentrum`, `afslaan`, `camper`, `tankstation`, `navigatie`, `apparatuur`, `downloaden`, `laden`, `activeren`,
`beveiliging`, `beveiligen`, `tablet`, `programmeren`, `elektronica`, `doorsturen`, `wifi`, `scannen`, `uploaden`.

## Translations
Written by the writer, no machine translation. They follow the stored word glosses where the sentence allows it. Places
where the sentence text departs from the gloss or is a choice the blind passes may read differently:
- `noun-aanbieder`: tr "sağlayıcı", en "provider"; `noun-provider`: tr "internet sağlayıcımı", en "internet provider".
- `noun-bedrijfstak`: en "branch of industry" (the gloss; a reader may write "sector" or "industry").
- `verb-zaaien`: tr "tohumunu ekmelisin" (gloss "tohum ekmek").
- `verb-bevriezen`: tr "buz tutabilir" (the gloss); a reader may write "donabilir".
- `noun-vorst`: tr "don"; `noun-warmte`: tr "ısı", en "warmth"; `noun-opwarming`: tr "ısınması", en "warming".
- `noun-streek`: tr "yöre", en "region"; `noun-oever`: en "bank of the river".
- `noun-schildpad`: tr "çok uzun yaşayabilir" for "kan heel oud worden".
- `verb-botsen`: tr "çarpacağız" (gloss "çarpışmak"), en "collide with that tree".
- `noun-drukte`: tr "kalabalık", en "heavy traffic" (gloss "crowds (busy time)").
- `noun-truck`: en "lorry", `noun-tankstation`: en "petrol station", `noun-afrit`: en "exit off the motorway"
  (British English, as the glosses).
- `noun-omweg`: tr "yolu uzatmak zorundayız" (gloss "dolambaçlı yol").
- `verb-leasen`: tr "uzun süreli araba kiralayabiliyorum" (the gloss), "Bij mijn werk" is tr "iş yerim üzerinden",
  en "Through my work".
- `verb-overnachten`: tr "geceyi ... geçiriyoruz", en "are spending the night".
- `noun-camper`: tr "motokaravan", en "camper van"; `rijden` is tr "yolculuk edebiliriz", en "drive".
- `verb-opstarten`: tr "açılmıyor" (gloss "başlatmak"); `verb-crashen`: tr "çöküyor"; `verb-herstarten`: `vastloopt`
  is tr "donarsa", en "freezes".
- `verb-beveiligen`: tr "korumalısın" (gloss "güvenliğini sağlamak"), en "secure".
- `verb-laden`: tr "yüklenmesi" (a page loading).
- `noun-accu`: tr "batarya", en "battery" (gloss "rechargeable battery").
- `noun-wifi`: tr "kablosuz internetin şifresi" (the gloss), en "the wifi password".
- `adj-draadloos`: en "headphones are" (plural for the Dutch singular `koptelefoon`).
- `noun-elektronica`: en "electronics ... are broken".

## Checks (run in the worktree)
- `npm run sentence-check -- --file data/sentences/sentences.json`: 684 of 684 pass (100 pilot + 150 + 140 + 144 + 150).
- `npx tsx scripts/cli/validate.ts --stage sentences`: valid; 684 sentences, tr and en 584 translated, 0 reviewed.
- `npm run typecheck`: clean. `npm run validate`: content and audio valid. `npm test`: 483 of 483 pass, coverage 99.84% lines.
- `git diff origin/content/T-483c-b1-batch3...HEAD --numstat`: 1,650 + 750 + 750 added lines in the three data files, 0 deletions.

## Next steps (not the writer's)
Fit check on all 150 rows, then the blind sheets `review/sentences-b1d-{tr,en}-blind-{nl,pivot}.csv` (export as
`review/sentences-b1a-README.md` says, filtered to this batch's ids), the four blind passes, the compare step, DeepL and
the owner sheet.
