import { parseLines } from '../../parser.ts';

export const TREE = '#';
export const GROUND = '.';

export class ForestMap {
  rows: string[] = [];
  height: number = 0;
  width: number = 0;

  constructor(rows: string[]) {
    this.rows = rows;
    this.height = rows.length;
    this.width = rows[0]?.length ?? 0;
  }

  // check if the given position contains a tree
  hasTree(row: number, col: number): boolean {
    // Return false when position falls outside of the edge of the map or contains ground
    if (row < 0 || row >= this.height || col < 0 || col >= this.width || this.rows[row][col] === GROUND) return false;
    return this.rows[row][col] === TREE;
  }

  // Assume each tree is a possible top-left corner to create a square
  // A square exists only when a tree is found at the following positions:
  // (row, col + s), (row + s, col) and (row + s, col + s)
  countSquares(): number {
    let count = 0;
    for (let row = 0; row < this.height; row++) {
      for (let col = 0; col < this.width; col++) {
        if (this.hasTree(row, col)) {
          for (let size = 1; row + size < this.height && col + size < this.width; size++) {
            if (this.hasTree(row, col + size) && this.hasTree(row + size, col) && this.hasTree(row + size, col + size)) {
              count++;
            }
          }
        }
      }
    }
    return count;
  }

  // The entire grid can rotate so each tree is now a possible starting corner.
  // Go `down` rows and `right` columns to reach the next corner.
  // Turning each side by 90° gives the other side: (right, -down)
  countRotatedSquares(): number {
    let count = 0;
    for (let row = 0; row < this.height; row++) {
      for (let col = 0; col < this.width; col++) {
        const cornerA = this.hasTree(row, col);
        if (cornerA) {
          for (let down = 0; down < this.height; down++) {
            for (let right = 1; right < this.width; right++) {
              const cornerB = this.hasTree(row + down, col + right);
              const cornerC = this.hasTree(row + down + right, col + right - down);
              const cornerD = this.hasTree(row + right, col - down);
              // if we find a tree in all four corners, we have a rotated square!
              if (cornerB && cornerC && cornerD) {
                count++;
              }
            }
          }
        }
      }
    }
    return count;
  }

}

// Part 1: How many squares does the forest map contain?
export function part1(input: string): number {
  return new ForestMap(parseLines(input)).countSquares();
}

// Part 2: How many squares does the forest map contain when rotated?
export function part2(input: string): number {
  return new ForestMap(parseLines(input)).countRotatedSquares();
}
