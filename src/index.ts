import { readFileSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';
import { spawnSync } from 'node:child_process';
import { parseArgs } from 'node:util';
import { examplePath, inputPath, type Part } from './parser.ts';

interface DayModule {
  part1: (input: string) => number | string;
  part2: (input: string) => number | string;
}

const { values } = parseArgs({
  options: {
    day: { type: 'string', short: 'd' },
    part: { type: 'string', short: 'p' },
    example: { type: 'boolean', short: 'e', default: false },
    test: { type: 'boolean', short: 't', default: false },
  },
});

// --test: run the example tests for this day/part instead of solving
if (values.test) {
  const testArgs = [join(import.meta.dirname, '..', 'scripts', 'test.ts')];
  if (values.day) testArgs.push('-d', values.day);
  if (values.part) testArgs.push('-p', values.part);
  const result = spawnSync(process.execPath, testArgs, { stdio: 'inherit' });
  process.exit(result.status ?? 1);
}

const usage = 'Usage: npm run solve -- --day <1-25> [--part <1|2>] [--example] [--test]';
const dayNum = Number(values.day);
const partOk = values.part === undefined || values.part === '1' || values.part === '2';
if (!values.day || !Number.isInteger(dayNum) || dayNum < 1 || dayNum > 25 || !partOk) {
  console.error(usage);
  process.exit(1);
}

const paddedDay = String(dayNum).padStart(2, '0');
const parts: Part[] = values.part ? [Number(values.part) as Part] : [1, 2];

// Dynamically load the day's module
const solver = (await import(`./days/day${paddedDay}/day${paddedDay}.ts`)) as DayModule;

for (const part of parts) {
  const path = values.example ? examplePath(dayNum, part) : inputPath(dayNum);
  const input = existsSync(path) ? readFileSync(path, 'utf-8').trimEnd() : '';
  if (input === '') {
    console.error(`${relative(process.cwd(), path)} is missing or empty. Paste the puzzle ${values.example ? 'example' : 'input'} there first.`);
    process.exit(1);
  }
  const solve = part === 1 ? solver.part1 : solver.part2;

  console.time(`Part ${part}`);
  console.log(`Day ${paddedDay} - Part ${part}:`, solve(input));
  console.timeEnd(`Part ${part}`);
}
