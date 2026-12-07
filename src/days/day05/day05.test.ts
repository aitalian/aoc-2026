import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readExample } from '../../parser.ts';
import { part1, part2 } from './day05.ts';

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
  it('solves Part 1 example', () => {
    assert.equal(part1(readExample(5, 1)), 0); // TODO: puzzle example answer
  });

  // Part 2 unlocks after Part 1. Reads example2.txt if present, otherwise example1.txt.
  // Change it.todo to it once it's unlocked.
  it.todo('solves Part 2 example', () => {
    assert.equal(part2(readExample(5, 2)), 0); // TODO: puzzle example answer
  });
});
