# T-542 pilot findings: 10 A2 stories (writer's part)

**Unreviewed drafts, not released, not for reuse** (see `README.md`). Writer: Claude (content-editor role), 2026-12-13.
Built on content `origin/main` `6f7cefb`. This file holds the writer's step only: the stories, the token check and the gaps
resolved by hand. The independent read, the tr and en translations with the blind passes and DeepL, the owner sheet and
the native read are later steps by other agents (independent method, as for the sentence batches).

## Coverage per story
Token check run on 2026-12-13 with the rules of the sentence stage and the OpenTaal step **on** (`.cache/b1/wordlist.txt`,
409,488 forms, sha256 `12e5fb5e3c73…6cd`, fetched with `npm run b1-pool -- --fetch`). Class (a) is checked against the
**stored** `word_id`: the token must be the lemma of that id, or a rule-based or listed irregular form of that lemma and
part of speech that is also in OpenTaal (for a split separable verb, particle + token must be such a form). The A1 and A2
columns count class (a) tokens by the level of their id. "Known share" = (function + A1 + A2 + names) / tokens.

| Story | Theme | Tokens | Function | A1 | A2 | Names | Glossed extras | Unknown | Known share |
|---|---|---|---|---|---|---|---|---|---|
| a2-01 | a2-home | 124 | 70 | 31 | 16 | 7 | 0 (0.0%) | 0 | 100.0% |
| a2-02 | a2-food | 130 | 68 | 41 | 19 | 2 | 0 (0.0%) | 0 | 100.0% |
| a2-03 | a2-work-study | 119 | 65 | 26 | 23 | 5 | 0 (0.0%) | 0 | 100.0% |
| a2-04 | a2-services | 122 | 71 | 18 | 29 | 3 | 1 (0.8%) | 0 | 99.2% |
| a2-05 | a2-city-transport | 115 | 67 | 26 | 15 | 7 | 0 (0.0%) | 0 | 100.0% |
| a2-06 | a2-shopping | 123 | 66 | 34 | 18 | 5 | 0 (0.0%) | 0 | 100.0% |
| a2-07 | a2-free-time | 121 | 67 | 33 | 16 | 5 | 0 (0.0%) | 0 | 100.0% |
| a2-08 | a2-nature-weather | 123 | 62 | 27 | 30 | 4 | 0 (0.0%) | 0 | 100.0% |
| a2-09 | a2-people | 121 | 61 | 35 | 21 | 4 | 0 (0.0%) | 0 | 100.0% |
| a2-10 | a2-time | 121 | 69 | 31 | 15 | 6 | 0 (0.0%) | 0 | 100.0% |

All ten: 1,219 tokens (666 function, 302 A1, 202 A2, 48 names, 1 glossed extra = 0.08%), 0 unknown. (Table re-run
after the independent read's fixes, 2026-12-13; see `review/stories-a2-read.md`.) Ten different A2
themes. 148 sentences, at most 12 tokens each (pilot rule). Every row `reviewed: false`.

**Ukrainian (decision 5).** For each of the 10 stories, every class (a) token's `word_id` has a `uk` word hint in
`data/translations/uk.json` (the runner fails on a missing hint in tr, en or uk), and the one glossed extra (a2-04,
`Nederlands`) has a `uk` gloss. No Ukrainian sentence text exists. The `uk` word hints are still `reader_checked: false`.

## Known gaps resolved by hand (criterion 4)
### Split separable verbs, homographs as the sentence stage reads them, glossed extras and names
One row per token where the sentence stage alone would not give the stored id (it says "unknown" or another lemma), and
one per name and extra. The right column is what today's check says with no stored id (live + staged words, OpenTaal on).


| Story | Sentence | Token | Gap | Writer's resolution | Sentence stage alone says |
|---|---|---|---|---|---|
| a2-01 | 1 | Sara | name | name (proposed list) | unknown |
| a2-01 | 1 | Ahmed | name | name (proposed list) | unknown |
| a2-01 | 1 | Utrecht | name | name (proposed list) | unknown |
| a2-01 | 7 | ruimen … op | split separable verb | verb-opruimen | unknown |
| a2-01 | 9 | Sara | name | name (proposed list) | unknown |
| a2-01 | 10 | Ahmed | name | name (proposed list) | unknown |
| a2-01 | 10 | richt … in | split separable verb | verb-inrichten | unknown |
| a2-01 | 14 | Sara | name | name (proposed list) | unknown |
| a2-01 | 14 | Ahmed | name | name (proposed list) | unknown |
| a2-02 | 1 | Fatima | name | name (proposed list) | unknown |
| a2-02 | 14 | Fatima | name | name (proposed list) | unknown |
| a2-03 | 1 | Mehmet | name | name (proposed list) | unknown |
| a2-03 | 1 | Rotterdam | name | name (proposed list) | unknown |
| a2-03 | 5 | heet | homograph or other lemma | verb-heten | A1 heet |
| a2-03 | 5 | Ingrid | name | name (proposed list) | unknown |
| a2-03 | 6 | Ingrid | name | name (proposed list) | unknown |
| a2-03 | 9 | Mehmet | name | name (proposed list) | unknown |
| a2-03 | 13 | legt … uit | split separable verb | verb-uitleggen | A2 legen |
| a2-04 | 1 | Olena | name | name (proposed list) | unknown |
| a2-04 | 1 | Nederland | name | name (proposed list) | unknown |
| a2-04 | 7 | Olena | name | name (proposed list) | unknown |
| a2-04 | 7 | vult … in | split separable verb | verb-invullen | A2 vullen |
| a2-04 | 14 | Nederlands | glossed extra | extra (Dutch (the language)) | unknown |
| a2-05 | 1 | Tom | name | name (proposed list) | unknown |
| a2-05 | 1 | Amsterdam | name | name (proposed list) | unknown |
| a2-05 | 1 | Utrecht | name | name (proposed list) | unknown |
| a2-05 | 6 | Tom | name | name (proposed list) | unknown |
| a2-05 | 9 | Tom | name | name (proposed list) | unknown |
| a2-05 | 10 | Amsterdam | name | name (proposed list) | unknown |
| a2-05 | 14 | Tom | name | name (proposed list) | unknown |
| a2-06 | 1 | Anna | name | name (proposed list) | unknown |
| a2-06 | 4 | Anna | name | name (proposed list) | unknown |
| a2-06 | 8 | Anna | name | name (proposed list) | unknown |
| a2-06 | 10 | Anna | name | name (proposed list) | unknown |
| a2-06 | 15 | Anna | name | name (proposed list) | unknown |
| a2-07 | 1 | Daan | name | name (proposed list) | unknown |
| a2-07 | 4 | Daan | name | name (proposed list) | unknown |
| a2-07 | 8 | Daan | name | name (proposed list) | unknown |
| a2-07 | 13 | Daan | name | name (proposed list) | unknown |
| a2-07 | 15 | Daan | name | name (proposed list) | unknown |
| a2-08 | 1 | Lisa | name | name (proposed list) | unknown |
| a2-08 | 1 | Pieter | name | name (proposed list) | unknown |
| a2-08 | 5 | Pieter | name | name (proposed list) | unknown |
| a2-08 | 7 | Lisa | name | name (proposed list) | unknown |
| a2-09 | 1 | Yusuf | name | name (proposed list) | unknown |
| a2-09 | 2 | nodigt … uit | split separable verb | verb-uitnodigen | unknown |
| a2-09 | 8 | Yusuf | name | name (proposed list) | unknown |
| a2-09 | 13 | Yusuf | name | name (proposed list) | unknown |
| a2-09 | 14 | Yusuf | name | name (proposed list) | unknown |
| a2-10 | 1 | Emma | name | name (proposed list) | unknown |
| a2-10 | 8 | Noor | name | name (proposed list) | unknown |
| a2-10 | 9 | Noor | name | name (proposed list) | unknown |
| a2-10 | 10 | Emma | name | name (proposed list) | unknown |
| a2-10 | 13 | Noor | name | name (proposed list) | unknown |
| a2-10 | 13 | blijft … thuis | split separable verb | verb-thuisblijven | A2 blijven |
| a2-10 | 15 | Emma | name | name (proposed list) | unknown |

**Split separable verbs: 6** (`opruimen`, `inrichten`, `uitleggen`, `invullen`, `uitnodigen`, `thuisblijven`). Three
pass today's check **for the wrong reason** through the bare verb: "legt … uit" as `legen` (to empty), "vult … in" as
`vullen`, "blijft … thuis" as `blijven`. The other three are unknown to it. In the first build the writer's own aid also
gave `legt`, `vult` and `blijft` the bare verb's id; a particle check caught them and they were set by hand.

**Particle check, false alarms (writer's decision: a preposition or another verb's particle; stored id kept):**
- a2-02 s9 "komt in de keuken en ruikt **aan** de pan": `aan` goes with `ruiken aan`, not `aankomen`; id `verb-komen`.
- a2-05 s3 "staat hij … **op** het perron": a preposition; id `verb-staan`, not `opstaan`.
- a2-09 s2 "geeft een feest … en nodigt zijn buren **uit**": `uit` is the particle of `nodigt` (`uitnodigen`); `geeft` stays `verb-geven`, not `uitgeven`.

**Homographs.** One token where the sentence stage alone picks another lemma besides the split verbs: "heet" (a2-03 s5)
is `verb-heten`, not the adjective `heet` (hot). In the list below the spelling rules allow more than one A1/A2 word; each
stored id was set by hand from the sentence (for example "laat" in a2-05 s12 is `adj-laat`, late; "regent" is
`verb-regenen`, not `rennen`; "koekje" is `noun-koekje`, not `koek`).

- a2-01 5 "trap" = noun-trap (rules also allow verb-trappen)
- a2-02 8 "koken" = verb-koken (rules also allow noun-kok)
- a2-02 11 "zit" = verb-zitten (rules also allow verb-zien)
- a2-02 15 "Volgende" = adj-volgend (rules also allow verb-volgen)
- a2-02 15 "koken" = verb-koken (rules also allow noun-kok)
- a2-03 3 "fiets" = noun-fiets (rules also allow verb-fietsen)
- a2-03 5 "heet" = verb-heten (rules also allow adj-heet)
- a2-03 9 "werk" = noun-werk (rules also allow verb-werken)
- a2-03 10 "vragen" = verb-vragen (rules also allow noun-vraag)
- a2-03 13 "legt" = verb-uitleggen (rules also allow verb-legen)
- a2-04 7 "vult" = verb-invullen (rules also allow verb-vullen)
- a2-04 15 "drukke" = adj-druk (rules also allow verb-drukken)
- a2-05 12 "laat" = adj-laat (rules also allow verb-laten)
- a2-06 8 "duur" = adj-duur (rules also allow verb-duren)
- a2-06 9 "winkel" = noun-winkel (rules also allow verb-winkelen)
- a2-07 5 "druk" = adj-druk (rules also allow verb-drukken)
- a2-07 5 "regent" = verb-regenen (rules also allow verb-rennen)
- a2-07 11 "broodje" = noun-broodje (rules also allow noun-brood)
- a2-07 12 "koekje" = noun-koekje (rules also allow noun-koek)
- a2-07 14 "fiets" = noun-fiets (rules also allow verb-fietsen)
- a2-08 7 "regen" = noun-regen (rules also allow verb-regenen, verb-rennen)
- a2-08 9 "regenen" = verb-regenen (rules also allow noun-regen)
- a2-08 13 "regen" = noun-regen (rules also allow verb-regenen, verb-rennen)
- a2-09 2 "feest" = noun-feest (rules also allow verb-feesten)
- a2-09 9 "plant" = noun-plant (rules also allow verb-planten)
- a2-09 11 "spelen" = verb-spelen (rules also allow noun-spel)
- a2-09 14 "feest" = noun-feest (rules also allow verb-feesten)
- a2-10 2 "winkel" = noun-winkel (rules also allow verb-winkelen)
- a2-10 5 "bezoek" = noun-bezoek (rules also allow verb-bezoeken)
- a2-10 13 "blijft" = verb-thuisblijven (rules also allow verb-blijven)
- a2-10 14 "dansen" = verb-dansen (rules also allow noun-dans)

**Compounds.** Every compound in the text is itself a live A1/A2 lemma with its own id and hint: `woonkamer`,
`slaapkamer`, `werkplek`, `warenhuis`, `zwembad`, `regenboog`, `woordenboek`, `postcode`, `tandarts`, `handdoek`,
`verjaardag`, `overstappen`, `thuisblijven` and the weekday names. None is passed as its parts. Compounds that are no
lemma were written out of the drafts: `buurman`, `vrijdagavond`, `zwemles`, `gemeentehuis`, `bankpas`, `wachtkamer`.

**Names.** 18 proposed (14 first names, 4 place names: `Nederland`, `Utrecht`, `Amsterdam`, `Rotterdam`), all under
`proposed` in `approved-names.json`; none counts as approved until the owner's sheet. `Nederlands` (the language) is not a
name and is the one glossed extra.

## Hints that would mislead: rewritten before the check was final
The stored id fixes the hint a learner sees, so the writer read every content token against its English hint and rewrote
the sentence where the hint would mislead in context (13 sentences): `boodschappen` (hint "message", sense "groceries"),
`houdt van` ("to hold", sense "to love"), `laat … zien` ("to let", sense "to show"), `zit goed` ("to sit", sense "fits"),
`staan` for objects (tr "ayakta durmak"), `past een jas` ("to fit", sense "to try on"), `ijsje` (would take `ijs`: "ice",
"лід"), `eten` as a noun ("to eat", sense "food"), `staat op het contract`, `er staat een regenboog`.
For the independent read to judge: `kant` ("side", here the edge of the pool), `plaats` ("place", here room in a train),
`uur` ("hour", also in "om acht uur"), `het zwemmen` (a verb used as a noun), `neef` (cousin or nephew), `agenda`
("diary"), `woning` ("house", the home is a flat with stairs and a lift), `programma` (a computer program).

## Words the stories wanted but the lists lack (proposals; the owner decides, nothing is added)
| Word | Wanted for | Proposal |
|---|---|---|
| `boek` (het) | library, presents | word, A1 (missing at every level: a gap worth fixing on its own) |
| `kennen` | "haar zus kent een winkel" | word, A1 |
| `Nederlands` | learning the language | word, A1 (a glossed extra now) |
| `eerst`, `daarna`, `later`, `eindelijk` | story order | function words (time adverbs) |
| `toch`, `pas`, `net`, `bijna` | narration | function words |
| `zich` | reflexive verbs (`zich inschrijven`) | function word |
| `iets`, `niets`, `iemand`, `niemand`, `iedereen`, `alles` | everyday pronouns | function words |
| `mee`, `terug`, `af`, `toe` | particles of split separable verbs (`meenemen`, `toevoegen`) | function words |
| `eerste`, `tweede`, `derde`, `laatste` | "de eerste werkdag", floors | function words (ordinals; `laatste` would pass as `laat` with the wrong hint) |
| `sinds` | "woont sinds een maand" | function word |
| `hele` | "de hele avond" | function word form (only `heel` is listed) |
| `'s avonds`, `'s ochtends` | time of day | function words (fixed phrases) |
| `tas`, `beetje`, `mouw`, `korting`, `ruilen`, `tevreden`, `schijnen` | shopping, weather | words, A2, or they stay glosses |

## Gaps of today's check seen while writing (input for the story-stage developer task)
1. Split separable verbs pass through the bare verb (above). A story stage needs a particle rule and the stored id.
2. Plural `-s` after a stressed ending is not derived: `cadeaus`, `tickets` fail although both are correct.
3. Diminutive plurals in `-jes` are not derived: `lampjes`, `kaartjes` fail.
4. Strong pasts missing from `irregular-forms.json` (`keek`, `zei`, `hing`) fail, so the stories are mostly in the present
   and the perfect; a story stage needs more irregular forms, or the stories stay in those tenses.
5. The rules allow many false lemma matches (`regent` → `rennen`, `wind` → `winnen`, `zit` → `zien`): harmless for the
   level, but proof that ids cannot be guessed at run time.
6. Prepositions look like particles (`komt … aan de pan`): a particle rule must hand ambiguous cases to a person.
7. Story punctuation: the runner strips `. ? ! , :` at token ends; the stories use only `.` and `,`.

## Figures for the go/stop (writer's part; later steps fill the rest)
| Figure | Value |
|---|---|
| Stories, sentences, tokens | 10, 148, 1,219 |
| First build of the token check | 1 unknown token (`toch`), 1 sentence over 12 tokens, 3 split stems unknown to the rules, 30 tokens with more than one rule-based reading (set by hand), 3 split verbs given the bare verb's id |
| Rewrites after a failed check (at most 2 per story) | a2-01: 1 (length), a2-05: 1 (`toch`), others 0; no story listed for a human |
| Writer's rewrites for hint fit and naturalness | a2-01: 2, a2-02: 1, a2-03: 1, a2-04: 2, a2-05: 0, a2-06: 3, a2-07: 2, a2-08: 3, a2-09: 3, a2-10: 0 |
| Glossed extras | 1 (`Nederlands`, a2-04) |
| Independent-read findings per story | 34 in all (`review/stories-a2-read.md`): a2-01 5, a2-02 4, a2-03 6, a2-04 4, a2-05 3, a2-06 2, a2-07 3, a2-08 2, a2-09 4, a2-10 1; 10 fixed (11 sentences, 7 stories), 12 owner hint questions, 9 for the native reader, 3 translation notes; verdicts 3 OK, 7 FIX, 0 REWRITE |
| Flagged translations per language | tr 4 of 148, en 3 of 148, on 5 sentences (compare step, `review/stories-a2-{tr,en}-result.csv`; 0 wrong, 5 unsure, 2 style; DeepL not read); owner sheet `review/stories-a2-owner.md` |
| Native-read errors per 100 sentences; stories marked unnatural | pending (the owner's reader) |
| Agent minutes per story (writer) | about 9 (about 90 minutes for 10, tooling included) |
| Owner minutes per story | pending |

## Staged and unreleased (checked 2026-12-13)
- `npm run typecheck` clean; `npm test` 503 tests, 503 pass (no script or test changed); `npm run validate` "content is
  valid", "audio is valid". No script reads `data/stories/` (`grep` of `scripts/`).
- `npm run release` was **not** run: it has no dry-run flag and writes `release/` and `manifest.json`. Instead
  `.cache/release-dry.ts` called `buildRelease` with the CLI's own inputs (`loadContent()`, `loadLiveSentences`,
  `RELEASE_MINIMUMS`) in memory and wrote nothing: release 8 would hold `words.json`, `annotations.json`,
  `categories.json`, `translations-{tr,en,uk}.json`, `sentences.json`, `sentence-translations-{tr,en}.json`, and no story
  file or story text. `manifest.json` and `release/` are unchanged on this branch.

## Appendix: the check runner (repeatable)
Run on content commit `6f7cefb` (`origin/main`) plus this branch's story files, 2026-12-13. The files lived in the
git-ignored `.cache/` of the worktree (not in `scripts/`, card rule). To repeat: `npm ci`, `npm run b1-pool -- --fetch`,
save the two files below as `.cache/story-lib.ts` and `.cache/story-check.ts`, then `npx tsx .cache/story-check.ts`
(exit 0, "No errors: every token is class (a), (b), (c) or (d)."). The writer's aid that turned the source text and the
hand-set ids into the story file is not needed to repeat the check: the check reads only the stored ids.

`.cache/story-lib.ts`:
```ts
// T-542 scratch helpers (not committed to scripts/; text copied into data/stories/pilot-findings.md, appendix).
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { lemmaCandidates, loadIrregularForms, makeInflected } from '../scripts/inflection.ts';
import { lemmaPos, loadFunctionWords, makeLevelOf } from '../scripts/sentence-check.ts';
import { STAGES, loadStage } from '../scripts/stage.ts';
import type { StageName } from '../scripts/stage.ts';
import { loadContent } from '../scripts/validate.ts';
import type { Word } from '../scripts/validate.ts';

export const root = join(import.meta.dirname, '..');
const read = (f: string) => JSON.parse(readFileSync(join(root, f), 'utf8'));

/** Story tokens: split on spaces, strip sentence punctuation (. ? ! , :) at the ends; apostrophes and hyphens stay. */
export const storyTokens = (nl: string) =>
  nl.normalize('NFC').split(/\s+/).filter(Boolean).map((t) => t.replace(/^[„“"]+/, '').replace(/[.?!,:;”"]+$/, ''));

export const own: Word[] = read('data/words-own.json');
export const ownById = new Map(own.map((w) => [w.id, w]));
export const lowLevel = own.filter((w) => w.cefr === 'A1' || w.cefr === 'A2');
export const functionWords = loadFunctionWords();
export const irregular = loadIrregularForms();
export const openTaal = new Set(
  readFileSync(join(root, '.cache', 'b1', 'wordlist.txt'), 'utf8').split('\n').map((l) => l.trim().normalize('NFC').toLowerCase()),
);
export const annotations = new Map<string, { article?: string | null }>(
  (read('data/annotations.json') as { word_id: string; article?: string | null }[]).map((a) => [a.word_id, a]),
);
export const hints = Object.fromEntries(
  ['tr', 'en', 'uk'].map((l) => [l, new Map((read(`data/translations/${l}.json`).words as { word_id: string; text: string }[]).map((r) => [r.word_id, r.text]))]),
) as Record<'tr' | 'en' | 'uk', Map<string, string>>;

/** Strict form check bound to one stored word: the lemma itself, or (in OpenTaal) a rule-based or listed irregular form of that lemma and part of speech. */
export function isFormOf(token: string, w: Word): boolean {
  const t = token.normalize('NFC').toLowerCase().replace(/’/g, "'");
  const lemma = w.lemma_nl.normalize('NFC').toLowerCase();
  if (t === lemma) return true;
  if (!openTaal.has(t)) return false;
  return lemmaCandidates(t)[w.pos].includes(lemma) || irregular.get(t) === lemma;
}

/** A split separable verb: particle + token is a form of the stored verb, and the particle is another token of the sentence. */
export function splitParticle(token: string, w: Word, sentence: string[]): string | null {
  if (w.pos !== 'verb') return null;
  const lemma = w.lemma_nl.toLowerCase();
  for (const p of sentence.map((s) => s.toLowerCase())) {
    if (p !== token.toLowerCase() && lemma.startsWith(p) && p.length >= 2 && isFormOf(p + token.toLowerCase(), w)) return p;
  }
  return null;
}

/** Candidate A1/A2 words for a token, by the strict check. */
export const candidates = (token: string) => lowLevel.filter((w) => isFormOf(token, w));

/** What today's sentence check (`checkSentence` token loop, live + staged words, OpenTaal on) would say, unbound to any id. */
const live = loadContent();
const staged = (Object.keys(STAGES) as StageName[]).flatMap((n) => loadStage(n).words);
const allWords = [...live.words, ...staged];
const levelOf = makeLevelOf(allWords);
const inflected = makeInflected(openTaal, lemmaPos(allWords), irregular);
export function sentenceStageSays(token: string): string {
  const t = token.normalize('NFC').toLowerCase().replace(/’/g, "'");
  if (functionWords.has(t)) return 'function';
  const direct = levelOf(t);
  if (direct) return `${direct} ${t}`;
  const lemma = inflected(t);
  const lv = lemma ? levelOf(lemma) : null;
  return lv ? `${lv} ${lemma}` : 'unknown';
}
```

`.cache/story-check.ts`:
```ts
// T-542 scratch runner: checks data/stories/stories-a2.json token by token (vocabulary rule, decision 4) and prints the
// coverage table and the hand-resolved gaps as markdown. Not committed to scripts/ (card: "How the rule is checked today").
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { annotations, candidates, functionWords, hints, isFormOf, openTaal, ownById, root, sentenceStageSays, splitParticle, storyTokens } from './story-lib.ts';

type Tok = { t: string; kind: 'word' | 'function' | 'name' | 'extra'; word_id?: string; gloss?: { tr: string; en: string; uk: string } };
type Story = { id: string; level: string; theme: string; title_nl: string; reviewed: boolean; sentences: { n: number; nl: string; tokens: Tok[] }[] };
const stories: Story[] = JSON.parse(readFileSync(join(root, 'data', 'stories', 'stories-a2.json'), 'utf8'));
const namesFile = JSON.parse(readFileSync(join(root, 'data', 'stories', 'approved-names.json'), 'utf8'));
const names = new Set<string>([...namesFile.proposed, ...namesFile.approved].map((n: { name: string }) => n.name));
const themes = new Set((JSON.parse(readFileSync(join(root, 'data', 'categories.json'), 'utf8')) as { id: string }[]).map((c) => c.id));
console.error(`OpenTaal wordlist: ${openTaal.size} forms`);

const errors: string[] = [];
const rows: string[] = [];
const gaps: string[] = [];
const homographs: string[] = [];
const particles: string[] = [];
let firstPassDiffs = 0;
const seenThemes = new Set<string>();
for (const s of stories) {
  const err = (m: string) => errors.push(`${s.id}: ${m}`);
  if (s.level !== 'A2' || s.reviewed !== false) err('level must be A2 and reviewed false');
  if (!themes.has(s.theme) || seenThemes.has(s.theme)) err(`theme ${s.theme} unknown or used twice`);
  seenThemes.add(s.theme);
  const c = { tokens: 0, fn: 0, a1: 0, a2: 0, name: 0, extra: 0, unknown: 0 };
  for (const sen of s.sentences) {
    const surface = storyTokens(sen.nl);
    if (surface.join(' ') !== sen.tokens.map((x) => x.t).join(' ')) err(`${sen.n}: tokens do not match the sentence text`);
    if (sen.tokens.length > 12) err(`${sen.n}: ${sen.tokens.length} tokens (pilot rule: at most 12)`);
    sen.tokens.forEach((tok, i) => {
      c.tokens += 1;
      const low = tok.t.toLowerCase();
      const where = `${sen.n}.${i} "${tok.t}"`;
      const stage = sentenceStageSays(tok.t);
      if (tok.kind === 'function') {
        if (!functionWords.has(low)) { c.unknown += 1; err(`${where}: not a function word`); } else c.fn += 1;
        return;
      }
      if (tok.kind === 'name') {
        if (!names.has(tok.t)) { c.unknown += 1; err(`${where}: not in approved-names.json`); } else c.name += 1;
        gaps.push(`| ${s.id} | ${sen.n} | ${tok.t} | name | name (proposed list) | ${stage} |`);
        return;
      }
      if (tok.kind === 'extra') {
        const g = tok.gloss;
        if (!g?.tr || !g.en || !g.uk) err(`${where}: extra without tr/en/uk gloss`);
        c.extra += 1;
        gaps.push(`| ${s.id} | ${sen.n} | ${tok.t} | glossed extra | extra (${g?.en}) | ${stage} |`);
        return;
      }
      const w = tok.word_id ? ownById.get(tok.word_id) : undefined;
      if (!w || (w.cefr !== 'A1' && w.cefr !== 'A2')) { c.unknown += 1; err(`${where}: word_id ${tok.word_id} is not a live A1/A2 word`); return; }
      const particle = isFormOf(tok.t, w) ? null : splitParticle(tok.t, w, surface);
      if (!isFormOf(tok.t, w) && !particle) { c.unknown += 1; err(`${where}: not a form of ${w.id}`); return; }
      for (const l of ['tr', 'en', 'uk'] as const) if (!hints[l].get(w.id)) err(`${where}: ${w.id} has no ${l} hint`);
      if (w.cefr === 'A1') c.a1 += 1; else c.a2 += 1;
      // de/het: a noun in lemma form right after (or one adjective after) "de"/"het" must match the annotation
      const art = annotations.get(w.id)?.article;
      const prev = sen.tokens[i - 1]?.t.toLowerCase();
      const prev2 = sen.tokens[i - 2]?.t.toLowerCase();
      const a = prev === 'de' || prev === 'het' ? prev : sen.tokens[i - 1]?.kind === 'word' && (prev2 === 'de' || prev2 === 'het') ? prev2 : undefined;
      if (w.pos === 'noun' && art && a && low === w.lemma_nl.toLowerCase() && a !== art) err(`${where}: article ${a}, annotation ${art}`);
      // trap: a verb form whose particle stands later in the sentence ("legt ... uit") must not keep the bare verb's id
      if (!particle && w.pos === 'verb') {
        for (const p of surface.slice(i + 1).map((x) => x.toLowerCase())) {
          const sep = candidates(p + low).filter((x) => x.pos === 'verb' && x.lemma_nl.startsWith(p));
          if (sep.length) particles.push(`${s.id} ${where}: "${p}" later in the sentence makes it ${sep.map((x) => x.id).join('/')}, stored ${w.id}`);
        }
      }
      const others = candidates(tok.t).filter((x) => x.id !== w.id);
      if (others.length) homographs.push(`${s.id} ${sen.n} "${tok.t}" = ${w.id} (rules also allow ${others.map((x) => x.id).join(', ')})`);
      const stageLemma = stage.split(' ')[1];
      const kind = particle ? 'split separable verb' : stage === 'unknown' ? 'unknown to the sentence stage' : stageLemma !== w.lemma_nl.toLowerCase() ? 'homograph or other lemma' : null;
      if (kind) {
        firstPassDiffs += 1;
        gaps.push(`| ${s.id} | ${sen.n} | ${tok.t}${particle ? ` … ${particle}` : ''} | ${kind} | ${w.id} | ${stage} |`);
      }
      if (w.lemma_nl.toLowerCase() !== low && /^[a-z]+$/.test(w.lemma_nl) && w.pos === 'noun' && low.length > w.lemma_nl.length + 4) gaps.push(`| ${s.id} | ${sen.n} | ${tok.t} | check: long form | ${w.id} | ${stage} |`);
    });
  }
  const limit = c.tokens >= 100 ? 2 : 1;
  if (c.tokens < 90 || c.tokens > 130) err(`${c.tokens} tokens (90 to 130)`);
  if (c.extra > limit) err(`${c.extra} glossed extras (limit ${limit})`);
  const known = c.fn + c.a1 + c.a2 + c.name;
  rows.push(`| ${s.id} | ${s.theme} | ${c.tokens} | ${c.fn} | ${c.a1} | ${c.a2} | ${c.name} | ${c.extra} (${((100 * c.extra) / c.tokens).toFixed(1)}%) | ${c.unknown} | ${((100 * known) / c.tokens).toFixed(1)}% |`);
}
console.log('| Story | Theme | Tokens | Function | A1 | A2 | Names | Glossed extras | Unknown | Known share |');
console.log('|---|---|---|---|---|---|---|---|---|---|');
rows.forEach((r) => console.log(r));
console.log('\n| Story | Sentence | Token | Gap | Writer\'s resolution | Sentence stage alone says |');
console.log('|---|---|---|---|---|---|');
gaps.forEach((g) => console.log(g));
console.log(`\nParticle check (a later token that could be the particle of a separable verb; the writer decides):\n${particles.map((h) => `- ${h}`).join('\n')}`);
console.log(`\nHomographs (the spelling rules allow more than one A1/A2 word; the stored id is the writer's):\n${homographs.map((h) => `- ${h}`).join('\n')}`);
console.log(`\nTokens where the stored id differs from the sentence stage alone: ${firstPassDiffs}`);
console.log(errors.length ? `\nERRORS (${errors.length}):\n${errors.join('\n')}` : '\nNo errors: every token is class (a), (b), (c) or (d).');
process.exit(errors.length ? 1 : 0);
```

## Batch 2 (a2-11 to a2-20): writer's part, 2026-12-13
Ten more stories on the same branch line (PR depends on #168). Written by Claude in the content-editor role; the
checker is `npm run story-check` (T-569, merged from `origin/main`), OpenTaal step on. Every row `reviewed: false`;
blind passes, independent read and owner sheet are not done yet (the PM runs them). `tr` and `en` sentence texts are
written (295 rows each, 147 new); no Ukrainian sentence text.

**Themes.** The pilot used 10 of the 16 A2 categories. Only 6 A2 categories are left (`a2-health`, `a2-clothes`,
`a2-feelings`, `a2-describing`, `a2-communication`, `a2-daily-verbs`), so the other 4 stories use the A1 categories
`a1-school-work`, `a1-nature`, `a1-city-travel`, `a1-body-health` (no theme repeated, none used twice). The owner may
prefer another way to reach 20 distinct themes.

| Story | Theme | Title |
|---|---|---|
| a2-11 | a2-health | Een week thuis |
| a2-12 | a2-clothes | Kleren voor de winter |
| a2-13 | a2-feelings | Een verrassing |
| a2-14 | a2-describing | Mijn opa |
| a2-15 | a2-communication | Een bericht |
| a2-16 | a2-daily-verbs | Een gewone ochtend |
| a2-17 | a1-school-work | De cursus |
| a2-18 | a1-nature | Op de boerderij |
| a2-19 | a1-city-travel | Een dag aan zee |
| a2-20 | a1-body-health | Sporten in het park |

### Coverage (output of `npm run story-check`)
| Story | Tokens | Function | A1 | A2 | Names | Glossed extras | Unknown | Known share |
| a2-11 | 109 | 66 | 33 | 8 | 2 | 0 (0.0%) | 0 | 100.0% |
| a2-12 | 109 | 60 | 29 | 18 | 2 | 0 (0.0%) | 0 | 100.0% |
| a2-13 | 106 | 61 | 28 | 14 | 3 | 0 (0.0%) | 0 | 100.0% |
| a2-14 | 108 | 65 | 31 | 12 | 0 | 0 (0.0%) | 0 | 100.0% |
| a2-15 | 103 | 55 | 33 | 10 | 5 | 0 (0.0%) | 0 | 100.0% |
| a2-16 | 122 | 66 | 41 | 13 | 2 | 0 (0.0%) | 0 | 100.0% |
| a2-17 | 91 | 44 | 30 | 11 | 6 | 0 (0.0%) | 0 | 100.0% |
| a2-18 | 107 | 52 | 30 | 23 | 2 | 0 (0.0%) | 0 | 100.0% |
| a2-19 | 115 | 60 | 36 | 13 | 6 | 0 (0.0%) | 0 | 100.0% |
| a2-20 | 107 | 57 | 37 | 10 | 3 | 0 (0.0%) | 0 | 100.0% |

Whole file: All: 2296 tokens (1252 function, 630 A1, 334 A2, 79 names, 1 glossed extras), 0 unknown

Batch 2 alone: 1,077 tokens in 147 sentences, 0 unknown, 0 glossed extras. Names reuse the pilot's proposed list (no new
name; `approved-names.json` only lists the new story ids).

### Gaps resolved by hand (batch 2)
- Split separable verbs, ids set by hand: a2-11 s4 "blijft ... thuis" = verb-thuisblijven; a2-16 s1 "staat ... op" =
  verb-opstaan; a2-17 s7 "legt ... uit" = verb-uitleggen and s8 "werken ... samen" = verb-samenwerken; a2-19 s7 "komt
  ... aan" = verb-aankomen. Not split: a2-19 s3 "staat ... op perron vier" is verb-staan (preposition; the checker lists it
  "for a person", same as a2-05 s3).
- Homographs set by hand (the rules also allow another word): werken/werk (verb-werken a2-11 s4 and s12, a2-15 s6, a2-17 s8;
  noun-werk a2-11 s14, a2-16 s10), heet (verb-heten), les (noun-les, not lezen), bel (noun-bel), bezoek (verb-bezoeken),
  stad (noun-stad, not staan), winkel (noun-winkel), duur (adj-duur), druk (adj-druk), vroeg (adj-vroeg, not vragen), sport
  and sporten (verb-sporten), rust (verb-rusten), rusten (verb-rusten), douche (noun-douche), Volgende (adj-volgend), broodje
  (noun-broodje), regenen (verb-regenen), slapen (verb-slapen), bellen (verb-bellen).
- A wrong id would still pass the checker when it is a form of the stored word: the writer re-read every content token
  against its English hint (list below) and caught one such case (a2-11 s14 "werk" first came out as verb-werken).

### Hints that would mislead: rewritten before the check was final
`weer` (hint "weather", sense "again": a2-11 s14 and a2-20 s13), `draagt` (hint "to carry", sense "to wear": a2-12 s14,
a2-14 s4), `doet pijn` (hint "to do": a2-11 s3, a2-20 s5, now `heeft pijn`), `ver weg` (weg = "road": a2-13 s3),
`gaat de bel` (a2-13 s5, now `hoort ze de bel`), `koeien` (not derived by the checker: now singular `koe`), `oren` (not
derived: now `mond`), `bank` (hint "bank", sense park bench: story rewritten to `gras`), `blij` and `nieuws` (not in the lists).
For the independent read to judge: `lief` (hint "sweet", sense "gentle"/"kind": a2-14 s10, a2-18 s9), `vindt ... mooi/
moeilijk` (hint "to find", sense "to think": a2-12 s8, a2-17 s11, a2-18 s15), `plaatsen` ("place", here seats: a2-19 s4),
`pakt` ("to grab", sense "takes": a2-16 s7, a2-18 s11), `gaat het regenen` (hint "to go"), `hoeft` ("to need to", sense
"does not have to": a2-11 s12), `uur` in "om zeven uur", `huisarts`/`arts` (two words for doctor in a2-11), `neemt een douche`,
`staat` for a train at a platform.

### Words the batch wanted but the lists lack (same proposals as the pilot table)
`eerst`, `daarna`, `toch`, `weer` (adverb), `blij`, `beetje`, `iemand`, `niemand`, `iedereen`, `alles`, `tas`, `mouw`,
`koeien` and `oren` (irregular plurals, checker rule), `foto's` style apostrophe plurals (avoided).

## Batch 3 (a2-21 to a2-30): writer's part, 2026-12-14
Ten more stories on the batch-2 branch line (PR depends on #171). Written by Claude in the content-editor role; checked with
`npm run story-check` (T-569), OpenTaal step on. Every row `reviewed: false`. Blind passes, independent read, DeepL and the owner
sheet are not done (the PM runs them). `tr` and `en` sentence texts are written (144 rows each); no Ukrainian sentence text.

**Themes.** All 16 A2 categories are already used (the pilot used 10; batch 2 used the other six, a2-11 to a2-16). So no A2
category is free and batch 3 uses ten of the eleven A1 categories that no story uses yet: `a1-people`, `a1-home`, `a1-food`,
`a1-time`, `a1-free-time`, `a1-daily-verbs`, `a1-feelings`, `a1-describing`, `a1-communication`, `a1-shopping` (left over:
`a1-clothes`). No theme repeats across the 30 stories. The plots differ from the A2-category stories on a similar topic (a
market day, not a shop visit; a cupboard to assemble, not a move).

| Story | Theme | Title |
|---|---|---|
| a2-21 | a1-people | Een nieuwe buur |
| a2-22 | a1-home | Een kast voor de slaapkamer |
| a2-23 | a1-food | Het ontbijt van zondag |
| a2-24 | a1-time | Vier seizoenen |
| a2-25 | a1-free-time | Een avond met muziek |
| a2-26 | a1-daily-verbs | De sleutel |
| a2-27 | a1-feelings | Ik mis mijn familie |
| a2-28 | a1-describing | Stad en dorp |
| a2-29 | a1-communication | Een brief |
| a2-30 | a1-shopping | Op de markt |

### Coverage (output of `npm run story-check` on this branch)
| Story | Tokens | Function | A1 | A2 | Names | Glossed extras | Unknown | Known share |
|---|---|---|---|---|---|---|---|---|
| a2-21 | 105 | 64 | 29 | 5 | 7 | 0 (0.0%) | 0 | 100.0% |
| a2-22 | 102 | 54 | 30 | 13 | 5 | 0 (0.0%) | 0 | 100.0% |
| a2-23 | 92 | 45 | 33 | 12 | 2 | 0 (0.0%) | 0 | 100.0% |
| a2-24 | 110 | 70 | 28 | 9 | 3 | 0 (0.0%) | 0 | 100.0% |
| a2-25 | 99 | 51 | 26 | 17 | 5 | 0 (0.0%) | 0 | 100.0% |
| a2-26 | 94 | 54 | 30 | 6 | 4 | 0 (0.0%) | 0 | 100.0% |
| a2-27 | 99 | 58 | 29 | 11 | 1 | 0 (0.0%) | 0 | 100.0% |
| a2-28 | 114 | 67 | 33 | 9 | 5 | 0 (0.0%) | 0 | 100.0% |
| a2-29 | 100 | 53 | 30 | 12 | 5 | 0 (0.0%) | 0 | 100.0% |
| a2-30 | 96 | 52 | 24 | 17 | 3 | 0 (0.0%) | 0 | 100.0% |

Whole file: All: 3307 tokens (1820 function, 922 A1, 445 A2, 119 names, 1 glossed extras), 0 unknown. Batch 3 alone: 1,011
tokens in 144 sentences, 0 unknown, 0 glossed extras, at most 12 tokens per sentence. No new name: the 18 proposed names are
reused (only their story lists changed in `approved-names.json`); the cap of 20 is untouched. Every class (a) token's id has
a tr, en and uk word hint (the checker fails otherwise).

### Gaps resolved by hand (batch 3)
- Split separable verbs, ids set by hand: a2-23 s12 "ruimen ... op" = verb-opruimen; a2-26 s6 "denkt ... na" = verb-nadenken;
  a2-27 s10 "nodigt ... uit" = verb-uitnodigen. The checker gave no later-particle warning for batch 3 (the four warnings of
  the run are the old a2-02, a2-05, a2-09 and a2-19 cases).
- Homographs set by hand (the rules also allow another word; every occurrence read in its sentence): heet = verb-heten (a2-21
  s1, s3); werk = noun-werk (a2-22 s6, s8, a2-27 s2, a2-29 s8); broodje = noun-broodje; wind = noun-wind (not winnen);
  regen = noun-regen; sneeuw = noun-sneeuw; spelen = verb-spelen (not noun spel); Volgende = adj-volgend (a2-25, a2-30);
  bel = verb-bellen (a2-27 s7); bezoek = noun-bezoek; stad = noun-stad (not staan); druk = adj-druk; winkel = noun-winkel;
  duur = adj-duur (a2-28, a2-30; not duren); antwoorden = verb-antwoorden (a2-29 s6); leeg = adj-leeg (not legen);
  regent = verb-regenen (not rennen).
- Sense check by hand: every stored id was read against its English hint (the checker passes a form of the stored word even
  when the sense is wrong, the werk verb/noun pitfall of batch 2). Four sentences were rewritten because the hint would
  mislead: `hard` for volume (a2-25 s5, now "soms moeilijk"), `lucht` = "sky" for air (a2-28 s10, now `tuin`), `blad` = "leaf"
  for a sheet (a2-29 s7, now "pen en papier"), `zet thee` with "to put" for to make (a2-23 s2, now `maakt`).
- The batch-2 patterns were avoided: no `gaat het regenen` (only `regent het`), no `lief`, no `staat ... op perron`; `houden
  van`, `vinden` for "to think", `weer` as "again", `doet pijn` and `boodschappen` were not used either.

### Left for the independent read to judge
`staat` (a2-26 s1: Tom stands in front of the door, hint "to stand"), `fijn` (hint "lovely", a2-21 s14), `aardig` (hint
"kind"), `valt er veel regen` (a2-24 s7, hint "to fall"), `ligt er sneeuw` (a2-24 s9), `haalt` (hint "to fetch", a2-22 s2),
`roept dat` (a2-30 s5), `zaal` (hint "hall", a2-25 s9), `bezoek` in "op bezoek komt" (a2-27 s14), `uur` in "twee uur" and "een
uur", `mensen` (hint "human being"), "Die geeft hij aan zijn buur" (a2-26 s15: the new key goes to the neighbour), "Welk
seizoen is jouw seizoen?" (a2-24 s14), and `ontbijt` as a verb ("ontbijt de familie", a2-23 s1).

### Words the batch wanted but the lists lack
Same proposals as the pilot table: `eerst`, `daarna`, `iets`, `niemand`, `alles`, `ooit`, `bijna`, `vooral`, `liever`,
`beter`, `kleren`, `tas`, `blij`, `kilo`, `postzegel`, `pannenkoek`, `ei` (the stories use `kilogram`, `broodje`, `appel`).

## Batch 4 (a2-31 to a2-40): writer's part, 2026-12-14
Ten more stories on the batch-3 branch line (PR depends on #184). Written by Claude in the content-editor role; checked with
`npm run story-check` (T-569), OpenTaal step on. Every row `reviewed: false`. Blind passes, the independent read (fit check),
DeepL and the owner sheet are not done (the PM runs them). `tr` and `en` sentence texts are written (157 rows each); no
Ukrainian sentence text. The writer's own FIT/WEAK mark per sentence is in `review/stories-a2b4-writer-fit.csv`.

**Themes.** Only `a1-clothes` was still unused after batch 3, so a2-31 takes it; the other nine reuse an A2 category with a
topic no earlier story has (a parcel, a tourist, broken heating, a job application, a storm, a museum, a wedding, a
restaurant, a lost wallet). The pilot rule "each story on a different theme" holds within this batch, not across all 40;
the owner may prefer another way to count themes.

| Story | Theme | Title |
|---|---|---|
| a2-31 | a1-clothes | Een trui met een vlek |
| a2-32 | a2-services | Een pakket |
| a2-33 | a2-city-transport | Een toerist op het plein |
| a2-34 | a2-home | De verwarming |
| a2-35 | a2-work-study | Een sollicitatie |
| a2-36 | a2-nature-weather | Een storm |
| a2-37 | a2-free-time | In het museum |
| a2-38 | a2-people | Een bruiloft |
| a2-39 | a2-food | In het restaurant |
| a2-40 | a2-daily-verbs | De portemonnee |

### Coverage (output of `npm run story-check` on this branch)
| Story | Tokens | Function | A1 | A2 | Names | Glossed extras | Unknown | Known share |
|---|---|---|---|---|---|---|---|---|
| a2-31 | 126 | 68 | 32 | 23 | 3 | 0 (0.0%) | 0 | 100.0% |
| a2-32 | 127 | 62 | 30 | 25 | 10 | 0 (0.0%) | 0 | 100.0% |
| a2-33 | 124 | 70 | 21 | 28 | 5 | 0 (0.0%) | 0 | 100.0% |
| a2-34 | 116 | 59 | 31 | 22 | 4 | 0 (0.0%) | 0 | 100.0% |
| a2-35 | 127 | 69 | 24 | 27 | 7 | 0 (0.0%) | 0 | 100.0% |
| a2-36 | 125 | 69 | 29 | 22 | 5 | 0 (0.0%) | 0 | 100.0% |
| a2-37 | 120 | 65 | 24 | 29 | 2 | 0 (0.0%) | 0 | 100.0% |
| a2-38 | 126 | 67 | 30 | 20 | 9 | 0 (0.0%) | 0 | 100.0% |
| a2-39 | 122 | 62 | 28 | 26 | 6 | 0 (0.0%) | 0 | 100.0% |
| a2-40 | 129 | 75 | 28 | 23 | 3 | 0 (0.0%) | 0 | 100.0% |

Whole file: All: 4549 tokens (2486 function, 1199 A1, 690 A2, 173 names, 1 glossed extras), 0 unknown. Batch 4 alone: 1,242
tokens in 157 sentences, 0 unknown, 0 glossed extras, at most 12 tokens per sentence. No new name: 14 of the 18 proposed names
are reused (only their story lists changed in `approved-names.json`); the cap of 20 is untouched. Every class (a) token's id
has a tr, en and uk word hint (the checker fails otherwise).

### A2 pool coverage (why these topics)
Batches 1 to 3 used 215 of the 988 A2 words (21.8%) and A2 tokens were 13.5% of their running text. Batch 4 aims at the
under-covered words: 245 A2 tokens (19.7% of its text), 134 distinct A2 words, 86 of them in no earlier story. After batch 4
the 40 stories use 301 of the 988 A2 words (30.5%).

| A2 category | A2 words | used in a2-01..30 | used after batch 4 |
|---|---|---|---|
| a2-city-transport | 75 | 10 | 25 |
| a2-clothes | 24 | 6 | 10 |
| a2-communication | 76 | 11 | 17 |
| a2-daily-verbs | 95 | 19 | 23 |
| a2-describing | 97 | 15 | 21 |
| a2-feelings | 55 | 17 | 20 |
| a2-food | 52 | 21 | 26 |
| a2-free-time | 97 | 22 | 27 |
| a2-health | 55 | 6 | 6 |
| a2-home | 69 | 15 | 25 |
| a2-nature-weather | 95 | 25 | 32 |
| a2-people | 19 | 1 | 5 |
| a2-services | 41 | 12 | 20 |
| a2-shopping | 42 | 10 | 12 |
| a2-time | 7 | 1 | 1 |
| a2-work-study | 89 | 24 | 31 |

Still thin after batch 4: `a2-health` (6 of 55; most of its unused words are body parts and medical terms that the content
limits on medicine advice make hard to use), `a2-time` (1 of 7), `a2-shopping` and `a2-communication`.

A2 target words used at least twice per story (the pilot proposal is 8 to 12 per story; batch 4 reaches 4 to 7, like the
earlier batches, because a 90 to 130 token story with mostly A1 support words has room for few repeats): a2-31 trui, vlek,
droog, waslijn, drogen; a2-32 pakket, postbode, webwinkel, bericht, huisnummer; a2-33 hotel, toerist, brug, gracht, route,
toren; a2-34 verwarming, eigenaar, deken, draad; a2-35 chauffeur, bedrijf, manager, ervaring, baan, werkdag; a2-36 tak,
geluid, hek, kapot; a2-37 museum, schilderij, tekenen, kunstenaar, molen, potlood, tekening; a2-38 bruiloft, jurk, bruid,
dansen; a2-39 pizza, pasta, bestellen, vriendelijk, rekening; a2-40 portemonnee, loket, rijbewijs, chauffeur, passagier.

### Gaps resolved by hand (batch 4)
- Split separable verbs, ids set by hand: a2-34 s2 "komt ... thuis" = verb-thuiskomen; a2-36 s12 "ruimen ... op" =
  verb-opruimen; a2-40 s2 "stapt ... uit" = verb-uitstappen. Not split: a2-33 s10 "staat op de hoek" is verb-staan
  (preposition; the checker lists it "for a person", like a2-05 s3 and a2-19 s3).
- Homographs set by hand (the checker found two candidates; every occurrence read in its sentence): droog = adj-droog (not
  drogen); pakket = noun-pakket (not pakken); werk = noun-werk (a2-34, a2-35, a2-40) and werken = verb-werken (a2-32 s3);
  volgende = adj-volgend; links = adj-links (not link); boten = noun-boot (not bot); staat = verb-staan (not opstaan); slapen =
  verb-slapen (not slaap); gesprek = noun-gesprek (not spreken); vroeg = adj-vroeg (not vragen); wind = noun-wind (not
  winnen); winkel = noun-winkel; stad = noun-stad; dansen = verb-dansen (not dans); feest = noun-feest (not feesten); vis =
  noun-vis (not vissen); kok = noun-kok (not koken); open = adj-open (not openen); duur = adj-duur (not duren); hete and heet
  = adj-heet (not heten); haar in "in haar haar" = noun-haar (the second one); Laat = adj-laat (not laten).
- Sense check by hand: every stored id was read against its English hint. Six sentences were rewritten before the check was
  final because the hint would mislead or the Dutch was weak: `lekker warm` (lekker = "tasty", a2-34, now "warm"), `dikke
  dekens` (dik = "fat", now "warme dekens"), `ijs` for ice cream (hint "ice", a2-39, now `taart`), `gaat trouwen` (gaan as a
  future, the batch-2 pattern, a2-38, now `trouwt`), `gelukkig met zijn trui` (a2-31, "blij met" is the usual phrase and blij
  is not in the lists, now "gaat ... in zijn schone trui naar school"), and the "bedrijf van de bus" plot of a2-40 (now the
  station counter, `loket`). a2-35 s7 word order fixed ("op vrijdag een gesprek").
- The earlier patterns were avoided: no `weer` as "again", no `vinden` for "to think", no `doet pijn`, no `lief`, no `draagt`
  for "to wear", no `zit` for things in a place, no `kaart` for a menu or postcard, no `de was` (was is a function word).

### Writer's FIT/WEAK marks (for the independent read to judge)
`review/stories-a2b4-writer-fit.csv`: 157 sentences, 149 FIT, 8 WEAK. WEAK means natural Dutch with a hint that may mislead,
or Dutch a teacher would phrase another way because the usual word is not in the lists: a2-31 s11 (`haalt` = "to fetch"),
a2-32 s7 (`zet` = "to put" in "handtekening zetten"), a2-32 s9 ("Het bericht zegt:" for "In het bericht staat:"), a2-33 s7
("naar links" for "linksaf"), a2-33 s10 (`staat` = "to stand" for a building), a2-35 s7 (`gesprek` = "conversation" for a job
interview), a2-40 s6 and s14 (`zijn` where Dutch says `zitten`). Also for the reader, marked FIT: `vrouw` = "woman" for wife
(a2-35 s8, a2-36 s2 and s12, as in earlier batches), `hard` in "waait het erg hard", `nicht` = "cousin (female)" (also niece),
`schrift` = "exercise book" for the girl's notebook, and the one perfect tense of the batch (a2-40 s11, "heeft ... gevonden").

### Words the batch wanted but the lists lack
Same proposals as the pilot table, plus: `linksaf`, `blij` (again), `zich` (reflexive verbs avoided), `mee` (meenemen,
meegaan: the particle is not a function word), `terug` (teruggeven, terugkomen split forms), `iets`, `niets`, `iedereen`,
`boek` (not in the A1 or A2 lists), `menu`, `sollicitatiegesprek`, `vanavond`.

## Batch 5 (a2-41 to a2-50): writer's part, 2026-12-23 (P-575)
Ten more stories on the batch-4 line (the T-686 branch, with content main merged in for the story-sheet converter). Written by
Claude in the content-editor role; checked with `npm run story-check`, OpenTaal step on. Every row `reviewed: false`. The
independent fit check, the blind passes, DeepL and the compare editor are not done (the PM runs them). `tr` and `en`
sentence texts are written (162 rows each); no Ukrainian sentence text. The writer's FIT/WEAK mark per sentence is in
`review/stories-a2b5-writer-fit.csv`.

**Themes.** Ten situations no story of a2-01 to a2-40 has (airport, a test at university, a sports injury, the zoo, a
football match, the hairdresser, saving for a phone, cooking for friends, a quarrel by text message, an alarm clock). Every
A2 category is used again; `a2-time` (1 of 7 words before) and `a2-health` get new words.

| Story | Theme | Title |
|---|---|---|
| a2-41 | a2-city-transport | Op de luchthaven |
| a2-42 | a2-work-study | De test |
| a2-43 | a2-health | Een blessure |
| a2-44 | a2-nature-weather | In de dierentuin |
| a2-45 | a2-free-time | De wedstrijd |
| a2-46 | a2-services | Bij de kapper |
| a2-47 | a2-shopping | Geld sparen |
| a2-48 | a2-food | Koken voor vrienden |
| a2-49 | a2-communication | Een grap |
| a2-50 | a2-time | De wekker |

### Coverage (output of `npm run story-check` on this branch)
| Story | Tokens | Function | A1 | A2 | Names | Glossed extras | Unknown | Known share |
|---|---|---|---|---|---|---|---|---|
| a2-41 | 116 | 64 | 29 | 18 | 5 | 0 (0.0%) | 0 | 100.0% |
| a2-42 | 109 | 58 | 21 | 22 | 8 | 0 (0.0%) | 0 | 100.0% |
| a2-43 | 111 | 63 | 31 | 12 | 5 | 0 (0.0%) | 0 | 100.0% |
| a2-44 | 129 | 71 | 45 | 11 | 2 | 0 (0.0%) | 0 | 100.0% |
| a2-45 | 109 | 60 | 20 | 23 | 6 | 0 (0.0%) | 0 | 100.0% |
| a2-46 | 123 | 63 | 43 | 10 | 7 | 0 (0.0%) | 0 | 100.0% |
| a2-47 | 102 | 59 | 31 | 9 | 3 | 0 (0.0%) | 0 | 100.0% |
| a2-48 | 125 | 66 | 38 | 17 | 4 | 0 (0.0%) | 0 | 100.0% |
| a2-49 | 118 | 62 | 26 | 17 | 13 | 0 (0.0%) | 0 | 100.0% |
| a2-50 | 105 | 58 | 27 | 14 | 6 | 0 (0.0%) | 0 | 100.0% |

Whole file: All: 5696 tokens (3110 function, 1510 A1, 843 A2, 232 names, 1 glossed extras), 0 unknown. Batch 5 alone: 1,147
tokens in 162 sentences, 0 unknown, 0 glossed extras, at most 12 tokens per sentence. No new name: 14 of the 18 proposed
names are reused (only their story lists changed in `approved-names.json`); the cap of 20 is untouched. Every class (a)
token's id has a tr, en and uk word hint (the checker fails otherwise). The five "for a person" notes are the same as before
(a2-02, a2-05, a2-09, a2-19, a2-33); batch 5 adds none.

### A2 pool coverage (why these topics)
Batches 1 to 4 used 301 of the 988 A2 words. Batch 5 uses 94 distinct A2 words, 83 of them in no earlier story; after batch
5 the 50 stories use 384 of the 988 A2 words (38.9%). A2 tokens are 13.3% of the batch text (153 of 1,147): lower than
batch 4 (19.7%) because the new topics (hairdresser, zoo, saving, airport) have few A2 words that fit the content limits.

| A2 category | A2 words | used in a2-01..40 | used after batch 5 |
|---|---|---|---|
| a2-city-transport | 75 | 25 | 33 |
| a2-clothes | 24 | 10 | 10 |
| a2-communication | 76 | 17 | 30 |
| a2-daily-verbs | 95 | 23 | 24 |
| a2-describing | 97 | 21 | 24 |
| a2-feelings | 55 | 20 | 21 |
| a2-food | 52 | 26 | 34 |
| a2-free-time | 97 | 27 | 39 |
| a2-health | 55 | 6 | 10 |
| a2-home | 69 | 25 | 28 |
| a2-nature-weather | 95 | 32 | 39 |
| a2-people | 19 | 5 | 5 |
| a2-services | 41 | 20 | 23 |
| a2-shopping | 42 | 12 | 18 |
| a2-time | 7 | 1 | 6 |
| a2-work-study | 89 | 31 | 40 |

Still thin after batch 5: `a2-clothes` (no new word), `a2-people` (5 of 19), `a2-daily-verbs`, `a2-describing`, `a2-feelings`.
Batch 6 candidates: a clothes story with `uniform`, `riem`, `horloge`, `armband`; a people story with `echtpaar`,
`tiener`, `weduwe`, `bijnaam`; a describing story with `smal`, `breed`, `streng`, `keurig`.

### Gaps resolved by hand (batch 5)
- Homographs set by hand (the checker found two candidates; every occurrence read in its sentence): test = noun-test (not
  testen); volgende = adj-volgend; druk = adj-druk (not drukken); reis = noun-reis and reden = noun-reden (not reizen,
  rijden); voetbal = noun-voetbal; spelen = verb-spelen; slapen = verb-slapen; gelijk = adj-gelijk (not lijken); fiets =
  noun-fiets; stad = noun-stad; duur = adj-duur; winkel = noun-winkel; bonen = noun-boon (not bon); appen = verb-appen;
  bellen = verb-bellen; internet = noun-internet; haar in "haar haar" and "het haar" = noun-haar.
- Split separable verbs, ids set by hand: a2-45 none; a2-47 s7 "geeft ... uit" = verb-uitgeven; a2-49 s7 "neemt ... op" =
  verb-opnemen; a2-50 s4 "staat ... op" = verb-opstaan.
- Rewritten before the check was final because the hint would mislead (every stored id was read against its English hint):
  `dik` for a swollen foot (a2-43, now "rood"); `hard` for a loud alarm (a2-50, now "maakt veel geluid"); `lage prijs`
  (a2-47, now "goedkoop"); `bakt` the sausage in a pan (hint "to bake", a2-48, now `kookt` the rice); `vriendin` as
  "girlfriend" (a2-42, now only the name); `vinden` for "to think" (a2-44, a2-49); `loopt snel` for running (a2-43, now "is
  snel"). Words missing from the lists and avoided: `balie`, `paspoort`, `koffer`, `knippen`, `afspraak`, `vertrekken`,
  `bijna`, `eerst`, `daarna`, `groenten` (plural of an -e noun; the checker stored form needs the singular, so "met groente"),
  `apen` (plural of `aap`; the checker does not lengthen it, so the story uses the singular), `appt`, `alles`.
- The earlier patterns were avoided: no `weer` as "again", no `doet pijn`, no `lief`, no `draagt`, no `zit` for things in a
  place, no `kaart`.

### Writer's FIT/WEAK marks (for the independent read to judge)
`review/stories-a2b5-writer-fit.csv`: 162 sentences, 154 FIT, 8 WEAK. WEAK means natural Dutch with a hint that may
mislead: a2-41 s2 (`gaat` for a flight), a2-41 s3 (`brengt` = "to bring" for "to take"), a2-45 s1 (`fan` tr "hayran"), a2-45
s12 (`gelijk` for a level score), a2-49 s1 and s14 (`vriendin` tr "kız arkadaş"), a2-49 s8 and s10 (singular `excuus`).
Content-limit note for the owner: a2-43 is a sports injury at a hospital and the doctor says "twee weken geen voetbal"
(a2-43 s13); it gives no medical advice beyond that line, but the owner decides whether it fits ADR-026 rule 5.
