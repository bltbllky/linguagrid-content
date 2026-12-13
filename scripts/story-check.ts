import { lemmaCandidates } from './inflection.ts';
import type { Word } from './validate.ts';

/** One token of a stored story sentence (T-542 shape); class (a) tokens carry the stored `word_id`. */
export interface StoryToken {
  t: string;
  kind: 'word' | 'function' | 'name' | 'extra';
  word_id?: string;
  gloss?: { tr?: string; en?: string; uk?: string };
}
export interface StorySentence {
  n: number;
  nl: string;
  tokens: StoryToken[];
}
export interface Story {
  id: string;
  sentences: StorySentence[];
}

/** Everything the check reads; the CLI loads it from the repository, tests pass small inline sets. */
export interface StoryContext {
  words: ReadonlyMap<string, Word>;
  openTaal: ReadonlySet<string>;
  /** Form -> lemma, `data/sentences/irregular-forms.json`. */
  irregular: ReadonlyMap<string, string>;
  functionWords: ReadonlySet<string>;
  names: ReadonlySet<string>;
  /** Optional word hints per language (word id -> text) and de/het per word id; a missing hint or a wrong article is an error. */
  hints?: Readonly<Record<string, ReadonlyMap<string, string>>>;
  articles?: ReadonlyMap<string, 'de' | 'het' | null | undefined>;
  /** Optional pilot limits: tokens per sentence, tokens per story (min, max). */
  limits?: { sentenceTokens?: number; storyTokens?: readonly [number, number] };
}

export interface Finding {
  code: string;
  where: string;
  message: string;
}
export interface Counts {
  tokens: number;
  fn: number;
  a1: number;
  a2: number;
  name: number;
  extra: number;
  unknown: number;
}
export interface SentenceResult {
  errors: Finding[];
  /** Findings the check cannot decide (a particle that may be a preposition): a person reads them, they do not fail the run. */
  forPerson: Finding[];
  counts: Counts;
}

const END_MARKS = '.?!,:';

/** Story tokens: split on spaces, strip `. ? ! , :` and quotes at the ends; apostrophes and hyphens stay inside a token. */
export const storyTokens = (nl: string): string[] =>
  nl
    .normalize('NFC')
    .split(/\s+/)
    .filter(Boolean)
    .map((t) => t.replace(/^[„“"«]+/, '').replace(/[.?!,:”"»]+$/, ''));

const norm = (token: string) => token.normalize('NFC').toLowerCase().replace(/’/g, "'");

/** The stored word decides: `token` is its lemma, or (when OpenTaal lists it) a rule-based or listed irregular form of that lemma and part of speech. */
export function isFormOf(token: string, word: Word, ctx: Pick<StoryContext, 'openTaal' | 'irregular'>): boolean {
  const t = norm(token);
  const lemma = norm(word.lemma_nl);
  if (t === lemma) return true;
  if (!ctx.openTaal.has(t)) return false;
  return lemmaCandidates(t, { story: true })[word.pos].includes(lemma) || ctx.irregular.get(t) === lemma;
}

/** Index of the later sentence token that, put in front of `token`, makes a form of `word` (a verb); -1 when none does. */
function findSplit(token: string, word: Word, sentence: readonly string[], at: number, ctx: Pick<StoryContext, 'openTaal' | 'irregular'>): number {
  if (word.pos !== 'verb') return -1;
  const lemma = norm(word.lemma_nl);
  for (let k = at + 1; k < sentence.length; k += 1) {
    const p = norm(sentence[k]!);
    if (p.length >= 2 && lemma.startsWith(p) && isFormOf(p + norm(token), word, ctx)) return k;
  }
  return -1;
}

/** The particle that stands later in `sentence` and, with `token`, is a form of the stored verb `word`; null if there is none. */
export function splitParticle(token: string, word: Word, sentence: readonly string[], ctx: Pick<StoryContext, 'openTaal' | 'irregular'>, at = sentence.indexOf(token)): string | null {
  const k = at < 0 ? -1 : findSplit(token, word, sentence, at, ctx);
  return k < 0 ? null : norm(sentence[k]!);
}

const NO_COUNTS = (): Counts => ({ tokens: 0, fn: 0, a1: 0, a2: 0, name: 0, extra: 0, unknown: 0 });

/** Checks one story sentence token by token against the stored ids (ADR-026 rule 4); never guesses an id. */
export function checkSentence(sen: StorySentence, ctx: StoryContext): SentenceResult {
  const errors: Finding[] = [];
  const forPerson: Finding[] = [];
  const counts = NO_COUNTS();
  counts.tokens = sen.tokens.length;
  const at = (i: number) => `${sen.n}.${i} "${sen.tokens[i]?.t}"`;
  const err = (code: string, where: string, message: string) => errors.push({ code, where, message });

  const closed = sen.nl.trimEnd().replace(/[”"»]+$/, '');
  if (/(\.\.\.|…)$/.test(closed) || !END_MARKS.includes(closed.at(-1) ?? ' ')) {
    err('bad-end-mark', `${sen.n}`, `sentence ends with "${closed.slice(-3)}"; only . ? ! , : are allowed`);
    return { errors, forPerson, counts };
  }
  const surface = storyTokens(sen.nl);
  if (surface.join(' ') !== sen.tokens.map((x) => x.t).join(' ')) err('tokens-mismatch', `${sen.n}`, 'tokens do not match the sentence text');
  const max = ctx.limits?.sentenceTokens;
  if (max !== undefined && sen.tokens.length > max) err('sentence-too-long', `${sen.n}`, `${sen.tokens.length} tokens (at most ${max})`);

  // The particles that a stored split verb uses; another verb cannot take them as well.
  const used = new Set<number>();
  sen.tokens.forEach((tok, i) => {
    const w = tok.kind === 'word' && tok.word_id ? ctx.words.get(tok.word_id) : undefined;
    if (w && !isFormOf(tok.t, w, ctx)) {
      const k = findSplit(tok.t, w, surface, i, ctx);
      if (k >= 0) used.add(k);
    }
  });

  sen.tokens.forEach((tok, i) => {
    const low = norm(tok.t);
    if (tok.kind === 'function') {
      if (ctx.functionWords.has(low)) counts.fn += 1;
      else (counts.unknown += 1), err('unknown-function-word', at(i), 'not a function word');
      return;
    }
    if (tok.kind === 'name') {
      if (ctx.names.has(tok.t)) counts.name += 1;
      else (counts.unknown += 1), err('unknown-name', at(i), 'not in approved-names.json');
      return;
    }
    if (tok.kind === 'extra') {
      counts.extra += 1;
      if (!tok.gloss?.tr || !tok.gloss.en || !tok.gloss.uk) err('extra-without-gloss', at(i), 'a glossed extra needs tr, en and uk');
      return;
    }
    const w = tok.word_id ? ctx.words.get(tok.word_id) : undefined;
    if (!w || (w.cefr !== 'A1' && w.cefr !== 'A2')) {
      counts.unknown += 1;
      err('bad-word-id', at(i), `word_id ${tok.word_id} is not a live A1/A2 word`);
      return;
    }
    const bare = isFormOf(tok.t, w, ctx);
    const split = bare ? -1 : findSplit(tok.t, w, surface, i, ctx);
    if (!bare && split < 0) {
      counts.unknown += 1;
      err('form-not-of-stored-lemma', at(i), `not a form of ${w.id}`);
      return;
    }
    if (w.cefr === 'A1') counts.a1 += 1;
    else counts.a2 += 1;
    for (const l of Object.keys(ctx.hints ?? {})) if (!ctx.hints?.[l]?.get(w.id)) err('missing-hint', at(i), `${w.id} has no ${l} hint`);
    // A noun in lemma form right after (or one word after) "de"/"het" must match the stored article.
    const art = ctx.articles?.get(w.id);
    const before = (d: number) => sen.tokens[i - d]?.t.toLowerCase();
    const a = before(1) === 'de' || before(1) === 'het' ? before(1) : sen.tokens[i - 1]?.kind === 'word' && (before(2) === 'de' || before(2) === 'het') ? before(2) : undefined;
    if (w.pos === 'noun' && art && a && low === norm(w.lemma_nl) && a !== art) err('article-mismatch', at(i), `article ${a}, stored ${art}`);
    if (bare && w.pos === 'verb') {
      // The bare verb passes only if no later particle makes another known verb of it (legt ... uit is not legen).
      for (let k = i + 1; k < surface.length; k += 1) {
        const p = norm(surface[k]!);
        if (p.length < 2) continue;
        for (const v of ctx.words.values()) {
          if (v.pos !== 'verb' || v.id === w.id || !norm(v.lemma_nl).startsWith(p) || !isFormOf(p + low, v, ctx)) continue;
          const message = `"${tok.t}" with later "${p}" could be ${v.id}; stored ${w.id}`;
          // Only a particle that closes the sentence and that no other stored verb has taken is certain; the rest may be a preposition.
          if (k === surface.length - 1 && !used.has(k)) err('form-not-of-stored-lemma', at(i), message);
          else forPerson.push({ code: 'particle-or-preposition', where: at(i), message });
        }
      }
    }
  });
  return { errors, forPerson, counts };
}

export interface StoryResult extends SentenceResult {
  story: string;
}

/** Checks every sentence of a story and the story-level limits; `where` carries the story id. */
export function checkStory(story: Story, ctx: StoryContext): StoryResult {
  const out: StoryResult = { story: story.id, errors: [], forPerson: [], counts: NO_COUNTS() };
  for (const sen of story.sentences) {
    const r = checkSentence(sen, ctx);
    out.errors.push(...r.errors);
    out.forPerson.push(...r.forPerson);
    for (const k of Object.keys(out.counts) as (keyof Counts)[]) out.counts[k] += r.counts[k];
  }
  for (const f of [...out.errors, ...out.forPerson]) f.where = `${story.id} ${f.where}`;
  const range = ctx.limits?.storyTokens;
  const total = out.counts.tokens;
  if (range && (total < range[0] || total > range[1])) out.errors.push({ code: 'story-length', where: story.id, message: `${total} tokens (${range[0]} to ${range[1]})` });
  if (range && out.counts.extra > (total >= 100 ? 2 : 1)) out.errors.push({ code: 'too-many-extras', where: story.id, message: `${out.counts.extra} glossed extras` });
  return out;
}
