import { runStorySheet } from '../story-sheet.ts';

const { code, lines } = runStorySheet(process.argv.slice(2), process.cwd());
for (const line of lines) (code === 2 ? console.error : console.log)(line);
process.exit(code);
