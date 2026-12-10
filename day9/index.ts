const parse = (input: string): string[][] =>
  input
    .trim()
    .split(/\r?\n/)
    .map((l) => l.split(""));

const POSSIBLE_CHARS = ["|", "-", "F", "L", "7", "J"];

const costs = {
  "|": 2,
  "-": 3,
  F: 5,
  L: 11,
  "7": 7,
  J: 13,
};

function getConnections(
  lines: string[][],
  x: number,
  y: number,
): ("left" | "right" | "down" | "up")[] {
  const width = lines[0]!.length;
  const height = lines.length;
  const connections: ("left" | "right" | "up" | "down")[] = [];

  if (x > 0 && ["-", "F", "L"].includes(lines[y]![x - 1]!)) {
    connections.push("left");
  }
  if (x < width - 1 && ["-", "J", "7"].includes(lines[y]![x + 1]!)) {
    connections.push("right");
  }
  if (y > 0 && ["|", "7", "F"].includes(lines[y - 1]![x]!)) {
    connections.push("up");
  }
  if (y < height - 1 && ["|", "L", "J"].includes(lines[y + 1]![x]!)) {
    connections.push("down");
  }

  return connections;
}

function getDirectionsWithoutBorders(
  lines: string[][],
  x: number,
  y: number,
): ("left" | "right" | "up" | "down")[] {
  const width = lines[0]!.length;
  const height = lines.length;
  let directions: ("left" | "right" | "up" | "down")[] = [];

  if (x === 0 || !["#", "|", "J", "7"].includes(lines[y]![x - 1]!)) {
    directions.push("left");
  }
  if (x === width - 1 || !["#", "|", "L", "F"].includes(lines[y]![x + 1]!)) {
    directions.push("right");
  }
  if (y === 0 || !["#", "-", "L", "J"].includes(lines[y - 1]![x]!)) {
    directions.push("up");
  }
  if (y === height - 1 || !["#", "-", "F", "7"].includes(lines[y + 1]![x]!)) {
    directions.push("down");
  }

  if (x === 0) {
    directions = directions.filter((d) => d !== "left");
  }
  if (x === width - 1) {
    directions = directions.filter((d) => d !== "right");
  }
  if (y === 0) {
    directions = directions.filter((d) => d !== "up");
  }
  if (y === height - 1) {
    directions = directions.filter((d) => d !== "down");
  }

  return directions;
}

function getCharFromDirections(
  directions: ("left" | "right" | "up" | "down")[],
): string {
  if (directions.length != 2) {
    return ".";
  }

  if (directions.includes("left") && directions.includes("up")) {
    return "J";
  }
  if (directions.includes("left") && directions.includes("down")) {
    return "7";
  }
  if (directions.includes("right") && directions.includes("up")) {
    return "L";
  }
  if (directions.includes("right") && directions.includes("down")) {
    return "F";
  }
  if (directions.includes("left") && directions.includes("right")) {
    return "-";
  }
  if (directions.includes("up") && directions.includes("down")) {
    return "|";
  }
  return ".";
}

export function task1(input: string) {
  const lines = parse(input);
  const width = lines[0]!.length;
  const height = lines.length;

  print(lines);
  // edges first
  if (lines[0]![0] == ".") {
    lines[0]![0] = "F";
  }
  if (lines[0]![width - 1] == ".") {
    lines[0]![width - 1] = "7";
  }
  if (lines[height - 1]![0] == ".") {
    lines[height - 1]![0] = "L";
  }
  if (lines[height - 1]![width - 1] == ".") {
    lines[height - 1]![width - 1] = "J";
  }

  // elems next to "#":
  let changed = false;
  do {
    changed = false;
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        if (lines[y]![x] == ".") {
          const connections = getConnections(lines, x, y);
          const withoutBorders = getDirectionsWithoutBorders(lines, x, y);
          let currentChar = ".";

          if (connections.length != 2) {
            currentChar = getCharFromDirections(withoutBorders);
          } else if (connections.length == 2) {
            currentChar = getCharFromDirections(connections);
          }

          if (POSSIBLE_CHARS.includes(currentChar)) {
            lines[y]![x] = currentChar;
            changed = true;
          }
        }
      }
    }
  } while (changed);

  let result = 0;

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (POSSIBLE_CHARS.includes(lines[y]![x]!)) {
        result +=
          costs[lines[y]![x]! as keyof typeof costs] * (1 + y + 1000 * x);
      }
    }
  }

  print(lines);

  return result;
}

export function task2(input: string) {
  const lines = parse(input);
  return lines.length;
}

function print(lines: string[][]) {
  console.log(lines.map((l) => l.join("")).join("\n"));
  console.log("\n");
}
