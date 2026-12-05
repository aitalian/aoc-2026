import { parseLines } from '../../parser.ts';

// Create an object to hold the analysis of container IDs, including counts, most and least common IDs, and their products.
interface ContainerListAnalysis {
  counts: Map<number, number>;
  mostCommonIDs: number[];
  leastCommonIDs: number[];
  mostCommonIDsProduct: number;
  leastCommonIDsProduct: number;
}

export function analyzeContainerIDs(input: string): ContainerListAnalysis {
  const containerIDs = parseContainerIDs(parseLines(input));
  const counts = new Map<number, number>();
  for (const id of containerIDs) {
    counts.set(id, (counts.get(id) || 0) + 1);
  }
  const sortedIDs = Array.from(counts.entries()).sort((a, b) => b[1] - a[1]);
  const mostCommonIDs = sortedIDs.slice(0, 3).map(([id]) => id);
  const mostCommonIDsProduct = mostCommonIDs.reduce((a, b) => a * b, 1);
  const leastCommonIDs = sortedIDs.toReversed().slice(0, 3).map(([id]) => id);
  const leastCommonIDsProduct = leastCommonIDs.reduce((a, b) => a * b, 1);
  return { counts, mostCommonIDs, leastCommonIDs, mostCommonIDsProduct, leastCommonIDsProduct };
}

function parseContainerIDs(lines: string[]): number[] {
  return lines.map(line => parseInt(line, 10));
}

export function part1(input: string): number {
  return analyzeContainerIDs(input).mostCommonIDsProduct;
}

export function part2(input: string): number {
  return analyzeContainerIDs(input).leastCommonIDsProduct;
}
