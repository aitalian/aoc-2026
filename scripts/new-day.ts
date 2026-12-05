// Scaffolds a new day folder: npm run new -- 2
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const day = Number(process.argv[2]);
if (!Number.isInteger(day) || day < 1 || day > 25) {
  console.error('Usage: npm run new -- <1-25>');
  process.exit(1);
}
const dd = String(day).padStart(2, '0');
const dir = join('src', 'days', `day${dd}`);
mkdirSync(dir, { recursive: true });

const files: Record<string, string> = {
  [`day${dd}.ts`]: `import { parseLines } from '../../parser.ts';

export function part1(input: string): number {
  const lines = parseLines(input);
  return lines.length;
}

export function part2(input: string): number {
  const lines = parseLines(input);
  return lines.length; // TODO once Part 2 unlocks
}
`,
  [`day${dd}.test.ts`]: `import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readExample } from '../../parser.ts';
import { part1, part2 } from './day${dd}.ts';

describe('Day ${dd}', () => {
  it('solves Part 1 example', () => {
    assert.equal(part1(readExample(${day}, 1)), 0); // TODO: puzzle example answer
  });

  // Part 2 unlocks after Part 1. Reads example2.txt if present, otherwise example1.txt.
  // Change it.todo to it once it's unlocked.
  it.todo('solves Part 2 example', () => {
    assert.equal(part2(readExample(${day}, 2)), 0); // TODO: puzzle example answer
  });
});
`,
  'example1.txt': '',
  'input.txt': '',
  'puzzle.txt': '',
};

for (const [name, content] of Object.entries(files)) {
  const path = join(dir, name);
  if (existsSync(path)) {
    console.log(`skip    ${path} (already exists)`);
  } else {
    writeFileSync(path, content);
    console.log(`created ${path}`);
  }
}
