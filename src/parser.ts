import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

export type Part = 1 | 2;

/** Folder holding everything for one day, e.g. src/days/day01/ */
export function dayDir(day: number): string {
  return join(import.meta.dirname, 'days', `day${String(day).padStart(2, '0')}`);
}

/** Path to a day's real puzzle input (input.txt). */
export function inputPath(day: number): string {
  return join(dayDir(day), 'input.txt');
}

/**
 * Path to the example for a part. Part 2 uses example2.txt when the puzzle
 * gives it a different example, and otherwise falls back to example1.txt.
 */
export function examplePath(day: number, part: Part = 1): string {
  const dir = dayDir(day);
  const own = join(dir, `example${part}.txt`);
  return part === 2 && !existsSync(own) ? join(dir, 'example1.txt') : own;
}

/** Reads the real puzzle input for a day. */
export function readInput(day: number): string {
  return readFileSync(inputPath(day), 'utf-8').trimEnd();
}

/** Reads the example input for a day's part (see examplePath for the fallback). */
export function readExample(day: number, part: Part = 1): string {
  return readFileSync(examplePath(day, part), 'utf-8').trimEnd();
}

/**
 * Splits raw text by any delimiter (string or RegExp) and maps each chunk to type T.
 * Defaults to identity (string) if no mapper is provided.
 */
export function parseDelimited<T = string>(
  raw: string,
  delimiter: string | RegExp,
  mapper: (item: string) => T = (item) => item as unknown as T,
): T[] {
  return raw
    .trim()
    .split(delimiter)
    .filter((chunk) => chunk.length > 0)
    .map((chunk) => mapper(chunk.trim()));
}

/**
 * Convenience helper for line-by-line inputs (e.g., parseLines(raw, Number))
 */
export function parseLines<T = string>(
  raw: string,
  mapper?: (line: string) => T,
): T[] {
  return parseDelimited(raw, /\r?\n/, mapper);
}

/**
 * Splits blank-line-separated blocks (common in AoC puzzles)
 */
export function parseBlocks(raw: string): string[] {
  return raw.trim().split(/\r?\n\r?\n/);
}
