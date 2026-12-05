import { spawnSync } from 'node:child_process';
import { parseArgs } from 'node:util';

const { values } = parseArgs({
  options: {
    day: { type: 'string', short: 'd' },
    part: { type: 'string', short: 'p' },
  },
});

const args = ['--test', '--test-reporter=spec'];

if (values.part) {
  args.push(`--test-name-pattern=Part ${values.part}`);
}

if (values.day) {
  const paddedDay = values.day.padStart(2, '0');
  args.push(`src/days/day${paddedDay}/day${paddedDay}.test.ts`);
} else {
  args.push('src/**/*.test.ts');
}

const result = spawnSync(process.execPath, args, { stdio: 'inherit' });
process.exit(result.status ?? 1);
