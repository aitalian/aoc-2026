import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readExample, parseLines } from '../../parser.ts';
import { Barcode, part1, part2 } from './day04.ts';

// Looking for shipment of parabolas
// repair shipping container barcodes that are damaged
// puzzle input is a list of barcodes - each line is a single barcode
// Barcodes consist of an ordered list of any of six colors:
// red (r), orange (o), yellow (y), green (g), blue (b), and violet (v).
// whenever a color can't be determined, a question mark (?) is given instead.

// barcode printer costs money, but seems to charge per instruction (batch) vs. barcode length printed.
// Each instruction consists of a single color
// A "print" will repeat that list of instructions until it has produced a barcode of the desired length.

// Goal: determine the minimum number of instructions needed to produce a given barcode.

describe('Day 04', () => {
  it('solves Part 1 example', () => {
    // Examples to test for:
    // barcode = minimum cost (#) of instructions
    // rgbrgbrgbr = 3
    // ?rv = 2
    // o??v???y = 5
    // ??bg?v?? = 4
    // ??b????? = 1
    // ??? = 1
    // Total of minimum instructions: 3 + 2 + 5 + 4 + 1 + 1 = 16

    // Part 1 prerequisite: Find minimum (fewest) number of instructions required to print every barcode.
    // Part 1 goal (answer to find): What is the total number of required instructions?
    const example = readExample(4, 1);
    const barcodes: string[] = parseLines(example);

    const expectedBarcodesCost = [3, 2, 5, 4, 1, 1];

    for (let i = 0; i < barcodes.length; i++) {
      assert.equal(new Barcode(barcodes[i]).minCost, expectedBarcodesCost[i]);
    }

    assert.equal(part1(example), 16);
  });

  it('solves Part 2 example', () => {
    const example = readExample(4,2);
    const exampleOneLine = parseLines(example).join('');
    const expectedLongBarcode = "rro???g?g?????r???????g???yy?v?o???vb?g???y??v?or????r?o????????r??v?r";
    // Expected to be a minimum cost of 16 instructions. e.g. 'rrovbrgogryybvro'
    assert.equal(exampleOneLine, expectedLongBarcode);
    assert.equal(part2(example), 16);
  });
});
