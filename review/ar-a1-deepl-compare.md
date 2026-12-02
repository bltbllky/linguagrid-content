# Arabic A1: full DeepL comparison (2026-12-02)

**Why this check:** no one on the team reads Arabic (ADR-032). As for uk, DeepL reads every row as a third, independent
reader. The owner gets only the rows the round trip flags (ADR-012 rule 5) and sees DeepL's reading as advisory. As for uk, DeepL on every row replaces the owner's spot check (owner decision 2026-12-02).

## Words (408)

**Method:** `npm run mt-check -- --live --lang ar --ids <all 408 A1 ids>` (`--live` reads `data/translations/ar.json`, which no
release contains). It sent each Dutch word to DeepL (nl→ar; 9 requests, 3,039 characters). Before the run the account had used
125,797 of 1,000,000 characters. Nouns carried their article. DeepL writes Arabic without vowel marks and usually with the
article ال. So a script removed the vowel marks, the leading ال, brackets and the hamza seat on alef from both texts. It
counted the texts as the same when they were equal or shared the head word. The raw output stays in the git-ignored
`review/mt-check/`. The reading is in the `deepl` column of `review/ar-a1-result.csv`. `deepl_same` is left blank:
`three-readers` reads "yes" as released.

**Result:**

| Outcome | Rows | What it means |
|---|---|---|
| Same | 288 | DeepL wrote our word (vowel marks and ال aside). |
| Different | 120 | Listed with the editor verdict in `ar-a1-deepl-compare.csv`. |

**The 120 different rows:**

| Verdict | Rows | Examples |
|---|---|---|
| Keep: same root, other form | 70 | DeepL gave a verbal noun for a bare Dutch verb (`كَتَبَ` and الكتابة, `نَامَ` and النوم), a present tense (`رَأَى` and يرى), an adverb for an adjective (`سَرِيع` and بسرعة, `بَطِيء` and ببطء), or a plural (`أَجَابَ` and الإجابات). |
| Keep: synonym | 30 | `بَيْت` and المنزل, `عَائِلَة` and الأسرة, `قُمَامَة` and النفايات, `حَاسُوب` and الكمبيوتر, `سِرْوَال` and البنطال, `صَفّ` and الفصل. |
| Keep: DeepL wrong sense | 20 | bord "board", gerecht "court", wortel "root", voet "base", links "links", heet "is called", duur "duration", hoeven "fields", drukken "printing", rond "around", bezig "in progress", gelukkig "luckily", zijn "he", liggen "is located", glas (the material), rust "calm", ring "loop", agenda (of a meeting), dik "thick", feestdag "feast day". DeepL saw a bare word. Our text follows the owner-reviewed en/tr sense, and the blind pivot confirms it. |
| Changed by the editor | 0 | No text was changed. |

No DeepL reading pointed to an error in our text. Two readings back up a pre-check choice:
- pan: المقلاة (frying pan), where we wrote `قِدْر` (pot, tr tencere);
- hangen: معلقة (hanging), where we wrote `عَلَّقَ` (to hang something).

Both stay. en "pan" and "to hang" cover both senses, and the pivot matched.

## Category titles (15)

mt-check reads words only. So the 15 English A1 titles went to DeepL in one request from a small script outside the repository
(en→ar, 184 characters). In 10 titles DeepL wrote our text (vowel marks and ال aside). In 5 it wrote something else, and we
keep our text:
- People and family: DeepL الأشخاص والأسرة, a synonym.
- Home: DeepL الصفحة الرئيسية, "home page", the wrong sense.
- Food and drink: DeepL الأطعمة والمشروبات, the plurals of the same roots.
- City and transport: DeepL النقل. We keep `الْمُوَاصَلَات`, the everyday word for getting around.
- Communication: DeepL الاتصالات, "telecommunications". We keep `التَّوَاصُل`.

**Editor verdict per title:** all 15 OK.

**Limit:** this is a machine-plus-editor check, not a native speaker's review. It catches wrong senses and wrong words. It does
not judge the vowel marks: DeepL writes none.
