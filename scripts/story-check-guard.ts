/** What the story-check CLI does before it reads anything: run, skip (no stories file yet) or fail on a bad --file. */
export type StoryGuard = 'run' | 'skip' | 'missing-file';

export const SKIP_LINE = 'story-check: no stories file, skipped';

/** `explicit` is true when --file was passed; only the default path may be absent without failing (CI on a branch with no stories). */
export function storyGuard(explicit: boolean, fileExists: boolean): StoryGuard {
  if (fileExists) return 'run';
  return explicit ? 'missing-file' : 'skip';
}
