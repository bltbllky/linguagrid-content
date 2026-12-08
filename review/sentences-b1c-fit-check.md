# T-483c — independent fit check (B1 batch 3, 144 rows)

Date 2026-12-08. Second reader (content-editor, did not write the rows). All 144 rows read in their sentence frame (432 distractors) with the Dutch sentence, the en text and the level, part of speech, article and field of every distractor. FIT = the sentence is sensible with the distractor; WEAK = it half fits: a likely second reading, a natural phrase that only the other clause excludes, or grammar that gives the answer away; OK = neither. Same method and shape as `review/sentences-b1b-fit-check.md`.

| Result | Distractors |
|---|---|
| FIT | 1 |
| WEAK | 19 |
| OK | 412 |
| Wrong level, part of speech or article | 0 (all 432 distractors are B1, of the target's part of speech, and noun distractors keep the target's article; checked by script against `data/words-own.json` and `data/annotations.json`) |
| Sentences changed | 0 |
| Translations changed | 0 |
| `cloze: false` added | 0 (every frame had a clean set after replacement; two rows are listed as candidates below) |

All 20 FIT and WEAK distractors were replaced (17 rows changed, distractors only). No word is over 7 uses over the 534 B1 rows (script); this check brought no word to 7. `sentence-check` passes 534 of 534, `validate --stage sentences` is valid, `reviewed` stays `false`. No pilot, batch 1 or batch 2 row was touched (the first 390 rows are equal to `origin/content/T-483b-b1-batch2`).

FIT (1): `adj-progressief` corrupt ("Wie de wereld wil veranderen, is vaak corrupt" is a sensible, if cynical, sentence; nothing in the frame excludes it).

WEAK (19):
- The frame takes any word of that kind (5): `adj-progressief` racistisch ("is vaak racistisch": an opinion, not nonsense); `verb-inburgeren` aftreden, protesteren ("Nieuwkomers moeten binnen drie jaar ..." takes any intransitive verb with a human subject; "binnen drie jaar aftreden" is a normal phrase); `verb-integreren` emigreren (a migration verb beside "nieuwkomers" and "land"; only the preposition "in" excludes it); `noun-welvaart` staatsschuld ("Door de staatsschuld kunnen veel mensen een auto kopen" is a loose causal claim one can defend, not an opposite like the other two).
- A likely second reading (13): `noun-begeleiding` grammatica (a teacher: the new students' grammar takes a lot of time); `verb-opleiden` inleveren ("medewerkers inleveren" = to give up staff); `adj-schriftelijk` mondeling (a complaint can be made "mondeling"; only "Stuur" excludes it); `verb-toetsen` voorlezen (to read our spelling out); `noun-proefschrift` klaslokaal (a teacher working on her classroom); `verb-optellen` toetsen and `verb-opschrijven` toetsen ("toetsen" also means "to check": check two numbers, check an address); `noun-correctie` vaardigheid (to write each skill in red); `noun-schandaal` magazine (the bank's magazine); `noun-referendum` vooroordeel ("over de nieuwe regels" suits a prejudice; "houden" for "hebben" is the only bar); `noun-integratie` minderheid ("bij de minderheid van nieuwkomers" = for a minority of them), onrust (the newcomers' unease); `noun-godsdienst` bevrijding (a liberation has its own festivals; the word was also at 6 uses).
- A neighbouring word of the same kind (1): `verb-ontploffen` instorten (a second destruction verb with a physical subject, "bij brand").

Replacements (old to new), all B1, same part of speech and article; same field except the seven marked:

| word_id | replaced | new |
|---|---|---|
| noun-begeleiding | grammatica | hoofdletter |
| verb-opleiden | inleveren | opletten |
| adj-schriftelijk | mondeling | onregelmatig |
| verb-toetsen | voorlezen | opleiden |
| noun-proefschrift | klaslokaal | werkwoord |
| verb-optellen | toetsen | opletten |
| noun-correctie | vaardigheid | faculteit |
| verb-opschrijven | toetsen | aftrekken |
| verb-ontploffen | instorten | kletsen (opinion-communication; the media field has four usable verbs and the row holds the other two) |
| noun-schandaal | magazine | stembiljet (society-politics; the media field's other het-nouns are `nepnieuws`, which fits, and the two already in the row) |
| noun-referendum | vooroordeel | stembureau |
| verb-integreren | emigreren | citeren (media-news; the society verbs left, `inburgeren` and `protesteren`, fit) |
| noun-integratie | minderheid, onrust | lijsttrekker, partijleider |
| noun-godsdienst | bevrijding | agressie |
| adj-progressief | corrupt, racistisch | telefonisch (opinion-communication), schriftelijk (education-courses); the society field has three adjectives |
| verb-inburgeren | aftreden, protesteren | citeren (media-news), weglaten (education-courses); `emigreren` and `integreren` fit |
| noun-welvaart | staatsschuld | boekhouding |

Borrowed distractors are now 34 in 20 rows (the writer's 27 plus these 7).

`cloze: false` candidates (not set; the owner may prefer it to a borrowed set): `verb-inburgeren` and `adj-progressief`. Both now have one distractor of their own field (`herdenken`; none for `adj-progressief`, with `vermist` from media) and two words that fail by grammar or kind (a transitive verb without an object; an adjective that cannot describe a person). The questions are clean but easy. `verb-integreren` (two society verbs left) and `verb-instorten` (clean as written) need no `cloze: false`. 2 rows is 1.4% of the batch.

The writer's flagged patterns, as read:
1. Second-clause exclusion (5 rows). `adj-corrupt` (racistisch, progressief), `adj-mondeling` (schriftelijk, geslaagd) and `adj-onregelmatig` are OK: the clauses are joined by "dus", the link batch 2's pattern 1 asks for, and the distractor makes the "dus" a non sequitur or a contradiction ("is schriftelijk, dus je schrijft niet"). `noun-nepnieuws` is OK: "het is binnenland / stemrecht / taalgebruik" fails inside its own clause. `adj-progressief` has no such link ("Wie ..., is vaak ...") and is fixed above.
2. Opposites. `adj-schriftelijk` mondeling was WEAK (above). `noun-welvaart` inflatie, recessie are OK ("Door de recessie kunnen veel mensen een auto kopen" contradicts the word's own meaning; unlike batch 2's "Door ontspanning maakt hij fouten" there is no second reading). `noun-slavernij` gelijkheid, solidariteit are OK ("Tijdens de gelijkheid" is not a period of time). `noun-corruptie` vooruitgang, solidariteit are OK (a definition frame; false by the word's meaning). `noun-buurland` stembureau, buurthuis are OK ("op vakantie naar een" excludes them inside the clause).
3. The four school-subject rows (`noun-psychologie`, `noun-biologie`, `noun-scheikunde`, `noun-geografie`) and the definition rows `noun-migratie`, `noun-immigratie` (integratie): OK, 7 same-kind distractors left as they are. The sentence names what the subject or word is about and the distractor's own meaning contradicts it; no pair overlaps in content (no `biologie` beside "denken en voelen", no `geografie` beside "gas, metaal en zout"). This differs from batch 2's `noun-overtreding` diefstal, which was wrong only by a legal class a learner need not know. These are the hardest questions of the batch; if the owner reads "same kind" as WEAK, the 7 can be swapped for `grammatica`, `spelling`, `herkomst` type words in one pass.
4. "Door de ..." and "Tijdens ..." frames (`noun-dreiging`, `noun-ontploffing`, `noun-censuur`, `noun-recessie`): OK, all distractors are objects, media formats and people, none an event.
5. Verbs. Education: OK after the four fixes above; the intransitive `afstuderen`, `lesgeven`, `opletten` in a transitive slot fail by grammar and by meaning. Society: `verb-aftreden` (integreren, inburgeren, herdenken), `verb-protesteren` ("... tegen de hoge huur"), `verb-emigreren` ("naar het buitenland ..."), `verb-herdenken` ("deze dag ...") are OK; `verb-integreren` and `verb-inburgeren` are fixed above. Media: `verb-citeren`, `verb-evacueren` are OK (the object excludes); `verb-instorten` citeren, fluisteren, kletsen is OK; `verb-ontploffen` is fixed above. Economy: `verb-importeren`, `verb-exporteren`, `verb-promoten` are OK ("zijn kaas naar het buitenland adverteren" is no sentence).
6. Bare mass-noun slots (14 rows): OK, no grammar giveaway. The distractors are mass or abstract nouns that can stand bare; in `noun-ondertitel` the target is itself a count noun after "Zonder", so the count nouns `rubriek`, `blog`, `doorbraak` give nothing away. `noun-stemrecht` asiel ("heeft elke volwassene asiel") is odd enough to keep.
7. A thing in a person or place slot (too easy, not a FIT): 19 rows, 57 distractors, all OK. The 12 person rows the writer lists and 7 place rows (`noun-hogeschool`, `noun-campus`, `noun-klaslokaal`, `noun-voedselbank`, `noun-stembureau`, `noun-buurthuis`, `noun-filiaal`). `noun-integratie` (2 people in an abstract slot) joins them after the fix.
8. "Read with care" rows: `noun-rubriek` podcast (one does not read a podcast in the paper), `noun-agressie` vooruitgang, `noun-concentratie` master ("Mijn master is slecht als ik moe ben" is no sentence) are OK; `noun-referendum` and `verb-toetsen` are fixed above.

Checked and left: `noun-herhaling` vaardigheid; `adj-academisch` schriftelijk ("te schriftelijk voor jonge kinderen"); `noun-examen` diploma ("Het diploma wiskunde duurt drie uur"); `verb-optellen` beheersen; `verb-aftrekken` toetsen, voorlezen; `noun-schandaal` citaat; `noun-citaat` schandaal; `noun-nieuwsbrief` episode; `noun-blog` enquête; `adj-racistisch` corrupt (a joke cannot be corrupt); `noun-herkomst` godsdienst ("de godsdienst van het vlees"); `noun-innovatie` kostprijs; `noun-marketing` welvaart; `noun-econoom` export ("legt op televisie ... uit" needs a person). None of these gives a sensible sentence.

Patterns for the next batches:
1. "Wie ..., is vaak ..." and "X moeten binnen ... jaar ..." carry no meaning of their own; a frame for a person adjective or an intransitive verb needs an object, a preposition or a "dus" clause that fixes the word.
2. `toetsen` reads as "to check" with any object; use it only where a person is the object or the frame has two objects. `inleveren` reads as "to give up" with people.
3. "helpt bij de ... van", "boos over het ...", "Elke ... heeft eigen regels" take most abstract nouns and most groups; give them people or objects.
4. Definition frames ("... gaat over", "Bij ... leren wij over", "... betekent") are the cleanest way to use same-kind distractors; keep the contents apart.
5. Small pools: society-politics has 3 adjectives and 6 verbs, media-news 4 adjectives and 4 usable verbs, economy-business 2 adjectives, 2 het-nouns and 5 verbs; these rows will keep borrowing. At 6 uses after this check, from this batch's fields: `afstuderen`, `aftrekken`, `lesgeven`, `optellen`, `driehoek`, `komma`, `binnenland`, `ondertitel`, `vermist`, `telefonisch`, `herkomst`, `recessie`; `inleveren` and `bevrijding` dropped to 5. Unused so far and free for batch 4: `oefening`, `herhaling`, `correctie`, `inleiding`, `aanmelding`, `examen`, `corrigeren`, `markeren`, `opschrijven`, `nakijken`, `ontploffing`, `slavernij`, `nieuwkomer`, `dakloze`, `statushouder`, `marketing`, `innovatie`, `zakenman`, `import`, `filiaal`, `promoten`, `innovatief`.
6. Time: about 30 minutes for 144 rows (read plus 17 row edits).

Blind sheets: `review/sentences-b1c-{tr,en}-blind-{nl,pivot}.csv` (144 rows each) were exported after this check with `npm run export-review -- --stage sentences B1` and filtered to the batch ids, as `review/sentences-b1a-README.md` says; reader instructions and commands are in `review/sentences-b1c-README.md`. The export writes the whole B1 level (534 rows) as `sentences-b1-*.csv`, so the filter and rename are a separate step each batch.
