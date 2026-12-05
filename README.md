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
scripts/test.ts       test runner behind `npm test` (-d/-p filters)
```

Part 2 reads `example2.txt` when it exists and falls back to `example1.txt` otherwise.

## Daily workflow

```bash
npm run new -- 2              # create src/days/day02/
npm test                      # run all example tests
#### Drop-in input and example files
#### Write code: day02.ts for part1 and part2 solvers
#### Write code: day02.test.ts for example assertions

# Run tests (same -d/-p flags as solve)
npm test -- -d 2              # only Day 2's tests
npm test -- -d 2 -p 1         # only Day 2 tests with "Part 1" in their title

# Run tests live
node --test --watch src/days/day02/day02.test.ts   # re-run one day on save

# Manually run solvers
npm run solve -- -d 2 -e      # run on the examples
npm run solve -- -d 2         # run on input.txt
npm run solve -- -d 2 -p 2    # only Part 2
npm run solve -- -d 2 -p 1 --test   # same command, but runs the Part 1 tests instead (-t works too)

# (optional)
npm run typecheck             # strict type check
```

## Tests

`npm test` lists every test by name (spec reporter). `-p N` filters on the test title, so keep "Part 1" / "Part 2" in each `it(...)` name. Passing tests only show their name; to print a value too, use `t.diagnostic(...)` inside the test:

```ts
it('Part 1 example: obbvb = 16', (t) => {
  const result = part1('obbvb', 'r', field);
  t.diagnostic(`part1('obbvb') = ${result}`);
  assert.equal(result, 16);
});
```

## Puzzle inputs

`input.txt` and `puzzle.txt` are never pushed to GitHub. A pre-push hook in `.githooks/` refuses any push to GitHub that contains them. `npm install` turns it on (the `prepare` script runs `git config core.hooksPath .githooks`).
