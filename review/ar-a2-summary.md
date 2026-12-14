# ar A2: summary of the six batches (T-573, 2026-12-14)

All 988 A2 words have an Arabic text (`npm run validate`: `ar A2: 988 translated, 0 reviewed / 988`). Each batch ran the same
steps: writer, independent second editor (fit check), blind pivot pass, blind Dutch pass (both committed before any comparison),
compare step with fixes where two independent readers agreed, owner sheet and a 20-word native-read sample. DeepL was not read
in any batch (`DEEPL_API_KEY` not set), so every finding row went to the owner and `three-readers` released nothing. Nothing is
imported yet; `reviewed` is `false` on all 988 rows.

## Counts per batch
| batch | words | ids | pivot match/close/mismatch | blind Dutch match/close/mismatch | article disagreements | fixes applied | findings wrong/unsure/style | OK | owner | PR |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 165 | noun-behandeling .. noun-bank | 156/9/0 | 136/26/3 | 0 | 4 + 8 style (PM) | 1/11/8 | 153 | 12 | #176 |
| 2 | 165 | noun-hulp .. noun-wind | 159/6/0 | 134/29/2 | 1 | 11 | 3/15/2 | 147 | 18 | #177 |
| 3 | 165 | noun-zand .. verb-worden | 154/11/0 | 132/32/1 | 1 | 5 | 1/8/0 | 156 | 9 | #178 |
| 4 | 165 | verb-blijven .. noun-piloot | 151/14/0 | 130/34/1 | 0 | 4 | 1/5/0 | 159 | 6 | #179 |
| 5 | 165 | noun-perron .. adj-vreselijk | 159/6/0 | 133/31/1 | 3 | 7 | 1/15/0 | 149 | 16 | #180 |
| 6 | 163 | adj-eng .. adj-vervelend | 152/11/0 | 119/41/3 | 0 | 13 | 5/15/0 | 143 | 20 | #181 |
| **all** | **988** | | **931/57/0** | **784/193/11** | **5** | **44 + 8 style** | **12/69/10** | **907** | **81** | |

Released by `three-readers` (ADR-019): none in any batch. Spot checks: one 20 + 30 sheet per batch
(`review/ar-a2-<n>-spot-check.csv`), drawn from the `OK` rows; the tally forced 50 in none.

## Owner sheets (81 rows)
`review/ar-a2-1-owner.csv` 12, `ar-a2-2-owner.csv` 18, `ar-a2-3-owner.csv` 9, `ar-a2-4-owner.csv` 6, `ar-a2-5-owner.csv` 16,
`ar-a2-6-owner.csv` 20. Each row has our text, both blind readings, the second editor's verdict, a suggested text and a
recommendation. About one hour in all, plus six 20-word native reads (about 20 minutes each).

## The 12 style and sense rules settled
1. MSA, fully vowelled, NFC, no tatweel; `ة` and long-vowel letters unmarked; a final shadda kept.
2. Pausal citation form: no case ending or tanwin on the last word.
3. Nouns indefinite singular without `ال`; a definite second term only in a fixed set phrase (`كُرَةُ الْقَدَم`, `مَعْدِنُ الذَّهَب`,
   `حَدِيقَةُ الْحَيَوَان`).
4. In a noun-adjective or idafa phrase the first word carries its case vowel (`حَدِيقَةٌ عَامَّة`, `طَبِيبُ أَسْنَان`; PM 2026-12-13).
5. A final noun object after a verb is in the pause form (`رَكِبَ دَرَّاجَة`, `طَرَقَ الْبَاب`; PM call, batch 2).
6. Defective nouns and adjectives in the indefinite tanwin form (`نَادٍ`, `مُغَنٍّ`, `مُتَسَاوٍ`, `مُرْتَخٍ`).
7. Maqsur nouns without tanwin (`ذِكْرَى`, `كُمَّثْرَى`); no text starts with a sukun (`غِرَام`).
8. Verbs 3rd person masculine singular past, with their governed preposition where needed (`حَلَمَ بِ`); otherwise a short verb plus
   object; a pronoun suffix keeps its vowel (`سَجَّلَ اِسْمَهُ`).
9. Adjectives masculine singular.
10. No exact or vowel-only twin of another `ar` row: one of the pair gets a qualifier or a phrase. Accepted warnings: werken/werk,
    bakken/brood, les/studeren, helpen/onderarm, and breedte/symptoom (owner row in batch 6).
11. Sense follows the owner's decisions (`review/owner-*.md`) and the en/tr prompt at A2: the everyday sense, not a rare or formal
    one (stiekem secretly, afzetten drop off, opnemen answer the phone, geloven `صَدَّقَ`, schelen `اِكْتَرَثَ`).
12. Position nouns are nouns, not prepositions: the six -kant words follow kant `جَانِب` + adjective (batch 6).

## Open questions across batches
- **Sense conflicts (batch 5):** aarde (tr toprak soil, ar planet `كَوْكَبُ الْأَرْض`; recommend `تُرْبَة`), attractie (tr eğlence
  aracı ride, ar tourist sight `مَعْلَمٌ سِيَاحِيّ`; recommend `لُعْبَةُ مَلَاهٍ`). Batch 6 adds broodje (en bread roll, tr sandviç).
- **Batch 1 rows that differ from the later rules:** ongezond `غَيْر صِحِّيّ` lacks the case vowel on the first word (rule 4;
  suggested `غَيْرُ صِحِّيّ`, an open owner row); afvallen `خَسِرَ وَزْنًا` has tanwin on its final object (rule 5; pause form
  `خَسِرَ وَزْن`; the applied fix is an open owner row). Both are best settled when the owner answers the batch 1 sheet.
- **handig / praktisch (batch 6):** the cleaner option moves handig to `سَهْلُ الِاسْتِعْمَال` and gives praktisch `عَمَلِيّ`.

## Next steps
1. The owner answers the six owner sheets and the six native-read samples (`decision` and `result` columns).
2. Per batch, in order, the PM runs `npm run import-roundtrip` with the owner's file in the same PR (ADR-012); the owner's
   changes are applied by the import, not by hand.
3. When all six batches are imported and the spot checks pass, the owner decides whether `ar` A2 is released (today `ar` stays
   excluded; no manifest or release change before that decision).
