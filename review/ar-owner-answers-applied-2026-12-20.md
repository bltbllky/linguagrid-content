# ar owner answers applied, 2026-12-20 (P-466)

Owner, 2026-12-20, relayed by the coordinator ("Önerin gibi"):
- B1/B2 G2 to G6 (`review/ar-b1-b2-owner-page-g2-g6.md`): "Tier 1: all yes. Tier 2: all accept."
- A2 (`review/ar-a2-owner-page.md`): "Global rules: accept. Tier 1: all yes. Tier 2: all accept. Tier 3: accept all recommendations."
  Sense answers: aarde = soil, attractie = ride (as on the page, and 12-15 item 15).

Nothing imported. `reviewed` and `review_source` are unchanged (false for every row below). `ar` stays excluded from the release.
Native spot-check reads (ADR-019) are still to come before any `ar` A2, B1 or B2 word is marked reviewed.

## Decision columns filled
| sheets | rows | filled | left empty |
|---|---|---|---|
| `ar-b1-3-owner.csv` to `ar-b1-7-owner.csv`, `ar-b2-1-owner.csv` to `ar-b2-8-owner.csv` (b2-9, b2-10 header only) | 38 | 38 | 0 |
| `ar-a2-1-owner.csv` to `ar-a2-6-owner.csv` | 81 | 81 (80 on 2026-12-20, `verb-afvallen` on 2026-12-21) | 0 |

Vocabulary follows the G1 sheets (`ar-b1-1-owner.csv`, `ar-b1-2-owner.csv`): `yes: ...` for Tier 1, `accept: ...` for Tier 2 and 3,
then `change to <text>`, `fix stays (<text>)`, `keep <text>`, `keep article de|het, text stays (<text>)`, or the swap.

**Answered 2026-12-21: afvallen (A2 row 2.4) keeps tanwin.** Owner, directly in the PM session: "tamam onerılen tenvınlı bıcım ıle devam". The text is
unchanged, only the `decision` cell is filled; so all 81 A2 rows are now decided. It is an exception to global rule b for this row only.
State on 2026-12-20, kept for the record: afvallen was not answered. Its text `خَسِرَ وَزْنًا` and its empty `decision` cell are untouched. The page asks
the owner to name one form: keep tanwin `خَسِرَ وَزْنًا`, or pause form `خَسِرَ وَزْن` (global rule b).

## Texts changed in `data/translations/ar.json` (23 entries)
Predicted by the pages: B1/B2 5 (page: "change the text in 5 rows"); A2 16 changes + 1 swap moving 2 words (praktisch, handig) = 18. Total 23.
Actual: 5 + 18 = 23.

| # | page row | id | old | new | English |
|---|---|---|---|---|---|
| 1 | G2-G6 1 | noun-soap | مُسَلْسَلٌ دِرَامِيّ | مُسَلْسَلٌ تِلْفِزْيُونِيٌّ طَوِيل | long-running TV serial |
| 2 | G2-G6 2 | verb-laden | حَمَّلَ الْبَضَائِع | حَمَّلَ الصَّفْحَة | to load (a page); category unchanged |
| 3 | G2-G6 3 | verb-terugsturen | أَعَادَ إِرْسَال | أَرْجَعَ بِالْبَرِيد | to send back by post |
| 4 | G2-G6 4 | adj-stoer | جَرِيء | قَوِيُّ الْمَظْهَر | tough-looking |
| 5 | G2-G6 7 | noun-poppodium | قَاعَةُ مُوسِيقَى | قَاعَةُ حَفَلَاتِ الْبُوب | pop concert hall |
| 6 | A2 1.1 | noun-manager | مَسْؤُول | مُدِيرُ قِسْم | department manager |
| 7 | A2 1.2 | noun-personeel | طَاقَم | طَاقَمُ الْعَمَل | work staff |
| 8 | A2 1.4 | noun-keuze | خِيَار | اِخْتِيَار | choice |
| 9 | A2 1.5 | verb-lenen | اِسْتَعَارَ | اِقْتَرَضَ | to borrow (money) |
| 10 | A2 1.6 | noun-halte | مَوْقِف | مَوْقِفُ حَافِلَة | bus stop |
| 11 | A2 1.7 | noun-dijk | سَدّ | سَدٌّ تُرَابِيّ | earth embankment |
| 12 | A2 1.15 | noun-pond | رِطْل | نِصْفُ كِيلُو | half a kilo |
| 13 | A2 1.16 | noun-lengte | طُول | طُولُ الْقَامَة | body height |
| 14 | A2 1.17 | noun-aarde | كَوْكَبُ الْأَرْض | تُرْبَة | soil |
| 15 | A2 1.18 | noun-attractie | مَعْلَمٌ سِيَاحِيّ | لُعْبَةُ مَلَاهٍ | fairground ride |
| 16 | A2 1.19 | adj-praktisch | ذُو طَابَعٍ عَمَلِيّ | عَمَلِيّ | practical (swap) |
| 17 | A2 1.19 | adj-handig | عَمَلِيّ | سَهْلُ الِاسْتِعْمَال | handy, easy to use (swap) |
| 18 | A2 1.20 | verb-vechten | قَاتَلَ | تَعَارَكَ | to brawl, scuffle |
| 19 | A2 3.1 | adj-ongezond | غَيْر صِحِّيّ | غَيْرُ صِحِّيّ | case vowel (rule a) |
| 20 | A2 3.2 | noun-koek | بِسْكُوِيت | بَسْكَوِيت | loanword vowels |
| 21 | A2 3.3 | verb-logeren | بَاتَ كَضَيْف | بَاتَ ضَيْفًا | to stay as a guest |
| 22 | A2 3.4 | noun-hemd | فَانِلَّة | قَمِيصٌ دَاخِلِيّ | undershirt |
| 23 | A2 3.8 | noun-partner | شَرِيك | شَرِيكُ الْحَيَاة | life partner |

Kept as they are (yes = keep or fix stays): B1/B2 nuchter, uitvallen, huisman and all 30 Tier 2 rows; A2 the other 64 answered rows (81 answered minus 16 changes and the praktisch swap).
No text was restored (no "no" answers). No article, category or non-`ar` file changed. Each new text was checked against every other
`ar` text for an exact or vowel-only clash before the change (none); `npm run validate` shows the same 5 `ar` vowel-only warnings as before.

## Follow-ups noted on the pages (no action asked)
- gewaagd may now take the freed `جَرِيء` (G2-G6 page, note 1); not changed.
- pond: Arabic now says half a kilo while en says "pound" (A2 page, row 1.15).
- boodschap keeps `رِسَالَة`; bericht still needs another text later (A2 page, row 1.8).
