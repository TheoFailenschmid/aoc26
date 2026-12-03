import { readFileSync } from "fs";

const input = readFileSync(new URL("./input", import.meta.url), "utf-8")
  .trim()
  .split("\r\n")
  .map(String);

const width = input[0]!.length;
const height = input.length;

let numSquares = 0;

// Normal squares
for (let i = 0; i < width; i++) {
  for (let j = 0; j < height; j++) {
    for (let s = 1; s < Math.min(width, height); s++) {
      if (i + s >= width || j + s >= height) {
        continue;
      }

      const isSquare =
        input[j]![i] == "#" &&
        input[j]![i + s] == "#" &&
        input[j + s]![i] == "#" &&
        input[j + s]![i + s] == "#";

      numSquares += isSquare ? 1 : 0;
    }
  }
}

console.log(numSquares);
numSquares = 0;

// Rotated squares
function isTree(x: number, y: number) {
  if (x < 0 || x >= width || y < 0 || y >= height) {
    return false;
  }

  return input[y]![x] === "#";
}

for (let i = 0; i < width; i++) {
  for (let j = 0; j < height; j++) {
    if (input[j]![i] !== "#") {
      continue;
    }

    for (let a = 1; a < Math.max(width, height); a++) {
      for (let b = 0; b < Math.max(width, height); b++) {
        if (
          isTree(i + a, j + b) &&
          isTree(i + a - b, j + b + a) &&
          isTree(i - b, j + a)
        ) {
          numSquares++;
        }
      }
    }
  }
}

console.log(numSquares);
