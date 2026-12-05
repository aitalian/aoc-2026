# aoc-2026

[Advent of Code 2026](https://adventofcode.com/2026) in TypeScript this time.

## Layout

Everything for a day lives in its own folder:

```
src/
├── index.ts          CLI runner
├── parser.ts         input reading & parsing helpers
└── days/
    └── day01/
        ├── day01.ts        part1() and part2() solvers
        ├── day01.test.ts   example assertions (answers live here)
        ├── example1.txt    example from the puzzle text
        ├── example2.txt    optional: Part 2's example, if it differs
        ├── input.txt       your real input
        └── puzzle.txt      puzzle text for reference
scripts/new-day.ts    scaffolds a new day folder
```

Part 2 reads `example2.txt` when it exists and falls back to `example1.txt` otherwise.

## Daily workflow

```bash
npm run new -- 2              # create src/days/day02/
npm test                      # run all example tests
#### Drop-in input and example files
#### Write code: day02.ts for part1 and part2 solvers
#### Write code: day02.test.ts for example assertions

# Run tests live
node --test --watch src/days/day02/day02.test.ts   # re-run one day on save

# Manually run solvers
npm run solve -- -d 2 -e      # run on the examples
npm run solve -- -d 2         # run on input.txt
npm run solve -- -d 2 -p 2    # only Part 2

# (optional)
npm run typecheck             # strict type check
```
