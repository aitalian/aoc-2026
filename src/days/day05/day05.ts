import { parseLines } from '../../parser.ts';

class Clock {
  private value: number = 0;

  // Resets the clock to 0
  reset() {
    return this.value = 0;
  }

  constructor() {
    this.reset();
  }

  // Translate button presses
  press(button: string, ...args: number[]) {
    // Use tests here since we are pattern matching vs. exact strings
    switch (true) {
      // A is not actually a button, A represents a number input from 0-9.
      case /^[0-9]$/.test(button): return this.pressA(parseInt(button)); // single digit number
      case /^\*$/.test(button): return this.pressMul(args[0]); // literal asterisk for multiplication
      case /^\//$/.test(button): return this.pressDiv(args[0]); // literal slash for division
      case /^\-\>$/.test(button): return this.pressSub(args[0], args[1]); // literal arrow for substitution (->); takes two args for left and right
      case /^oct$/.test(button): return this.pressOct();
      case /^bksp$/.test(button): return this.pressBksp();
      default: throw new Error(`Unknown button: ${button}`);
    }
  }

  // Press a number button (A)
  pressA(a: number) {
    if (this.value === 0) {
      return this.value = a;
    } else {
      return this.value = parseInt(`${this.value}${a}`);
    }
  }

  // Press the multiply button (*A)
  pressMul(a: number) {
    return this.value *= a;
  }

  // Press the divide button (/A)
  pressDiv(a: number) {
    return this.value = Math.floor(this.value / a);
  }

  // Press the substitution button (A->B)
  pressSub(a: number, b: number) {
    return this.value = parseInt(`${this.value}`.replaceAll(`${a}`, `${b}`));
  }

  // Press the octal conversion button (oct)
  pressOct() {
    return this.value = parseInt(this.value.toString(8));
  }

  // Press the backspace button (bksp)
  pressBksp() {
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
  // Each line represents the button presses;
  // split by spaces to get the sequence;
  // split by square brackets [] to get individual button presses
  const lines = parseLines(input);
  for (const line of lines) {
    const buttons = line.split(' ');
    const clock = new Clock();
    for (const button of buttons) {
      if (button.startsWith('[') && button.endsWith(']')) {
        const inner = button.slice(1, -1);
        const parts = inner.split(',');
        clock.press(parts[0], ...parts.slice(1).map(Number));
      } else {
        clock.press(button);
      }
    }
  }
  return lines.length;
}

export function part2(input: string): number {
  const lines = parseLines(input);
  return lines.length; // TODO once Part 2 unlocks
}
