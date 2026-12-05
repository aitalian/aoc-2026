// Create an object to hold and compute the robot's travel history
export class FarmingRobot {
  position: number = 0;
  distanceTravelled = 0;
  matchedWaypointsIndices: number[] = [];

  setStartingPosition(startingPosition: string, waypoints: string): void {
    const found = waypoints.indexOf(startingPosition);
    if (found !== -1) {
      this.position = found;
    }
  }

  travelTo(nextStop: string, waypoints: string): void {
    const found = waypoints.indexOf(nextStop, this.position + 1);
    if (found !== -1) {
      this.distanceTravelled += found - this.position;
      this.position = found;
      this.matchedWaypointsIndices.push(found);
    }
  }

  // Returns the index of the last matched waypoint, or undefined if none have been matched.
  get lastStop(): number | undefined {
    return this.matchedWaypointsIndices.at(-1)
  }
}

// Starting at a red waypoint
const START_COLOUR = 'r';
const WAYPOINT_PATTERN = 'roygbv';  // a repeating pattern of six colors

// program = the stops the robot must visit (input.txt on a live run)
export function part1(
  program: string,
  start: string = START_COLOUR,
  field: string = WAYPOINT_PATTERN.repeat(program.length + 1)
): number {
  const robot = new FarmingRobot();
  robot.setStartingPosition(start, field);
  for (const nextStop of program) {
    robot.travelTo(nextStop, field);
  }
  return robot.distanceTravelled;
}

export function rearrangeProgram(
  program: string,
  start: string = START_COLOUR,
  field: string = WAYPOINT_PATTERN.repeat(program.length + 1)
): string {
  // Count each colour's occurrences in the program.
  const colourCounts = new Map<string, number>();
  for (const colour of program) {
    colourCounts.set(colour, (colourCounts.get(colour) || 0) + 1);
  }

  // Set the current colour to the starting colour
  // Roll through every character (colour) in the program
  let currentColour = start;
  let result = '';

  for (let c = 0; c < program.length; c++) {
    // Make the preference list from the current colour then walk backwards
    const preferenceList = [];
    const startIndex = field.indexOf(currentColour);
    for (let i = 0; i < field.length; i++) {
      const index = (startIndex - i + field.length) % field.length;
      preferenceList.push(field[index]);
    }

    let nextColour: string = '';
    for (const colour of preferenceList) {
      if ((colourCounts.get(colour) || 0) > 0) {
        nextColour = colour;
        break;
      }
    }

    result += nextColour;
    colourCounts.set(nextColour, (colourCounts.get(nextColour) || 0) - 1);
    currentColour = nextColour;
  }

  return result;
}

export function part2(
  program: string,
  start: string = START_COLOUR,
  field: string = WAYPOINT_PATTERN.repeat(program.length + 1)
): number {
  program = rearrangeProgram(program, start, field);

  return part1(program, start, field);
}
