import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readExample, parseBlocks } from '../../parser.ts';
import { part1, part2 } from './day03.ts';

describe('Day 03', () => {
  it('solves Part 1 examples', () => {
    const maps = parseBlocks(readExample(3, 1));
    const expectedSquares = [1, 1, 1, 1, 2, 2, 2, 2, 5, 30];
    for (let i = 0; i < maps.length; i++) {
      assert.equal(part1(maps[i]), expectedSquares[i], `map ${i + 1}`);
    }
  });

  // rotated squares (all 4 corners have a tree when viewed from any direction)
  it('solves Part 2 examples', () => {
    const maps = parseBlocks(readExample(3, 2));
    const expectedRotatedSquares = [1, 1, 1, 1, 6, 6, 5, 196];
    for (let i = 0; i < maps.length; i++) {
      assert.equal(part2(maps[i]), expectedRotatedSquares[i], `map ${i + 1}`);
    }
  });
});
