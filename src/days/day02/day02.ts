import { parseLines } from '../../parser.ts';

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

// "Starting at a red waypoint" for a live run
const PART1_START_COLOUR = 'r';
const PART1_WAYPOINT_PATTERN = 'roygbv';  // "a repeating pattern of six colors

// program = the stops the robot must visit (input.txt on a live run)
export function part1(
  program: string,
  start: string = PART1_START_COLOUR,
  field: string = PART1_WAYPOINT_PATTERN.repeat(program.length + 1)
): number {
  const robot = new FarmingRobot();
  robot.setStartingPosition(start, field);
  for (const nextStop of program) {
    robot.travelTo(nextStop, field);
  }
  return robot.distanceTravelled;
}

export function part2(input: string): number {
  const lines = parseLines(input);
  return lines.length; // TODO once Part 2 unlocks
}
