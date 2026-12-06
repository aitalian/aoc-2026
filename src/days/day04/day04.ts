import { parseLines, readInput } from '../../parser.ts';

const ALLOWED_COLOURS = ['r', 'o', 'y', 'g', 'b', 'v'];

export class Barcode {
  readonly barcode: string;
  readonly missing: number;
  readonly pattern: string; // holds a known minimal repeating pattern once found, that can repeat to barcode.length at minCost

  constructor(barcode: string) {
    this.barcode = barcode;
    this.missing = (barcode.match(/\?/g) || []).length;
    this.pattern = this.findPattern();
  }

  get minCost(): number {
    return this.pattern.length; // length of the calculated minimal repeating pattern is the cost
  }

  // full printable version of the barcode using the minimal repeating pattern to the same length as barcode.length
  get printable(): string {
    return this.pattern.repeat(Math.ceil(this.barcode.length / this.pattern.length)).slice(0, this.barcode.length);
  }

  validBarcode(barcode: string = this.barcode): boolean {
    for (const char of barcode) {
      if (char !== '?' && !ALLOWED_COLOURS.includes(char)) {
        return false;
      }
    }
    return true;
  }

  findPattern(): string {
    // At its core: we need to find a pattern, repeating N times, to cover the entire barcode with fewest instructions.
    if (this.missing === this.barcode.length) {
      return '?'; // any colour works if all characters are missing
    }

    for (let length = 1; length <= this.barcode.length; length++) {
      // Try all possible pattern lengths by looking ahead
      let fits = true;
      const pattern = new Array(length).fill('?'); // start with a blank pattern of same length
      for (let i = 0; i < this.barcode.length; i++) {
        const colour = this.barcode[i];
        if (colour === '?') continue;
        const spot = i % length; // track the position in the pattern
        if (pattern[spot] === '?') {
          pattern[spot] = colour; // track possible colour for this position
        } else if (pattern[spot] !== colour) {
          fits = false; // different colour, doesn't fit
          break;
        }
      }
      if (!fits) continue;

      const shortPattern = pattern.join('');

      if (this.validBarcode(shortPattern)) {
        return shortPattern;
      }
    }

    return this.barcode; // fallback to full barcode
  }
}

export function part1(input: string): number {
  const lines = parseLines(input);
  let total = 0;
  for (const line of lines) {
    const barcode = new Barcode(line);
    total += barcode.minCost;
  }
  return total;
}

export function part2(input: string): number {
  const lines = parseLines(input);
  const barcode = lines.join('');
  return part1(barcode);
}
