import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

import { REVIEW_LANGUAGES, isReviewLanguage, type ReviewLanguage } from './languages.ts';
import { STAGES, loadStage, mergeStage } from './stage.ts';
import { loadContent } from './validate.ts';

export type MtLang = ReviewLanguage;
export const MT_LANGS: readonly MtLang[] = REVIEW_LANGUAGES;
export const DEFAULT_MAX_CHARS = 100_000;
export const BATCH_SIZE = 50;
export const RETRY_WAITS_MS = [1000, 2000, 4000];
export const TIMEOUT_MS = 30_000;
export const USAGE =
  `Usage: npm run mt-check -- --ids id1,id2 [--dry-run] [--lang ${REVIEW_LANGUAGES.join('|')}] [--release <n> | --stage <name> | --live] [--max-chars 100000]`;
export const TARGETS: Record<MtLang, string> = { tr: 'TR', en: 'EN-GB', uk: 'UK', ar: 'AR' };

/** The languages a run covers by default: tr and en always (a missing file warns), any other only when the release has texts for it. */
export function defaultLangs(translations: Partial<Record<MtLang, unknown>>): MtLang[] {
  return MT_LANGS.filter((l) => l === 'tr' || l === 'en' || translations[l]);
}

export function endpointFor(key: string): string {
  return key.endsWith(':fx') ? 'https://api-free.deepl.com/v2/translate' : 'https://api.deepl.com/v2/translate';
}

export interface MtRow {
  id: string;
  dutch: string;
  ours: string;
}
export type MtResult = MtRow & { lang: MtLang; mt: string };

interface Word {
  id: string;
  lemma_nl: string;
  pos: string;
}
interface Annotation {
  word_id: string;
  article: 'de' | 'het' | null;
}
type Texts = { word_id: string; text: string }[];
export interface Release {
  version: number;
  words: Word[];
  annotations: Annotation[];
  translations: Partial<Record<MtLang, Texts>>;
}

const readJson = (path: string) => JSON.parse(readFileSync(path, 'utf8')) as unknown;

export function loadRelease(root: string, version?: number): Release {
  const v = version ?? (readJson(join(root, 'manifest.json')) as { content_version: number }).content_version;
  const dir = join(root, 'release', String(v));
  if (!existsSync(dir)) throw new Error(`No release folder release/${v}`);
  const translations: Release['translations'] = {};
  for (const lang of MT_LANGS) {
    const file = join(dir, `translations-${lang}.json`);
    if (existsSync(file)) translations[lang] = (readJson(file) as { words: Texts }).words;
  }
  return {
    version: v,
    words: readJson(join(dir, 'words.json')) as Word[],
    annotations: readJson(join(dir, 'annotations.json')) as Annotation[],
    translations,
  };
}

/** The staged rows as a release (version 0): only the staged words, their annotations and their texts (T-129). */
export function loadStageRelease(root: string, name = 'b1'): Release {
  const stage = loadStage(name, root);
  const merged = mergeStage(loadContent(root), stage);
  const ids = new Set(stage.words.map((w) => w.id));
  const translations: Release['translations'] = {};
  for (const lang of MT_LANGS) {
    const file = merged.translations[lang];
    if (file) translations[lang] = file.words.filter((t) => ids.has(t.word_id));
  }
  return {
    version: 0,
    words: merged.words.filter((w) => ids.has(w.id)),
    annotations: merged.annotations.filter((a) => ids.has(a.word_id)),
    translations,
  };
}

/** The live working data as a release (T-425): every word and text in data/, released or not, reviewed or not. */
export function loadLiveRelease(root: string): Release {
  const c = loadContent(root);
  const translations: Release['translations'] = {};
  for (const lang of MT_LANGS) {
    const file = c.translations[lang];
    if (file) translations[lang] = file.words;
  }
  return { version: c.manifest.content_version, words: c.words, annotations: c.annotations, translations };
}

/**
 * The A1/A2 sentences as a release (version 0, T-446): the Dutch sentence is the "lemma", so buildRows adds no article.
 * With `staged` the rows and texts of data/sentences (the B1 stage, T-483a) are added for ids the live files lack; live wins.
 */
export function loadSentenceRelease(root: string, staged = false): Release {
  const rows = readJson(join(root, 'data', 'sentences.json')) as { word_id: string; nl: string }[];
  const stagedFile = join(root, 'data', 'sentences', 'sentences.json');
  const stagedRows = staged && existsSync(stagedFile) ? (readJson(stagedFile) as { word_id: string; nl: string }[]) : [];
  const liveIds = new Set(rows.map((r) => r.word_id));
  const all = [...rows, ...stagedRows.filter((r) => !liveIds.has(r.word_id))];
  const translations: Release['translations'] = {};
  for (const lang of MT_LANGS) {
    const files = [join(root, 'data', 'sentence-translations', `${lang}.json`)];
    if (staged) files.push(join(root, 'data', 'sentences', 'translations', `${lang}.json`));
    const texts = new Map<string, string>();
    let found = false;
    for (const file of files) {
      if (!existsSync(file)) continue;
      found = true;
      for (const t of readJson(file) as Texts) if (!texts.has(t.word_id)) texts.set(t.word_id, t.text);
    }
    if (found) translations[lang] = [...texts].map(([word_id, text]) => ({ word_id, text }));
  }
  return {
    version: 0,
    words: all.map((r) => ({ id: r.word_id, lemma_nl: r.nl, pos: 'sentence' })),
    annotations: [],
    translations,
  };
}

/** The trimmed ids that are words of `release` but have no text in `lang`, in the order given; unknown ids stay buildRows' error. */
export function missingTexts(release: Release, lang: MtLang, ids: string[]): string[] {
  const words = new Set(release.words.map((w) => w.id));
  const texts = new Map((release.translations[lang] ?? []).map((t) => [t.word_id, t.text]));
  return [...new Set(ids.map((i) => i.trim()))].filter((id) => words.has(id) && !texts.get(id));
}

export function buildRows(release: Release, lang: MtLang, ids?: string[]): MtRow[] {
  const wanted = ids?.map((i) => i.trim());
  if (wanted) {
    const known = new Set(release.words.map((w) => w.id));
    for (const id of wanted) if (!known.has(id)) throw new Error(`Unknown word id: ${id}`);
  }
  const texts = new Map((release.translations[lang] ?? []).map((t) => [t.word_id, t.text]));
  const articles = new Map(release.annotations.map((a) => [a.word_id, a.article]));
  const rows: MtRow[] = [];
  for (const w of release.words) {
    const ours = texts.get(w.id);
    if (!ours || (wanted && !wanted.includes(w.id))) continue;
    const article = w.pos === 'noun' ? articles.get(w.id) : null;
    rows.push({ id: w.id, dutch: article ? `${article} ${w.lemma_nl}` : w.lemma_nl, ours });
  }
  return rows;
}

export function countChars(texts: string[]): number {
  return texts.reduce((sum, t) => sum + [...t].length, 0);
}

export function planRun(
  rows: Partial<Record<MtLang, MtRow[]>>,
  cap: number,
): { lang: MtLang; words: number; requests: number; chars: number }[] {
  const plan = MT_LANGS.filter((lang) => rows[lang]).map((lang) => {
    const r = rows[lang] ?? [];
    return {
      lang,
      words: r.length,
      requests: Math.ceil(r.length / BATCH_SIZE),
      chars: countChars(r.map((x) => x.dutch)),
    };
  });
  const total = plan.reduce((s, p) => s + p.chars, 0);
  if (total > cap) {
    throw new Error(`This run needs ${total} characters, more than the cap of ${cap} (--max-chars). Nothing was sent.`);
  }
  return plan;
}

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

export async function translateAll(
  texts: string[],
  target: MtLang,
  opts: {
    key: string;
    fetch: typeof fetch;
    budget: { cap: number; used: number };
    timeoutMs?: number;
    sleep?: (ms: number) => Promise<void>;
  },
): Promise<string[]> {
  const out: string[] = [];
  const { budget } = opts;
  const sleep = opts.sleep ?? wait;
  for (let i = 0; i < texts.length; i += BATCH_SIZE) {
    const batch = texts.slice(i, i + BATCH_SIZE);
    const n = countChars(batch);
    if (budget.used + n > budget.cap) {
      throw new Error(`Character cap of ${budget.cap} reached after ${budget.used} characters; the rest was not sent.`);
    }
    for (let attempt = 0; ; attempt++) {
      const ctl = new AbortController();
      const timer = setTimeout(() => ctl.abort(), opts.timeoutMs ?? TIMEOUT_MS);
      let res: Response;
      try {
        res = await opts.fetch(endpointFor(opts.key), {
          method: 'POST',
          headers: { 'content-type': 'application/json', authorization: `DeepL-Auth-Key ${opts.key}` },
          body: JSON.stringify({ text: batch, source_lang: 'NL', target_lang: TARGETS[target] }),
          signal: ctl.signal,
        });
      } catch {
        throw new Error('DeepL API request failed or timed out; no report was written.');
      } finally {
        clearTimeout(timer);
      }
      if (res.status === 456) {
        throw new Error(
          'DeepL quota exceeded (456): the monthly character limit is used up; nothing more was sent.',
        );
      }
      const body = (await res.json().catch(() => ({}))) as {
        message?: string;
        translations?: { text: string }[];
      };
      if (!res.ok) {
        if ((res.status === 429 || res.status >= 500) && attempt < RETRY_WAITS_MS.length) {
          await sleep(RETRY_WAITS_MS[attempt]);
          continue;
        }
        throw new Error(`DeepL API error ${res.status}: ${body.message ?? res.statusText}`);
      }
      const got = body.translations ?? [];
      if (got.length !== batch.length) {
        throw new Error(`DeepL API returned ${got.length} translations for ${batch.length} texts`);
      }
      budget.used += n;
      out.push(...got.map((t) => t.text));
      break;
    }
  }
  return out;
}

export async function runCheck(
  rows: Partial<Record<MtLang, MtRow[]>>,
  opts: { key: string; fetch: typeof fetch; cap: number; sleep?: (ms: number) => Promise<void> },
): Promise<{ results: MtResult[]; chars: number }> {
  const budget = { cap: opts.cap, used: 0 };
  const results: MtResult[] = [];
  for (const lang of MT_LANGS) {
    const r = rows[lang];
    if (!r) continue;
    const mts = await translateAll(
      r.map((x) => x.dutch),
      lang,
      { key: opts.key, fetch: opts.fetch, budget, sleep: opts.sleep },
    );
    r.forEach((row, i) => results.push({ ...row, lang, mt: mts[i] }));
  }
  return { results, chars: budget.used };
}

export function reportPath(date: string, rowsOnly: boolean, label?: string): string {
  return `review/mt-check/${date}${label ? `-${label}` : ''}${rowsOnly ? '-rows' : ''}.md`;
}

export function csvPath(date: string, label?: string): string {
  return `review/mt-check/${date}${label ? `-${label}` : ''}-rows.csv`;
}

const csvCell = (s: string) => (/[",\r\n]/.test(s) ? `"${s.replaceAll('"', '""')}"` : s);

/** The readings as CSV for `three-readers` (T-194): header `id,lang,dutch,mt`. */
export function renderCsv(results: MtResult[]): string {
  const lines = results.map((r) => [r.id, r.lang, r.dutch, r.mt].map(csvCell).join(','));
  return ['id,lang,dutch,mt', ...lines].join('\n') + '\n';
}

const cell = (s: string) => s.replace(/\r?\n/g, ' ').replace(/\|/g, '\\|');

export function renderReport(
  meta: { date: string; version: number; chars: number; ids?: string[]; label?: string },
  results: MtResult[],
): string {
  const ids = [...new Set(results.map((r) => r.id))];
  // tr and en always get columns (as before); another language only when it has results.
  const langs = MT_LANGS.filter((l) => l === 'tr' || l === 'en' || results.some((r) => r.lang === l));
  const find = (id: string, lang: MtLang) => results.find((r) => r.id === id && r.lang === lang);
  const lines = [
    `# DeepL second opinion ${meta.date}`,
    '',
    'Machine translated by DeepL: every "DeepL" text below is an automatic translation (DeepL API, source NL). It is advisory context for a question to the owner, never a verdict and never content (ADR-015).',
    '',
    `${meta.label ?? `Release ${meta.version}`} · ${meta.chars} characters sent${meta.ids ? ` · rows: ${meta.ids.join(', ')}` : ''}`,
    '',
    `| id | Dutch sent | ${langs.flatMap((l) => [`our ${l.toUpperCase()}`, `DeepL ${l.toUpperCase()}`]).join(' | ')} |`,
    `|---|---|${langs.map(() => '---|---|').join('')}`,
  ];
  for (const id of ids) {
    const found = langs.map((l) => find(id, l));
    const dutch = found.find((r) => r)?.dutch ?? '';
    lines.push(`| ${[id, dutch, ...found.flatMap((r) => [r?.ours ?? '-', r?.mt ?? '-'])].map(cell).join(' | ')} |`);
  }
  return lines.join('\n') + '\n';
}

export interface MtArgs {
  dryRun: boolean;
  lang?: MtLang;
  release?: number;
  stage?: string;
  live?: boolean;
  ids: string[];
  cap: number;
}

export function parseArgs(argv: string[]): MtArgs {
  const args = [...argv];
  const dryAt = args.indexOf('--dry-run');
  if (dryAt >= 0) args.splice(dryAt, 1);
  const liveAt = args.indexOf('--live');
  if (liveAt >= 0) args.splice(liveAt, 1);
  const flag = (name: string): string | undefined => {
    const at = args.indexOf(name);
    if (at < 0) return undefined;
    const value = args[at + 1];
    if (value === undefined || value.trim() === '' || value.startsWith('--')) throw new Error(`${name} needs a value`);
    args.splice(at, 2);
    return value;
  };
  const lang = flag('--lang');
  const release = flag('--release');
  const stage = flag('--stage');
  const ids = flag('--ids');
  const max = flag('--max-chars');
  if (args.length > 0) throw new Error(USAGE);
  if (liveAt >= 0 && (stage !== undefined || release !== undefined)) throw new Error('use either --live, --stage or --release');
  if (stage !== undefined && release !== undefined) throw new Error('use either --stage or --release');
  const sentences = stage === 'sentences';
  if (stage !== undefined && !sentences && !Object.hasOwn(STAGES, stage)) throw new Error('--stage must be b1, a1a2 or b2');
  if (ids === undefined && !sentences) {
    throw new Error('--ids is required: mt-check reads only the rows the content editor marks for the owner');
  }
  if (lang !== undefined && !isReviewLanguage(lang)) throw new Error(`--lang must be ${REVIEW_LANGUAGES.join(' or ')}`);
  if (release !== undefined && !/^[1-9]\d*$/.test(release)) throw new Error('--release must be a positive integer');
  if (max !== undefined && !/^[1-9]\d*$/.test(max)) throw new Error('--max-chars must be a positive integer');
  return {
    dryRun: dryAt >= 0,
    lang: lang as MtLang | undefined,
    release: release ? Number(release) : undefined,
    ...(stage === undefined ? {} : { stage }),
    ...(liveAt >= 0 ? { live: true } : {}),
    ids: ids === undefined ? [] : ids.split(',').map((i) => i.trim()),
    cap: max ? Number(max) : DEFAULT_MAX_CHARS,
  };
}

/** Returns the key for a live run, or throws; never reads anything but the two variables. */
export function liveKey(env: Record<string, string | undefined>): string {
  if (env.CI) throw new Error('mt-check sends text to DeepL and does not run in CI; use --dry-run');
  const key = env.DEEPL_API_KEY;
  if (!key) throw new Error('DEEPL_API_KEY is not set (README, "Machine-translation check")');
  return key;
}
