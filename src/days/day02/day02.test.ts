import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readExample } from '../../parser.ts';
import { part1, rearrangeProgram,part2 } from './day02.ts';

// Colour waypoint definitions:
/*
  red = r
  orange = o
  yellow = y
  green = g
  blue = b
  violet = v
*/

describe('Day 02', () => {
  it('solves Part 1 examples:', () => {
    const field = readExample(2, 1);

    assert.equal(part1('obbvb', '', field), 16);
    assert.equal(part1('roygbv', '', field), 11);
    assert.equal(part1('vbgyor', '', field), 30);
    assert.equal(part1('vvvvvv', '', field), 35);
    // Start at red; pad the field with extra waypoints to start at an offset position
    assert.equal(part1('obbvb', 'r', 'ggyog' + field), 16); // red isn't first
  });

  // part 2 initial program: rybryb
  // rearrange colours so that each color causes the robot to move as far as possible
  // For tests:
  // if first instruction = red: then rearranged program = ryb (r = 6, y = 2, b = 4)
  // if next = red: rearranged = ryb (r = 6, y = 2, b = 4)
  // no more r left; options are y (2) or b (4). Next instruction should be to use b.
  // now options are b (6) or y (4), so next instruction should be b.
  // finally only instructions left are y, so last two will both be y (4, 6).
  // Therefore program rybryb could be rearranged into rrbbyy giving a total distance of 32.

  // More examples:
  // program = vrvbvg -- could be rearranged to: rvvvbg -- total distance = 33
  // program = groovyyoyo -- could be rearranged for a total distance = 55
  // program = roygbvroygbvroygbv -- could be rearranged for a total distance = 103

  // GOAL: Use the Elves' trick to rearrange the instructions in the program.
  // Starting at red waypoint, what distance would the rearranged program cause the robot to travel?
  it('solves Part 2 example', () => {
    const field = readExample(2, 2);

    // Initial tests
    assert.equal(part2('rybryb', 'r'), 32);
    assert.equal(rearrangeProgram('rybryb', 'r', field), 'rrbbyy');
    assert.equal(part2('rrbbyy', 'r'), 32);

    // Test more examples using fully assembled func
    assert.equal(part2('vrvbvg', 'r'), 33);
    assert.equal(rearrangeProgram('vrvbvg', 'r', field), 'rvvvbg');
    assert.equal(part2('groovyyoyo', 'r'), 55);
    assert.equal(part2('roygbvroygbvroygbv', 'r'), 103);
  });
});
