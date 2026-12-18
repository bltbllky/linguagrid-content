# T-542 independent read: 10 A2 stories

**Unreviewed drafts, not released.** This is the second editor's read (criterion "Independent read" of T-542), done before
any translation. Reader: Claude (content-editor role), **not the writer** of the stories and **not a native Dutch
speaker**. It judges each sentence as a Dutch teacher would. It does not replace the native read (T-542, last criteria),
which still has to judge naturalness. Date: 2026-12-13. Read on branch `content/T-542-a2-stories-pilot` at `b971c0e`
(the writer's final commit). Fixes are in commits `9c5e590` to `de48557`, one per story.

## Method
- I read every sentence with each content token's stored `word_id` and its existing tr and en word hint. A scratch dump
  (`.cache/read-dump.ts`, not committed) printed them side by side.
- For each sentence I checked four things:
  - **word_id sense:** does the id match the sense in the sentence?
  - **misleading hint:** would the tr or en hint send a learner the wrong way here? The uk hints were not judged:
    `reader_checked: false`, and I don't read Ukrainian well enough.
  - **unnatural sentence:** would a Dutch teacher say it like this?
  - **story level:** does the plot and timeline hold together?
- A fix was applied only when it was certain and kept the vocabulary rule. Everything else is a question for the owner
  (word hints, which this task may not change) or for the native reader.
- After each story's fix I re-ran the writer's token check (`.cache/story-check.ts` + `.cache/story-lib.ts`, the text in
  the appendix of `data/stories/pilot-findings.md`). It exits 0 after every story, and every story stays at 90 to 130 tokens.

**Severity used below**
- **fixed:** changed in the story file in this PR.
- **owner:** a word-hint question. The word translation files are off limits in T-542, so the owner decides it later,
  for the hint itself or for a per-token context hint in the story stage.
- **native:** a sentence the native reader must judge. I would accept it, but I am not sure.
- **translation:** a note for the tr and en translation step. It is not an error in the Dutch.

## Per story

### a2-01 "Een nieuw appartement" (was "Een nieuwe woning"), a2-home: **FIX**
| S | Sentence (before) | Issue type | Finding | Suggestion / fix | Severity |
|---|---|---|---|---|---|
| 1, 2 | "… naar een nieuwe woning …", "De woning heeft …" | misleading hint | `noun-woning` en "house". The home has a lift, stairs and a balcony, so it is a flat. | `noun-appartement` (A1, het, en "apartment", tr "daire"): "naar een nieuw appartement", "Het appartement heeft …"; title to match | fixed |
| 7 | "Dan ruimen ze samen de dozen op." | unnatural sentence | After carrying boxes up you would *unpack* them (`uitpakken`, B1). "De dozen opruimen" (put the boxes away) is possible. | keep; native to judge | native |
| 8 | "In de woonkamer hangt Sara nieuwe gordijnen." | misleading hint + unnatural | Transitive `hangen`. Its tr hint "asılı durmak" is the intransitive sense, and a teacher would say "hangt … op" (`ophangen`, B1). | "In de woonkamer hangen nu nieuwe gordijnen." | fixed |
| 12 | "Om negen uur …" | misleading hint | `noun-uur` tr "saat (süre)" marks duration; "om negen uur" is clock time ("saat dokuzda"). This is systemic, see below. | owner: word hint | owner |
| 14 | "… weten nu al dat ze hier graag wonen." | unnatural sentence | Present "graag wonen" on moving day may read oddly ("hier graag zullen wonen"). | keep; native to judge | native |

### a2-02 "Soep voor de familie", a2-food: **FIX**
| S | Sentence (before) | Issue type | Finding | Suggestion / fix | Severity |
|---|---|---|---|---|---|
| 3 | "… koopt ze tomaten, aardappelen en groente." | unnatural sentence | "and vegetables" after two vegetables reads as a separate item | "… tomaten, aardappelen en wortels." (`noun-wortel`, A1). "de groente" in s5 and s6 now covers all three. | fixed |
| 7 | "Ze gebruikt ook zout en peper." | unnatural sentence | The fixed Dutch order is "peper en zout". | "Ze gebruikt ook peper en zout." | fixed |
| 9 | "Haar zoon komt in de keuken …" | unnatural sentence | A teacher may prefer the direction form "komt de keuken in" | keep; native to judge | native |
| 11 | "Om zes uur …" | misleading hint | `uur` as clock time (systemic) | owner: word hint | owner |

### a2-03 "Een nieuwe baan", a2-work-study: **FIX**
| S | Sentence (before) | Issue type | Finding | Suggestion / fix | Severity |
|---|---|---|---|---|---|
| 2, 8, 14 | "om acht uur", "Om tien uur", "Om vijf uur" | misleading hint | `uur` as clock time (systemic) | owner: word hint | owner |
| 7 | "… een eigen werkplek bij het raam." | misleading hint | `noun-werkplek` en "workplace" means the employer's site. Here it is a desk or workstation. | keep; owner: en hint "workspace, desk" | owner |
| 9 | "… over zijn vorige werk." | misleading hint | `adj-vorig` tr "geçen" fits "vorige week", but here the sense is "önceki (iş)". | keep; owner: tr hint "önceki, geçen" | owner |
| 10 | "… zijn nieuwsgierig en vragen veel." | unnatural sentence | Possible, but "stellen veel vragen" is more usual. | keep; native to judge | native |
| 13 | "Een collega legt het programma rustig uit." | misleading hint | `noun-programma` en "programme" (an event or TV programme). Here it is ambiguous: software after "laptop", or the day's schedule. The stored id `verb-uitleggen` for "legt … uit" is right. | "Een collega legt het werk rustig uit." | fixed |
| 15 | "Thuis vertelt hij zijn vrouw over …" | misleading hint | `noun-vrouw` en "woman", tr "kadın". The sense is "wife". `echtgenote` (A1) is too formal for this sentence. | "Thuis vertelt hij zijn familie over de nieuwe collega's." | fixed |

### a2-04 "Bij de gemeente", a2-services: **FIX**
| S | Sentence (before) | Issue type | Finding | Suggestion / fix | Severity |
|---|---|---|---|---|---|
| 4 | "Om half tien …" | translation | "half tien" is 09:30. Translations must not render it as 10:30. The hint "half" is right. | note for tr/en | translation |
| 5 | "… het contract van de woning." | unnatural sentence + hint | A native would say "het huurcontract". `woning` en "house" is mild here (her home's type is not stated). | keep; native to judge; owner: en hint "home, dwelling" | native |
| 7 | "Olena vult het formulier in." | (check) | The stored id `verb-invullen` is right. The old check would pass "vult" as `vullen` (to fill). | none | – |
| 12 | "Dan gaat ze naar de bibliotheek …" | story level | After s11 "Over een week krijgt ze een brief", "Dan" reads as one week later. s15 ("Het is een drukke dag") says it is the same day. | "Na de afspraak gaat ze naar de bibliotheek in het centrum." | fixed |
| 15 | "Het is een drukke dag, maar een goede dag." | unnatural sentence | Slightly written in style; probably fine | keep; native to judge | native |

### a2-05 "Vertraging", a2-city-transport: **OK**
| S | Sentence | Issue type | Finding | Suggestion / fix | Severity |
|---|---|---|---|---|---|
| 2 | "… de trein van acht uur." | misleading hint | `uur` as clock time (systemic) | owner: word hint | owner |
| 4 | "Op het scherm ziet hij …" | misleading hint | `noun-scherm` tr "ekran (telefon)". Here it is a station display. | keep; owner: drop "(telefon)" from the tr hint | owner |
| 9 | "… er is geen plaats meer." | (named hint) | `plaats` en "place", tr "yer". Turkish "yer" also means "room, seat", so it fits. "plek" would be more colloquial but is not a word in the lists. | none | – |
| 14 | "… de trein van half acht." | translation | 07:30, not 08:30 | note for tr/en | translation |

### a2-06 "Een warme jas", a2-shopping: **FIX**
| S | Sentence (before) | Issue type | Finding | Suggestion / fix | Severity |
|---|---|---|---|---|---|
| 6 | "… en hij is lekker warm." | misleading hint | `adj-lekker` en "tasty", tr "lezzetli". "lekker warm" means "nice and warm". | "Die jas past goed, en hij is heel warm." | fixed |
| 9 | "Haar zus weet een andere winkel …" | unnatural sentence | "weten" for "know of a shop" is idiomatic Dutch. The writer wanted `kennen` (not in the lists). | keep; native to judge | native |

### a2-07 "Naar het zwembad", a2-free-time: **FIX**
| S | Sentence (before) | Issue type | Finding | Suggestion / fix | Severity |
|---|---|---|---|---|---|
| 2, 13 | "zwemt al goed", "goed gezwommen" | misleading hint | `adj-goed` en "good" for adverbial "well". tr "iyi" fits both. | keep; owner: en hint "good, well" | owner |
| 4 | "Daan pakt twee handdoeken …" | misleading hint | `verb-pakken` en "to grab". Here it is "take, pack". | keep; low; owner: en hint "to take, to grab" | owner |
| 9 | "… zwemt snel naar de kant." | misleading hint | `noun-kant` en "side" fits "swim to the side". tr "taraf" (direction) misses "kenar" (pool edge). | "Ze lacht en zwemt snel naar haar vader." (`noun-vader`, A1) | fixed |
| 10 | "Na het zwemmen …" | (named hint) | The verb used as a noun keeps `verb-zwemmen`. The hint "to swim / yüzmek" still guides; Turkish "yüzmekten sonra" works. | none | – |

### a2-08 "Een wandeling in de regen", a2-nature-weather: **OK**
| S | Sentence | Issue type | Finding | Suggestion / fix | Severity |
|---|---|---|---|---|---|
| 1, 5 | "maken … een wandeling", "maakt foto's" | misleading hint | `verb-maken` tr "yapmak (üretmek)". "(üretmek)" (produce) misleads for "take a walk" and "take photos". Both Dutch phrases are the natural ones, and `wandelen` is not in the lists. | keep; owner: tr hint "yapmak" without "(üretmek)" | owner |
| 13 | "Na twintig minuten stopt de regen." | unnatural sentence | "houdt de regen op" is more usual; "stopt" is common in speech | keep; native to judge | native |

### a2-09 "Een feest in de tuin", a2-people: **FIX**
| S | Sentence (before) | Issue type | Finding | Suggestion / fix | Severity |
|---|---|---|---|---|---|
| 2 | "… nodigt zijn buren uit." | (check) | `verb-uitnodigen` is right. The particle check's "geeft … uit" (`uitgeven`) is a false alarm; I confirm it. | none | – |
| 6 | "Zijn zus hangt vlaggen in de bomen." | misleading hint + unnatural | The same transitive `hangen` as a2-01 s8. `ophangen` is B1. | "In de bomen hangen vlaggen." | fixed |
| 7, 15 | "Om vier uur", "Om twaalf uur" | misleading hint | `uur` as clock time (systemic) | owner: word hint | owner |
| 10 | "… een ticket voor een concert." | unnatural sentence | "kaartje" is more usual; "ticket" is fine in current Dutch | keep; native to judge | native |
| 12 | "… speelt zijn neef gitaar." | translation | `neef` is a cousin or a nephew. en hint "cousin (male)", tr "kuzen, yeğen". Nothing in the story decides it, so the hint does not mislead. Translators should pick one sense and keep it. | note for tr/en | translation |

### a2-10 "Een drukke week", a2-time: **OK**
| S | Sentence | Issue type | Finding | Suggestion / fix | Severity |
|---|---|---|---|---|---|
| 1, 11 | "een volle agenda", "kijkt … in haar agenda" | (named hint) | `agenda` en "diary", tr "ajanda". The sense is an appointment book; both hints fit. | none | – |
| 2, 15 | "tot zes uur", "tot elf uur" | misleading hint | `uur` as clock time (systemic) | owner: word hint | owner |
| 13 | "… op zondag blijft ze thuis." | (check) | The stored `verb-thuisblijven` is right. The old check passes "blijft" as `blijven`. | none | – |

## The named hints and gaps (the writer's list)
| Item | Verdict |
|---|---|
| `kant` (a2-07 s9) | en fits, tr "taraf" is weak → sentence rewritten (fixed) |
| `plaats` (a2-05 s9) | OK: tr "yer" also means room or seat |
| `uur` (8 stories, 14 tokens; 10 of them clock time) | **owner**: tr "saat (süre)" is wrong for "om X uur", "van acht uur" and "tot zes uur". It cannot be written out of the stories, because telling the time is A2 core. Proposal: change the word hint to "saat" (without "(süre)"), or add a per-token context hint in the story stage. |
| `het zwemmen` (a2-07 s10) | OK |
| `neef` (a2-09 s12) | OK (ambiguous in Dutch too); translation note |
| `agenda` (a2-10) | OK |
| `woning` (a2-01, a2-04 s5) | a2-01 rewritten to `appartement` (fixed); a2-04 kept, owner hint question |
| `programma` (a2-03 s13) | rewritten to `het werk` (fixed) |
| "legt … uit", "vult … in", "blijft … thuis" | The stored ids `verb-uitleggen`, `verb-invullen` and `verb-thuisblijven` are right, and their hints fit. The old check passes them through `legen`, `vullen` and `blijven`; the story stage needs the particle rule (pilot-findings gap 1). |
| Particle false alarms (a2-02 s9 `aan`, a2-05 s3 `op`, a2-09 s2 `uit`) | I confirm all three: the stored ids `verb-komen`, `verb-staan` and `verb-geven` are right. |

## The writer's proposals (words, function words, names)
- **Words:** I agree with `boek`, `kennen` and `Nederlands`. Add `blij`: a2-01 s12 and a2-09 s14 use `gelukkig`, where
  "blij" is the everyday word. `ophangen` and `uitpakken` (both B1) blocked the natural fixes in a2-01 s7, a2-01 s8 and
  a2-09 s6. They could be allowed as glossed extras, or the stories keep the intransitive forms as now.
- **Function words:** `eerst`, `daarna` and `later` matter most. The a2-04 timeline slip came from having only "dan".
  `plek` is not a function word; it is a word worth adding at A1/A2.
- **Names:** the 18 proposed names (14 first names, 4 places) are neutral, varied and fit a newcomer's life. a2-01 now
  uses "Sara" 3 times instead of 4. No name was removed from any story, so `approved-names.json` is unchanged.

## Changes made (one commit per story)
| Story | Commit | Sentences changed |
|---|---|---|
| a2-01 | `9c5e590` | s1, s2 (`woning` → `appartement`; title "Een nieuw appartement"), s8 ("hangen nu nieuwe gordijnen") |
| a2-02 | `31e04b2` | s3 ("… en wortels"), s7 ("peper en zout") |
| a2-03 | `da1ed13` | s13 ("legt het werk rustig uit"), s15 ("vertelt hij zijn familie") |
| a2-04 | `00470c7` | s12 ("Na de afspraak gaat ze …") |
| a2-06 | `27bc2f6` | s6 ("heel warm") |
| a2-07 | `6a58865` | s9 ("zwemt snel naar haar vader") |
| a2-09 | `de48557` | s6 ("In de bomen hangen vlaggen.") |

11 sentences in 7 stories. The token check after the last commit exits 0 ("No errors: every token is class (a), (b),
(c) or (d)"). Totals: 148 sentences and 1,219 tokens (666 function, 302 A1, 202 A2, 48 names, 1 glossed extra), 0 unknown.

| Story | Tokens before → after | Known share |
|---|---|---|
| a2-01 | 124 → 124 | 100.0% |
| a2-02 | 130 → 130 | 100.0% |
| a2-03 | 119 → 119 | 100.0% |
| a2-04 | 120 → 122 | 99.2% (1 glossed extra) |
| a2-05 | 115 (unchanged) | 100.0% |
| a2-06 | 123 → 123 | 100.0% |
| a2-07 | 121 → 121 | 100.0% |
| a2-08 | 123 (unchanged) | 100.0% |
| a2-09 | 123 → 121 | 100.0% |
| a2-10 | 121 (unchanged) | 100.0% |

## Counts and recommendation
| Story | Verdict | Findings | fixed | owner | native | translation |
|---|---|---|---|---|---|---|
| a2-01 | FIX | 5 | 2 | 1 | 2 | 0 |
| a2-02 | FIX | 4 | 2 | 1 | 1 | 0 |
| a2-03 | FIX | 6 | 2 | 3 | 1 | 0 |
| a2-04 | FIX | 4 | 1 | 0 | 2 | 1 |
| a2-05 | OK | 3 | 0 | 2 | 0 | 1 |
| a2-06 | FIX | 2 | 1 | 0 | 1 | 0 |
| a2-07 | FIX | 3 | 1 | 2 | 0 | 0 |
| a2-08 | OK | 2 | 0 | 1 | 1 | 0 |
| a2-09 | FIX | 4 | 1 | 1 | 1 | 1 |
| a2-10 | OK | 1 | 0 | 1 | 0 | 0 |
| **All** | **3 OK, 7 FIX, 0 REWRITE** | **34** | **10** | **12** | **9** | **3** |

Rows marked "(check)" or "(named hint)" are confirmations, not findings, and are not counted. In the counts, a2-04 s5
is counted once, as native; its hint part is a note.

- **Unnatural sentences before the read**, as a teacher would mark them: 3 of 148 (2.0%): a2-01 s8, a2-02 s3 and
  a2-02 s7. All are fixed. 9 sentences stay open for the native reader; none would fail a sentence on its own in my view.
  No story reads unnaturally as a whole: each has a clear everyday arc, and after the a2-04 fix the timelines hold.
- **Recommendation: GO for the translation step.**
  - The Dutch is at the pilot's bar as far as a non-native reader can judge: well under 4% of sentences are X, and no
    story is unnatural as a whole.
  - The translation step should carry the three translation notes: "half tien" is 09:30, "half acht" is 07:30, and
    `neef` takes one sense.
  - The 12 owner rows are word-hint questions outside T-542's files and do not block the translations. The `uur` row is
    the one that matters most for learners (10 clock-time tokens with a duration hint), so it should reach the owner
    sheet.
  - The go or stop for the pilot stays with the owner after the native read.

## For the native reader (must still be judged)
a2-01 s7, s14; a2-02 s9; a2-03 s10; a2-04 s5, s15; a2-06 s9; a2-08 s13; a2-09 s10. Also judge every sentence changed in
this read (the 11 above), and in a2-01 s8 and a2-09 s6, whether the intransitive "hangen" reads as natural scene
setting. The story-level flow of all 10 stories needs a native ear in any case.
