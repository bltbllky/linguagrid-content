# Quality sweep of the shipped catalogues, 2026-12 (P-454)

Findings only. Author: content-editor, 2026-12-19. Nothing under `data/`, `release/`, `review/` (other files) or `manifest.json`
was changed; no import was run; no `reviewed` or `review_source` value was touched. Everything not read from a file below is
marked UNVERIFIED.

## 1 Method and counts

**What counts as shipped.** `manifest.json` says `content_version` 7, languages `tr`, `en` and `uk` (`reader_checked: false`),
files `release/7/*`. The app repo pins `linguagridContent.version` 7 in `package.json` (read), so the sweep reads `release/7/`.
That 1.5.x and 1.6.0 both ship with the pin at 7 is UNVERIFIED beyond that pin (no store build was inspected). `ar` is out of
scope (not in the manifest `languages`). `data/translations/uk.json` equals `release/7/translations-uk.json` in text (0 differences
over 4,132 ids).

| | A1 | A2 | B1 | B2 | Total |
|---|---|---|---|---|---|
| NL words in release 7 (`words.json`) | 408 | 988 | 1,164 | 1,572 | 4,132 |

Each of `tr`, `en`, `uk` has 4,132 glosses, none missing, none orphaned, no lemma over 12 letters (script checks, read-only).
Review state in `data/translations/<lang>.json`: tr 3,897 `roundtrip` + 235 `owner`; en 4,019 + 113; uk 4,069 + 63; all `reviewed: true`.

**Tools.** Read-only: `npm run validate` (output: `content is valid`, 14 warnings: 9 shared-gloss warnings for tr/en listed in
2a, 5 for ar, out of scope; unchanged before and after this sweep). No other `npm run` script checks similarity (list read:
validate, test, typecheck, build-site, extract, export-review, import-review, import-roundtrip, mt-check, spot-check,
three-readers, validate-blind-pass, sentence-check, story-check, ar-slice, b1-pool, core, promote-stage, release,
generate-audio; the importers and the release builder were not run). The duplicate and similarity analysis is a throwaway
script outside the repo (`/tmp`), not committed. It compares every gloss of `release/7/translations-<lang>.json` with every other
in the same language, in three classes:

- **exact**: identical text;
- **near**: equal after lower-casing, removing diacritics (NFD), punctuation, brackets' characters and a leading `to `/`a `/`an `/`the `;
- **bracket**: equal only after deleting a bracketed qualifier, for example `sayfa (web)` against `sayfa`.

Risk rank of a pair (my own ordering, for the game that shows one gloss per word):

- **risk 1**: same level and same category id (most likely to meet in one round or grid);
- **risk 2**: same level, different category;
- **risk 3**: different levels.

What the app does with a shared gloss is only partly known. Spec `docs/02-spec.md:640` (odd one out): "no pair of words with the
same translation repeats within a round". For the other games (match, grids, listen, cloze) I did not read the builders:
UNVERIFIED. Treat the pair lists as input for that check, not as proven bugs.

**Counts of pairs** (each unordered pair of words once):

| Lang | exact | near (case, diacritics, `to `) | bracket-only | of which risk 1 |
|---|---|---|---|---|
| tr | 6 | 2 | 161 | 1 exact + 14 bracket |
| en | 3 | 72 (all across parts of speech: `X` against `to X`) | 274 | 1 exact + 20 near + 22 bracket |
| uk | 0 | 1 | 113 | 4 bracket |

(en near: 20 of the 72 are risk 1, 13 risk 2, 39 risk 3. The bracket class is mostly deliberate disambiguation: `sayfa (web)` against `sayfa` shows a bracket to the learner. Only the 40 risk-1 bracket pairs are listed in 2d; risk 2 same-POS ones in 2e; the rest (442 pairs, mostly different levels) are not listed.)

## 2 Duplicates and near-duplicates

Reading guide: a pair is a **legitimate synonym pair** when the two Dutch words mean the same thing (one Dutch word could have been
used for both) and one shared gloss is the honest translation; the cost is only that the learner cannot tell which Dutch word is
meant from the gloss. It is an **ambiguity risk** when the two Dutch words differ in sense, register or form (e.g. `mama` against
`moeder`) and a round or grid may hold both with the same gloss. The odd-one-out builder excludes same-gloss pairs per round
(spec line 640); the others are UNVERIFIED.

### 2a Exact and near pairs, same part of speech (12)
| Lang | Ids | Glosses | Level | Category | POS |
|---|---|---|---|---|---|
| tr | noun-moeder / noun-mama | anne / anne | A1 | a1-people | noun |
| en | noun-huis / noun-woning | house / house | A1 | a1-home | noun |
| tr | noun-boodschap / noun-bericht | mesaj / mesaj | A2 | a2-shopping / a2-services | noun |
| en | noun-boodschap / noun-bericht | message / message | A2 | a2-shopping / a2-services | noun |
| tr | noun-kruising / noun-kruispunt | kavşak / kavşak | B1/A2 | b1-traffic-travel / a2-city-transport | noun |
| tr | adj-gehuwd / adj-getrouwd | evli / evli | B1/A1 | b1-relationships-family / a1-people | adj |
| tr | noun-schema / noun-programma | program / program | B1/A2 | b1-time-planning / a2-free-time | noun |
| tr | noun-vader / noun-papa | baba / baba | A1/A2 | a1-people / a2-people | noun |
| tr | noun-spier / noun-wenkbrauw | kas / kaş | B1/A2 | b1-health-care / a2-health | noun |
| tr | noun-leeftijd / noun-rouw | yaş / yas | A1/B2 | a1-people / b2-feelings-attitudes | noun |
| en | noun-beeldscherm / noun-scherm | screen / screen | B1/A2 | b1-technology-internet / a2-communication | noun |
| uk | verb-werven / verb-aanwerven | набирати персонал / набирати (персонал) | B1/B2 | b1-work-career / b2-work-organisation | verb |

### 2b en near pairs across parts of speech, risk 1 (same level and category; 20 of 72)
| Lang | Ids | Glosses | Level | Category | POS |
|---|---|---|---|---|---|
| en | verb-verven / noun-verf | to paint / paint | B1 | b1-housing-contracts | verb/noun |
| en | noun-export / verb-exporteren | export / to export | B1 | b1-economy-business | noun/verb |
| en | verb-importeren / noun-import | to import / import | B1 | b1-economy-business | verb/noun |
| en | noun-schema / verb-inplannen | schedule / to schedule | B1 | b1-time-planning | noun/verb |
| en | verb-drinken / noun-drank | to drink / drink | A1 | a1-food | verb/noun |
| en | verb-werken / noun-werk | to work / work | A1 | a1-school-work | verb/noun |
| en | noun-rust / verb-rusten | rest / to rest | A1 | a1-body-health | noun/verb |
| en | verb-antwoorden / noun-antwoord | to answer / answer | A1 | a1-communication | verb/noun |
| en | verb-douchen / noun-douche | to shower / shower | A2 | a2-home | verb/noun |
| en | verb-bestellen / noun-bestelling | to order / order | A2 | a2-food | verb/noun |
| en | noun-bezoek / verb-bezoeken | visit / to visit | A2 | a2-daily-verbs | noun/verb |
| en | noun-feest / verb-feesten | party / to party | A2 | a2-free-time | noun/verb |
| en | verb-dansen / noun-dans | to dance / dance | A2 | a2-free-time | verb/noun |
| en | verb-planten / noun-plant | to plant / plant | A2 | a2-nature-weather | verb/noun |
| en | verb-sneeuwen / noun-sneeuw | to snow / snow | A2 | a2-nature-weather | verb/noun |
| en | verb-lachen / noun-lach | to laugh / laugh | A2 | a2-feelings | verb/noun |
| en | noun-droom / verb-dromen | dream / to dream | A2 | a2-feelings | noun/verb |
| en | verb-beloven / noun-belofte | to promise / promise | A2 | a2-communication | verb/noun |
| en | verb-wensen / noun-wens | to wish / wish | A2 | a2-communication | verb/noun |
| en | noun-videogesprek / verb-beeldbellen | video call / to video call | B2 | b2-technology-media | noun/verb |

### 2c tr/uk near (diacritic or bracket-only) pairs
| Lang | Ids | Glosses | Level | Category | POS |
|---|---|---|---|---|---|
| tr | noun-spier / noun-wenkbrauw | kas / kaş | B1/A2 | b1-health-care / a2-health | noun |
| tr | noun-leeftijd / noun-rouw | yaş / yas | A1/B2 | a1-people / b2-feelings-attitudes | noun |
| uk | verb-werven / verb-aanwerven | набирати персонал / набирати (персонал) | B1/B2 | b1-work-career / b2-work-organisation | verb |

### 2d Bracket-disambiguated pairs, risk 1 (40)
| Lang | Ids | Glosses | Level | Category | POS |
|---|---|---|---|---|---|
| tr | noun-rubriek / noun-episode | bölüm (gazete) / bölüm (dizi) | B1 | b1-media-news | noun |
| tr | noun-immigratie / noun-migratie | göç (ülkeye) / göç | B1 | b1-society-politics | noun |
| tr | verb-annuleren / verb-opzeggen | iptal etmek / (aboneliği) iptal etmek | B1 | b1-consumer-shopping | verb |
| tr | noun-patiënt / adj-ziek | hasta (kişi) / hasta | A1 | a1-body-health | noun/adj |
| tr | verb-maken / verb-doen | yapmak (üretmek) / yapmak | A1 | a1-daily-verbs | verb |
| tr | verb-krijgen / verb-nemen | (birinden) almak / almak | A1 | a1-daily-verbs | verb |
| tr | noun-gracht / noun-kanaal | kanal / kanal (gemi yolu) | A2 | a2-city-transport | noun |
| tr | adj-hard / adj-streng | sert / sert (kişi) | A2 | a2-describing | adj |
| tr | verb-laten / verb-afzetten | bırakmak / (arabayla) bırakmak | A2 | a2-daily-verbs | verb |
| tr | noun-echtgenoot / noun-echtgenote | eş (erkek) / eş (kadın) | A1 | a1-people | noun |
| tr | noun-pagina / noun-bladzijde | sayfa (web) / sayfa | A2 | a2-work-study | noun |
| tr | noun-raadgever / noun-consulent | danışman / danışman (kurum) | B2 | b2-work-organisation | noun |
| tr | noun-emigrant / noun-immigrant | göçmen (giden) / göçmen (gelen) | B2 | b2-politics-society | noun |
| tr | noun-annulering / noun-afgelasting | iptal (rezervasyon) / iptal (etkinlik) | B2 | b2-travel-mobility | noun |
| en | noun-uitzicht / verb-bezichtigen | view / to view (a house) | B1 | b1-housing-contracts | noun/verb |
| en | verb-overvallen / verb-beroven | to rob (a bank or shop) / to rob (someone) | B1 | b1-government-law | verb |
| en | verb-doceren / verb-bijbrengen | to teach (lecture) / to teach (instil) | B2 | b2-education-research | verb |
| en | verb-annuleren / verb-opzeggen | to cancel / to cancel (a subscription) | B1 | b1-consumer-shopping | verb |
| en | noun-vriend / noun-vriendin | friend / friend (female) | A1 | a1-people | noun |
| en | noun-tijd / noun-keer | time / time (occasion) | A1 | a1-time | noun |
| en | noun-koek / noun-koekje | biscuit / biscuit (small) | A2 | a2-food | noun |
| en | noun-opdracht / noun-taak | task / task (duty) | A2 | a2-work-study | noun |
| en | noun-gracht / noun-kanaal | canal / canal (for ships) | A2 | a2-city-transport | noun |
| en | noun-verrassing / verb-verrassen | surprise / to surprise (unexpectedly) | A2 | a2-feelings | noun/verb |
| en | adj-duidelijk / adj-helder | clear / clear (bright) | A2 | a2-describing | adj |
| en | noun-brief / noun-letter | letter / letter (of the alphabet) | A2 | a2-communication | noun |
| en | verb-pakken / verb-grijpen | to grab / to grab (snatch) | A2 | a2-daily-verbs | verb |
| en | noun-pagina / noun-bladzijde | page (also online) / page | A2 | a2-work-study | noun |
| en | verb-aflossen / verb-renderen | to pay off (a loan) / to pay off (be profitable) | B2 | b2-money-economy | verb |
| en | noun-klager / noun-aangever | complainant / complainant (to police) | B2 | b2-law-administration | noun |
| en | adj-ambtelijk / noun-beambte | official (civil service) / official (person) | B2 | b2-law-administration | adj/noun |
| en | adj-resoluut / adj-doortastend | resolute / resolute (forceful) | B2 | b2-relationships-behaviour | adj |
| en | verb-bevoordelen / verb-voortrekken | to favour / to favour (unfairly) | B2 | b2-relationships-behaviour | verb |
| en | verb-vreemdgaan / verb-valsspelen | to cheat (on a partner) / to cheat (at a game) | B2 | b2-relationships-behaviour | verb |
| en | adj-berucht / adj-notoir | notorious / notorious (well-known) | B2 | b2-describing | adj |
| en | verb-trotseren / verb-tarten | to defy (brave) / to defy (challenge) | B2 | b2-abstract-verbs | verb |
| uk | noun-man / noun-echtgenoot | чоловік / чоловік (подружжя) | A1 | a1-people | noun |
| uk | verb-maken / verb-doen | робити (виготовляти) / робити | A1 | a1-daily-verbs | verb |
| uk | noun-gracht / noun-kanaal | канал (міський) / канал (судноплавний) | A2 | a2-city-transport | noun |
| uk | noun-pagina / noun-bladzijde | сторінка (сайту) / сторінка | A2 | a2-work-study | noun |

### 2e Bracket-disambiguated pairs, same level, different category, same POS (66)
| Lang | Ids | Glosses | Level | Category | POS |
|---|---|---|---|---|---|
| tr | verb-vergoeden / verb-verwelkomen | (masrafı) karşılamak / (misafiri) karşılamak | B1 | b1-money-banking / b1-relationships-family | verb |
| tr | noun-onderhoud / noun-verzorging | bakım (onarım) / bakım (kişisel) | B1 | b1-housing-contracts / b1-health-care | noun |
| tr | noun-huiseigenaar / noun-gastheer | ev sahibi (mülk) / ev sahibi (davet) | B1 | b1-housing-contracts / b1-relationships-family | noun |
| tr | adj-spoedeisend / adj-dringend | acil (tıbbi) / acil | B1 | b1-health-care / b1-time-planning | adj |
| tr | noun-rechtspraak / noun-oordeel | yargı / yargı (fikir) | B1 | b1-government-law / b1-opinion-communication | noun |
| tr | verb-optellen / verb-inzamelen | toplamak (matematik) / toplamak (bağış, atık) | B1 | b1-education-courses / b1-environment-nature | verb |
| tr | verb-optellen / verb-plukken | toplamak (matematik) / (meyve) toplamak | B1 | b1-education-courses / b1-food-cooking | verb |
| tr | verb-inzamelen / verb-plukken | toplamak (bağış, atık) / (meyve) toplamak | B1 | b1-environment-nature / b1-food-cooking | verb |
| tr | verb-instorten / verb-crashen | çökmek / çökmek (bilgisayar) | B1 | b1-media-news / b1-technology-internet | verb |
| tr | verb-initiëren / verb-inluiden | başlatmak (girişim) / (yeni dönemi) başlatmak | B2 | b2-work-organisation / b2-abstract-verbs | verb |
| tr | verb-annuleren / verb-afzeggen | iptal etmek / (randevuyu) iptal etmek | B1 | b1-consumer-shopping / b1-time-planning | verb |
| tr | verb-opzeggen / verb-afzeggen | (aboneliği) iptal etmek / (randevuyu) iptal etmek | B1 | b1-consumer-shopping / b1-time-planning | verb |
| tr | noun-rij / noun-beurt | sıra / sıra (oyunda) | A2 | a2-shopping / a2-free-time | noun |
| tr | noun-gezicht / noun-honderd | yüz / yüz (sayı) | A1 | a1-body-health / a1-time | noun |
| tr | noun-tong / noun-taal | dil (organ) / dil (lisan) | A1 | a1-body-health / a1-communication | noun |
| tr | verb-toedienen / verb-berokkenen | (ilaç) vermek / (zarar) vermek | B2 | b2-science-health / b2-abstract-verbs | verb |
| tr | noun-markt / noun-zondag | pazar / pazar (gün) | A1 | a1-shopping / a1-time | noun |
| tr | noun-koorts / noun-vuur | ateş (hastalık) / ateş (alev) | A2 | a2-health / a2-nature-weather | noun |
| tr | verb-doorstromen / verb-doormaken | (üst kademeye) geçmek / (zor dönemden) geçmek | B2 | b2-education-research / b2-feelings-attitudes | verb |
| tr | verb-kosten / verb-houden | (fiyatı) tutmak / tutmak | A2 | a2-shopping / a2-daily-verbs | verb |
| tr | adj-zwaar / adj-ernstig | ağır / ağır (hastalık) | A2 | a2-describing / a2-health | adj |
| tr | noun-stem / noun-geluid | ses (insan sesi) / ses | A2 | a2-communication / a2-home | noun |
| tr | verb-blijven / verb-zakken | kalmak / (sınavda) kalmak | A2 | a2-daily-verbs / a2-work-study | verb |
| tr | noun-plaats / noun-grond | yer / yer (zemin) | A2 | a2-city-transport / a2-nature-weather | noun |
| tr | verb-ontduiken / verb-ontwijken | (vergiden) kaçmak / (sorudan) kaçmak | B2 | b2-law-administration / b2-abstract-verbs | verb |
| tr | verb-ontvoeren / verb-mislopen | (insan) kaçırmak / (fırsatı) kaçırmak | B2 | b2-law-administration / b2-abstract-verbs | verb |
| tr | verb-reanimeren / verb-vertolken | canlandırmak (ilk yardım) / (rolü) canlandırmak | B2 | b2-science-health / b2-culture-arts | verb |
| tr | adj-wisselvallig / adj-variabel | değişken (hava) / değişken | B2 | b2-environment-energy / b2-describing | adj |
| tr | noun-statiegeld / noun-borgsom | depozito (şişe) / depozito (kira) | B2 | b2-environment-energy / b2-housing-city | noun |
| tr | verb-berusten / verb-zwichten | (kadere) boyun eğmek / (baskıya) boyun eğmek | B2 | b2-feelings-attitudes / b2-abstract-verbs | verb |
| en | noun-receptie / noun-opvang | reception / reception (of refugees) | B1 | b1-work-career / b1-society-politics | noun |
| en | adj-stug / adj-stroef | stiff (unfriendly) / stiff (awkward) | B2 | b2-relationships-behaviour / b2-describing | adj |
| en | adj-spoedeisend / adj-dringend | urgent (medical) / urgent | B1 | b1-health-care / b1-time-planning | adj |
| en | noun-veroordeling / noun-overtuiging | conviction (court) / conviction (belief) | B1 | b1-government-law / b1-opinion-communication | noun |
| en | verb-zakken / verb-mislukken | to fail (an exam) / to fail (not work out) | A2 | a2-work-study / a2-daily-verbs | verb |
| en | noun-bui / noun-douche | shower (rain) / shower | A2 | a2-nature-weather / a2-home | noun |
| en | noun-opleiding / noun-training | training / training (sport) | A2 | a2-work-study / a2-free-time | noun |
| en | noun-aansturing / noun-regie | direction (of staff) / direction (film) | B2 | b2-work-organisation / b2-culture-arts | noun |
| en | verb-sparen / verb-opslaan | to save / to save (a file) | A2 | a2-shopping / a2-work-study | verb |
| en | noun-hal / noun-zaal | hall (entrance) / hall (large room) | A2 | a2-home / a2-free-time | noun |
| en | noun-dekking / noun-dekmantel | cover (insurance) / cover (front) | B2 | b2-money-economy / b2-law-administration | noun |
| en | adj-ernstig / adj-serieus | serious (grave) / serious (not joking) | A2 | a2-health / a2-describing | adj |
| en | noun-doel / noun-doelpunt | goal (aim) / goal (scored) | A2 | a2-work-study / a2-free-time | noun |
| en | noun-brand / noun-vuur | fire (blaze) / fire | A2 | a2-services / a2-nature-weather | noun |
| en | noun-lengte / noun-hoogte | height (of a person) / height | A2 | a2-people / a2-describing | noun |
| en | verb-doornemen / verb-doormaken | to go through (a text) / to go through (a hard time) | B2 | b2-work-organisation / b2-feelings-attitudes | verb |
| en | noun-gegadigde / noun-aanvrager | applicant (candidate) / applicant (for a permit) | B2 | b2-work-organisation / b2-law-administration | noun |
| en | adj-onzorgvuldig / adj-achteloos | careless (sloppy) / careless (casual) | B2 | b2-work-organisation / b2-relationships-behaviour | adj |
| en | adj-voortvarend / adj-energiek | energetic (quick to act) / energetic | B2 | b2-work-organisation / b2-relationships-behaviour | adj |
| en | noun-storting / noun-statiegeld | deposit (payment) / deposit (on bottles) | B2 | b2-money-economy / b2-environment-energy | noun |
| en | verb-gedogen / verb-dulden | to tolerate (officially) / to tolerate (put up with) | B2 | b2-law-administration / b2-abstract-verbs | verb |
| en | adj-ongegrond / adj-ongefundeerd | unfounded / unfounded (baseless) | B2 | b2-law-administration / b2-thinking-arguing | adj |
| en | noun-kennisgeving / noun-notificatie | notification / notification (on a device) | B2 | b2-law-administration / b2-technology-media | noun |
| en | adj-vreedzaam / adj-vredig | peaceful / peaceful (calm) | B2 | b2-politics-society / b2-feelings-attitudes | adj |
| en | adj-geavanceerd / adj-vergevorderd | advanced / advanced (far along) | B2 | b2-technology-media / b2-describing | adj |
| en | noun-plot / noun-perceel | plot (story) / plot (of land) | B2 | b2-culture-arts / b2-housing-city | noun |
| en | verb-omhelzen / verb-omarmen | to embrace / to embrace (an idea) | B2 | b2-relationships-behaviour / b2-abstract-verbs | verb |
| en | adj-kordaat / adj-stellig | firm (decisive) / firm (adamant) | B2 | b2-relationships-behaviour / b2-thinking-arguing | adj |
| en | verb-treiteren / verb-kwellen | to torment (bully) / to torment | B2 | b2-relationships-behaviour / b2-feelings-attitudes | verb |
| en | adj-gevoelsmatig / adj-intuïtief | intuitive (by feeling) / intuitive | B2 | b2-feelings-attitudes / b2-thinking-arguing | adj |
| uk | adj-sloom / adj-lusteloos | млявий (повільний) / млявий (без бажання) | B2 | b2-relationships-behaviour / b2-feelings-attitudes | adj |
| uk | noun-horloge / noun-klok | годинник (наручний) / годинник (настінний) | A2 | a2-clothes / a2-home | noun |
| uk | verb-bewaren / verb-opslaan | зберігати / зберігати (файл) | A2 | a2-home / a2-work-study | verb |
| uk | noun-slot / noun-kasteel | замок (дверний) / замок (фортеця) | A2 | a2-home / a2-free-time | noun |
| uk | verb-innemen / verb-accepteren | приймати (ліки) / приймати (пропозицію) | A2 | a2-health / a2-communication | verb |
| uk | adj-aangetekend / adj-raadzaam | рекомендований (лист) / рекомендований | B2 | b2-law-administration / b2-thinking-arguing | adj |

### 2f Verdict on the pairs (synonym or ambiguity risk), ranked by chance to meet in one round

| Rank | Pair (language) | Class | Verdict |
|---|---|---|---|
| 1 | `moeder` / `mama`, tr `anne` / `anne` (A1, a1-people) | exact, same level and category | Ambiguity risk. Register differs (mother, mum) and both are A1 in one category: the only tr exact pair at risk 1. validate warns. |
| 2 | `huis` / `woning`, en `house` / `house` (A1, a1-home) | exact, same level and category | Ambiguity risk. The tr glosses differ (`ev`, `konut`), so en is the odd language. validate warns. |
| 3 | `man` / `echtgenoot`, uk `чоловік` / `чоловік (подружжя)` (A1, a1-people) | bracket | Ambiguity risk. The bare gloss of `man` is the head word of the other gloss; tr (`adam` / `eş (erkek)`) and en (`man` / `husband`) are distinct. I do not judge the Ukrainian; I note only that the two uk texts share a head. |
| 4 | `maken` / `doen` (tr `yapmak (üretmek)` / `yapmak`, uk `робити (виготовляти)` / `робити`); `krijgen` / `nemen` (tr `(birinden) almak` / `almak`) (A1, a1-daily-verbs) | bracket | Ambiguity risk: very frequent A1 verbs in one category. en is clean (`to make` / `to do`, `to get` / `to take`). |
| 5 | `pagina` / `bladzijde` (A2, a2-work-study) and `gracht` / `kanaal` (A2, a2-city-transport), tr, en and uk | bracket | Legitimate synonyms, but the learner cannot tell them apart; the bracket helps only when it is read. |
| 6 | en `brief` / `letter`: `letter` / `letter (of the alphabet)` (A2, a2-communication); `tijd` / `keer`: `time` / `time (occasion)` (A1, a1-time) | bracket | Ambiguity risk; the bracket decides. |
| 7 | `boodschap` / `bericht`, tr `mesaj`, en `message` (A2; a2-shopping and a2-services) | exact (tr, en); uk differs (`послання` / `повідомлення`) | Same level, different category: lower chance to meet. Sense question: in a2-shopping `boodschap` is presumably the errand sense (`boodschappen doen`) and the gloss "message" is the other everyday sense. UNVERIFIED (only the category id was read). |
| 8 | `kruising` / `kruispunt` (tr `kavşak`); `gehuwd` / `getrouwd` (tr `evli`); `schema` / `programma` (tr `program`); `vader` / `papa` (tr `baba`); `beeldscherm` / `scherm` (en `screen`) | exact | Mostly legitimate synonyms; each pair differs in level or category (`vader` A1 and `papa` A2 are both `-people` with different category ids). `schema` glossed `program` in tr hides its "schedule" sense (en says `schedule`). |
| 9 | en `X` / `to X` pairs (72, 20 at risk 1, e.g. `werk` / `werken`, `drank` / `drinken`, `sneeuw` / `sneeuwen`) | near | Legitimate: different word class, `to ` marks the verb. Low risk. |
| 10 | tr `kas` / `kaş` (`spier` / `wenkbrauw`), `yaş` / `yas` (`leeftijd` / `rouw`) | near (diacritic only) | Distinct words one mark apart; confusable on a small screen, different levels so no risk-1 meeting. Low risk. |
| 11 | uk `набирати персонал` / `набирати (персонал)` (`werven` B1 / `aanwerven` B2) | near | Same text up to brackets; different level and category. Legitimate synonyms. The only uk near pair; uk has no exact pair. |


## 3 The uk "not cleared" inventory

**What "not cleared" means (the docs' words).** No person who reads Ukrainian has read any of it. The Ukrainian was written by
an agent, checked by round trip (agent readers), by DeepL on every row (owner decision 2026-12-01: DeepL replaces the owner spot
check for uk) and by other programs. `review/uk-native-read-instructions.md` states: "no person who reads Ukrainian has checked it
yet"; the same file says the store text read is a separate job and `docs/release/store-uk.md` keeps "not cleared"
(`docs/release/copy-check-store-uk-1.5.0.md:8-9`). `docs/release/copy-check-uk-ui.md:8` says the UI was judged by the content-editor
agent, "not by a native speaker; the owner cannot read Ukrainian (2026-12-01)" and the catalogue ships under the beta label.
`manifest.json` has `reader_checked: false`. No reader is named (owner checklist `docs/owner-checklist-2026-12-18.md`, row B-5);
the 50-word sheet and the store lines are prepared, nothing is sent. Fix count after a read: UNVERIFIED (no read has happened).

| Area | File (repo) | Count | State and source doc |
|---|---|---|---|
| Word glosses, shipped | `release/7/translations-uk.json` (content) | 4,132: A1 408, A2 988, B1 1,164, B2 1,572; 4,069 `roundtrip` + 63 `owner` rows | Agent round trip, DeepL on all rows, no human Ukrainian reader. `review/uk/{a1,a2,b1,b2}.findings.md`, `review/uk-native-read-instructions.md`. The 63 `owner` rows were decided by the owner, who cannot read Ukrainian (`copy-check-uk-ui.md:8`), with DeepL (`review/uk/b2.findings.md` header). |
| Word glosses, the 50-word read | `review/uk-native-read-sample.csv` (50 rows), key `review/uk-native-read-key.csv` (80 rows: 50 + the 30 extension) | 50 + 30 | Prepared, not read. Rule: 0 or 1 `X` passes, 2 fail (ADR-012 rule 8, ADR-019 rule 5). No uk row in `review/spot-check-tally.csv` (read: no `uk` line). Pack: `review/uk-reader-pack/README.md`. |
| Sentences | none | 0 | Do not exist in uk (ADR-029 rule 7, quoted in `uk-native-read-instructions.md`). `release/7` ships sentence translations for tr and en only (file list in `manifest.json`). |
| UI strings, shipped | `src/i18n/uk.ts` and 18 `src/i18n/sections/*.ts` files (app) | 321 strings checked on 2026-12-02 plus 84 in `uk.ts` (`copy-check-uk-ui.md` summary; the other doc `uk-native-read-list-2026-12.md` says 321 for "the catalogue"; current count UNVERIFIED) | Agent check only; 12 must-fix, 13 style, 4 owner rows O1 to O3 (`copy-check-uk-ui.md` summary; fixes "applied or decided earlier" per the read list). |
| UI strings with an open doubt | `src/i18n/sections/homeFacts.ts:60,61`, `examGoal.ts:182`, `streak.ts:33-35` (app) | 4 (X-1a, X-1b, X-2a, X-2b) | Shipped; "needs a native read; no fix proposed" (`docs/release/copy-check-1.7-draft-strings-2026-12.md:93-100`, as quoted in `docs/04-plan/drafts/uk-native-read-list-2026-12.md` part A). |
| Odd-one-out game strings (1.6) | `docs/release/uk-reader-pack-1.6.md` (app) | 33 shipped (A1 to A33) | Needs a reader; part of the 56-row 1.6 pack. |
| 1.6 pack, other groups | same file | 12 store/1.6.0 rows (2 draft, 10 proposal) + 11 proposals for 1.7 (E1, S1, reminder notifications) | Not shipped (store drafts and proposals). |
| Proposed screen-reader keys | `docs/04-plan/drafts/a11y-keys-wording-proposal-2026-12.md` (app) | 12 (K1 to K12) | Proposals, not wired. |
| 1.7 lines outside the 1.6 pack | `docs/release/copy-check-1.7-draft-strings-2026-12.md` (app) | 5 (P-2, P-6, P-8, P-10 and P-1/P-3 repeats) | Proposals. |
| Store text (1.5.0) | `docs/release/store-1.5.0.json`, `docs/release/store-uk.md`, `docs/release/uk-reader-pack/uk-store-lines-1.5.0.csv` (app) | 10 strings (Play title, short and full description, release notes; App Store name, subtitle, promotional text, keywords, description, what's new) | "not cleared" (`store-uk.md:201`, `copy-check-store-uk-1.5.0.md:8-9`, `docs/release/promo-text-entry-plan.md:29`, `play-1.5.0-rollout-plan.md:38`). Agent check only. Open questions in `copy-check-store-uk-1.5.0.md:64-69`. |
| Privacy page uk | `uk.html` at the privacy base URL of `store-uk.md` (not in this repo's `privacy/`, which has en, nl, tr) | 1 page | A translation, "English prevails" (owner decision 2026-12-02, `store-uk.md` links table); no Ukrainian read recorded: UNVERIFIED. |

The one list that sums the reader work is `docs/04-plan/drafts/uk-native-read-list-2026-12.md`: 87 rows, about 60 minutes
(its own table; read once, not re-judged here).

## 4 Top 10 rows for the owner's or a reader's attention

Card size: S about 1 hour of editor/developer work, M about half a day. No T ids.

| # | Row | Why | Suggested next step |
|---|---|---|---|
| 1 | tr `anne` for `moeder` and `mama` (A1, a1-people) | Only tr exact pair at risk 1; two near-synonym words with one gloss in one category and level. | Card (S): propose a bracketed or alternate gloss for `mama` (a hitap/colloquial note) and decide; a content PR with an owner decision. Check first whether the match/grid builders can put both in one round. |
| 2 | en `house` for `huis` and `woning` (A1, a1-home) | Only en exact pair at risk 1; tr already separates them. | Card (S): a more precise en gloss for `woning` (e.g. a bracket qualifier), owner decides. |
| 3 | Builders other than odd one out: do match, grid, listen and cloze exclude two words with one gloss? | Spec line 640 covers only odd one out; 3 exact en/tr pairs exist at A1 to A2 and 40 bracket pairs at risk 1 (e.g. `maken` / `doen`). UNVERIFIED for the other games. | Card (M): developer reads the round builders and adds a test or a guard if missing; the pair lists in section 2 are the fixture. |
| 4 | uk: no human reader has read anything (4,132 glosses, 321 plus 84 UI strings, 10 store strings) | `reader_checked: false`; the store text carries "not cleared"; no reader is named (checklist B-5). | Card (S, owner): name a reader; then a card (M) to process the returned 50-word sheet and the store lines (tally row, `store-uk.md` decision). |
| 5 | uk shipped UI doubts X-1a, X-1b, X-2a, X-2b | Four shipped strings with a flagged stem or two forms of "today included"; no fix proposed. | Put to the same reader; then card (S) for a code change behind the freeze if the reader says FIX. |
| 6 | uk `чоловік` for `man` and `чоловік (подружжя)` for `echtgenoot` (A1, a1-people) | Shared head word for two A1 words in one category; tr and en are distinct. | Card (S): ask the Ukrainian reader whether the bare gloss of `man` is unambiguous; no judgement here. |
| 7 | tr `yapmak (üretmek)` / `yapmak` and `(birinden) almak` / `almak`; uk `робити` pairs (A1, a1-daily-verbs) | Very frequent verbs; the bare gloss of one is the head of the other. | Card (S): check in the app whether the bracket is shown in the grid game; if not, widen the bracket. |
| 8 | en `letter` (`brief`) against `letter (of the alphabet)` (`letter`), A2 a2-communication; `time` (`tijd`) / `time (occasion)` (`keer`), A1 a1-time | The bare gloss is the head word of the other; whole-word duplicates by sense. | Card (S): owner or editor picks one qualifier style (the other pairs already use "(...)"). |
| 9 | `boodschap` in a2-shopping glossed `message` / `mesaj` (tr, en) | The category suggests the errand sense; the gloss is the message sense. UNVERIFIED: only the category id was read. | Card (S): editor checks the `boodschap` prompt against its category and the sense list; owner decides (it also removes the tr/en shared gloss with `bericht`). |
| 10 | tr `kas` / `kaş` (`spier` B1, `wenkbrauw` A2) and `yaş` / `yas` (`leeftijd` A1, `rouw` B2) | One diacritic apart; hard to read on a small screen. | Low priority; leave or add a bracket (`yas (ölüm)`). Card (S) only if a reader reports confusion. |

Owner-time estimate: items 1, 2, 6 to 10 are single yes/no answers on one gloss (about 15 minutes in total); items 4 and 5 depend
on the reader and the 87-row list (about 60 minutes of the reader's time, not the owner's).
