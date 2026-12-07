import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readExample, parseLines } from '../../parser.ts';
import { part1_replaySequences, part1, part2 } from './day05.ts';
import { Clock } from './day05.ts';

/**
 * Day 05 - Fancy Microwave clock screen
 * 
 * clock = 0 (initial value)
 * Button legend below. A/B buttons are placeholders for numbers:
 * [A] = Appends A to the clock. Replaces initial value of 0. Test: if 0, pressing 3, clock=3. Press 3 again, clock=33.
 * [*A] = Multiplies clock by A. 0 stays 0. Test: if 0, pressing [*11] leaves it 0. If 123, pressing [*11], clock=1353.
 * [/A] = Divides clock by A, rounded down. Test: if 118, pressing [/7], clock=16; pressing [/7] again, clock=2.
 * [A->B] = Substitution. Replaces all instances of A in the clock with B. Test: if 101, pressing [1->8], clock=808. If 0, pressing [0->8], clock=8.
 * [oct] = Converts clock to octal. Test: if 123, pressing [oct], clock=173; pressing [oct] again, clock=255.
 * [bksp] = Backspace. Removes rightmost digit of the clock. Test: if 26, pressing [bksp], clock=2; pressing [bksp] again, clock=0; pressing [bksp] again leaves it at 0.
 * 
 */

describe('Day 05', () => {
  // Test the Clock handling with example input to ensure button presses are handled correctly.
  // This is unrelated to the solution, but tests that it is behaving as expected.
  it('solves Part 1 example: test handling button pressing correctly first', () => {
    // NOTE: The example input differs from the actual input format!
    // Example input: multiple lines of button presses, and separated into two columns by a colon and a space.
    // Example first column contains the answer which is the value of the clock, with second column consisting of the button press combinations to derive that value.

    // Each line represents the button presses;
    // split by spaces to get the sequence;
    // split by square brackets [] to get individual button presses
    const example: string[] = parseLines(readExample(5, 1));
    const clock: Clock = new Clock(); // we will reuse a clock object for tests

    let sum: number = 0; // holds sum of all clock values

    for (const line of example) {
      clock.reset(); // reset the clock for each new line of the example
      const row = line.split(': ');
      const expected = parseInt(row[0]);

      if (row[1] == "(no buttons pushed)" || row[1] == "(no puttons pressed)") {
        row[1] = "";
      }
      const buttonsPushed = row[1].match(/\[.*?\]|[^\s]+/g)?.map(s => s.replace(/^\[|\]$/g, '')) || [];  // split on square brackets and remove surrounding brackets
      for (const button of buttonsPushed) {
        clock.press(button);
      }
      assert.equal(clock.getValue(), expected);
      sum += clock.getValue(); // accumulate the sum of clock values
    }
    assert.equal(sum, example.reduce((acc, line) => acc + parseInt(line.split(': ')[0]), 0)); // 4268

    // now test the same using the part1_replaySequences function
    // be sure to not send the expected values column to part1, only the button sequences
    // do not split up the "(no buttons pushed)" presses
    // separate each button press by a space
    const buttonSequences = example.map(line => {
      const row = line.split(': ')[1];
      return row == "(no buttons pushed)" || row == "(no puttons pressed)" ? "" : row;
    }).join('\n');
    assert.equal(part1_replaySequences(buttonSequences), sum);
  });

  // Part 1 solve testing. In our example, we will check that the part1 function correctly sums all unique clock values reached by pressing any three buttons in sequence.
  it('solves Part 1 example: validate the part1 solution against the example buttons', () => {
    const example: string[] = parseLines(readExample(5, 1));
    const buttonSequences = example.map(line => {
      const row = line.split(': ')[1];
      return row == "(no buttons pushed)" || row == "(no puttons pressed)" ? "" : row;
    }).join('\n');
    assert.equal(part1(buttonSequences), example.reduce((acc, line) => acc + parseInt(line.split(': ')[0]), 0)); // 4268
  });

  it('solves Part 2 screen cap: a press that overflows does not count', () => {
    const clock = new Clock(9999);
    clock.reset(9999);
    assert.equal(clock.press('*9'), 9999);
  });

  // Part 2 unlocks after Part 1. Reads example2.txt if present, otherwise example1.txt.
  // Change it.todo to it once it's unlocked.
  it.todo('solves Part 2 example', () => {
    assert.equal(part2(readExample(5, 2)), 0); // TODO: puzzle example answer
  });
});
