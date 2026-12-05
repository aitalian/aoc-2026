import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readExample } from '../../parser.ts';
import { analyzeContainerIDs, part1, part2 } from './day01.ts';

const commonContainerIDs = [57, 43, 76];
const commonContainerIDsProduct = 186276;

const leastCommonContainerIDs = [55, 45, 78];
const leastCommonContainerIDsProduct = 193050;

describe('Day 01', () => {
  it('solves Part 1 example: most common container IDs found (IDs for the gizmos, contraptions, and apparatuses)', () => {
    assert.deepEqual(analyzeContainerIDs(readExample(1, 1)).mostCommonIDs, commonContainerIDs);
  });

  it('solves Part 1 example: product of the most common container IDs', () => {
    assert.equal(part1(readExample(1, 1)), commonContainerIDsProduct);
  });

  it('solves Part 2 example: least common container IDs found (IDs for the thingamabobs, thingamajigs, and screws)', () => {
    assert.deepEqual(analyzeContainerIDs(readExample(1, 2)).leastCommonIDs, leastCommonContainerIDs);
  });

  it('solves Part 2 example: product of the least common container IDs', () => {
    assert.equal(part2(readExample(1, 2)), leastCommonContainerIDsProduct);
  });
});
