import { parseLines } from '../../parser.ts';

// Possibly over-engineering the Clock to handle various button presses and sequences
export class Clock {
  private value: number = 0;

  // Resets the clock to 0
  reset() {
    return this.value = 0;
  }

  constructor() {
    this.reset();
  }

  // At some point I was using push and press interchangeably
  // push is now just an alias for press
  push(button: string, ...args: Array<number>) {
    return this.press(button, ...args);
  }

  // Translate button presses
  press(button: string, ...args: Array<number|string>) {
    // Use tests here since we are pattern matching vs. exact strings
    switch (true) {
      // A is not actually a button, A represents a number input from 0-9.
      case /^[0-9]$/.test(button): return this.pressA(parseInt(button)); // single digit number
      case /^\*[0-9]*$/.test(button): return this.pressMul(parseInt(button.slice(1))); // literal asterisk for multiplication
      case /^\/[0-9]*$/.test(button): return this.pressDiv(parseInt(button.slice(1))); // literal slash for division
      case /^([0-9].*)\-\>([0-9].*)$/.test(button): return this.pressSub(...button.split('->').map(Number)); // literal arrow for substitution (->); takes two args for left and right
      case /^oct$/.test(button): return this.pressOct();
      case /^bksp$/.test(button): return this.pressBksp();
      default: throw new Error(`Unknown button: ${button}`);
    }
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

export function part1(input: string): number {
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
    const buttonsPushed = line.match(/\[.*?\]|[^\s]+/g)?.map(s => s.replace(/^\[|\]$/g, '')) || [];
    for (const button of buttonsPushed) {
      clock.press(button);
    }
    sum += clock.getValue();
  }
  return sum;
}

export function part2(input: string): number {
  const lines = parseLines(input);
  return lines.length; // TODO once Part 2 unlocks
}
