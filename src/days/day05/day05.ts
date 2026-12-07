import { parseLines } from '../../parser.ts';

// Possibly over-engineering the Clock to handle various button presses and sequences
export class Clock {
  private value: number = 0;
  readonly maxValue: number = Infinity; // make the clock size (microwave screen) configurable

  // Resets the clock to 0
  reset(value: number = 0) {
    if (value <= this.maxValue) {
      return this.value = value;
    }
    throw new Error(`Value exceeds maximum allowed: ${value}`);
  }

  constructor(maxValue: number = Infinity) {
    this.maxValue = maxValue;
    this.reset();
  }

  // At some point I was using push and press interchangeably
  // push is now just an alias for press
  push(button: string, ...args: Array<number>) {
    return this.press(button, ...args);
  }

  // Translate button presses
  press(button: string, ...args: Array<number | string>) {
    // Keep track of the previous value before pressing the button
    const beforeValue = this.value;

    // Use tests here since we are pattern matching vs. exact strings
    switch (true) {
      // A is not actually a button, A represents a number input from 0-9.
      case /^[0-9]$/.test(button): this.pressA(parseInt(button)); break; // single digit number
      case /^\*[0-9]*$/.test(button): this.pressMul(parseInt(button.slice(1))); break; // literal asterisk for multiplication
      case /^\/[0-9]*$/.test(button): this.pressDiv(parseInt(button.slice(1))); break; // literal slash for division
      case /^([0-9].*)\-\>([0-9].*)$/.test(button): this.pressSub(...button.split('->').map(Number)); break; // literal arrow for substitution (->); takes two args for left and right
      case /^oct$/.test(button): this.pressOct(); break;
      case /^bksp$/.test(button): this.pressBksp(); break;
      default: throw new Error(`Unknown button: ${button}`);
    }

    if (this.value > this.maxValue) {
      this.value = beforeValue; // revert to previous value if maxValue exceeded
    }

    return this.value; // return the current value after pressing the button
  }

  // Press a number button (A)
  private pressA(a: number) {
    if (this.value === 0) {
      return this.value = a;
    } else {
      return this.value = parseInt(`${this.value}${a}`);
    }
  }

  // Press the multiply button (*A)
  private pressMul(a: number) {
    return this.value *= a;
  }

  // Press the divide button (/A)
  private pressDiv(a: number) {
    return this.value = Math.floor(this.value / a);
  }

  // Press the substitution button (A->B)
  private pressSub(a: number, b: number) {
    return this.value = parseInt(`${this.value}`.replaceAll(`${a}`, `${b}`));
  }

  // Press the octal conversion button (oct)
  private pressOct() {
    return this.value = parseInt(this.value.toString(8));
  }

  // Press the backspace button (bksp)
  private pressBksp() {
    if (this.value === 0) {
      return this.value; // do nothing, clock is already 0
    } else if (this.value.toString().length === 1) {
      return this.reset(); // reset to 0 if last digit
    }
    // Remove the last digit
    // Quick way to do this: divide by 10, floor the result (moves decimal point left, drops the right)
    return this.value = Math.floor(this.value / 10);
  }

  getValue() {
    return this.value;
  }

}

export function parseButtons(input: string): string[] {
  return input.trim().match(/\[.*?\]|[^\s]+/g)?.map(s => s.replace(/^\[|\]$/g, '')) || [];
}

// This was used to replay the sequences of button presses for Part 1
// But it is not the solution to part 1... so it's only used for testing.
export function part1_replaySequences(input: string): number {
  // actual input file is different than the example file.
  // it does not contain the expected value column. It only contains the sequence of buttons, separated by a space.
  const lines = parseLines(input);
  const clock = new Clock();
  let sum: number = 0;
  for (const line of lines) {
    clock.reset();
    // ignore if the "no buttons pushed" line was sent
    if (line === "(no buttons pushed)" || line === "(no puttons pressed)") {
      continue;
    }
    const buttonsPushed = parseButtons(line);
    for (const button of buttonsPushed) {
      clock.press(button);
    }
    sum += clock.getValue();
  }
  return sum;
}

// Part 1 - Brute force all combinations of three button presses and sum the unique clock values reached
// Use the input file as the only possible button presses available for an Elf to reach
// The goal is to find all unique clock values that can be reached by pressing any three buttons in sequence.
// Then sum all the unique clock values reached and return the sum.
export function part1(input: string): number {
  const buttons = parseButtons(input);
  const clock = new Clock();
  const reached = new Set<number>([0]); // 0 = no buttons pushed (yet)

  for (const a of buttons) {
    for (const b of buttons) {
      for (const c of buttons) {
        clock.reset();
        reached.add(clock.press(a));
        reached.add(clock.press(b));
        reached.add(clock.press(c));
      }
    }
  }
  let sum = 0;
  for (const value of reached) sum += value;
  return sum;
}

// Part 2 - All combos of button presses that do not exceed the maxValue.
// Sum all unique reachable values.
export function part2(input: string, maxValue: number = 9999): number {
  const buttons = parseButtons(input);
  const clock = new Clock(maxValue);
  const reached = new Set<number>([0]);
  const toTry: number[] = [0];

  while (toTry.length > 0) {
    const start = toTry.pop()!;
    for (const button of buttons) {
      clock.reset(start);
      const value = clock.press(button);
      if (!reached.has(value)) {
        reached.add(value);
        toTry.push(value); // new number, so try every button from it later
      }
    }
  }

  let sum = 0;
  for (const value of reached) sum += value;
  return sum;
}
