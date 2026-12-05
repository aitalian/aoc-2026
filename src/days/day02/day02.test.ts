import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readExample } from '../../parser.ts';
import { part1, part2 } from './day02.ts';

// Colour waypoint definitions:
/*
  red = r
  orange = o
  yellow = y
  green = g
  blue = b
  violet = v
*/

// Example travel distances:
/*
  obbvb = 16
  roygbv = 11
  vbgyor = 30
  vvvvvv = 35
*/

describe('Day 02', () => {
  const field = readExample(2, 1);

  it('solves Part 1 examples:', () => {
    assert.equal(part1('obbvb', '', field), 16);
    assert.equal(part1('roygbv', '', field), 11);
    assert.equal(part1('vbgyor', '', field), 30);
    assert.equal(part1('vvvvvv', '', field), 35);
    // Start at red; pad the field with extra waypoints to start at an offset position
    assert.equal(part1('obbvb', 'r', 'ggyog' + field), 16); // red isn't first
  });

  // Part 2 unlocks after Part 1. Reads example2.txt if present, otherwise example1.txt.
  // Change it.todo to it once it's unlocked.
  //it.todo('solves Part 2 example', () => {
  //  assert.equal(part2(readExample(2, 2)), 0); // TODO: puzzle example answer
  //});
});
