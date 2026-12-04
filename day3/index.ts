const parse = (input: string) => input.trim().split(/\r?\n/);

export function task1(input: string) {
  const grid = parse(input);
  const width = grid[0]!.length;
  const height = grid.length;
  let numSquares = 0;

  for (let i = 0; i < width; i++) {
    for (let j = 0; j < height; j++) {
      for (let s = 1; s < Math.min(width, height); s++) {
        if (i + s >= width || j + s >= height) {
          continue;
        }

        const isSquare =
          grid[j]![i] == "#" &&
          grid[j]![i + s] == "#" &&
          grid[j + s]![i] == "#" &&
          grid[j + s]![i + s] == "#";

        numSquares += isSquare ? 1 : 0;
      }
    }
  }

  return numSquares;
}

export function task2(input: string) {
  const grid = parse(input);
  const width = grid[0]!.length;
  const height = grid.length;
  let numSquares = 0;

  function isTree(x: number, y: number) {
    if (x < 0 || x >= width || y < 0 || y >= height) {
      return false;
    }

    return grid[y]![x] === "#";
  }

  for (let i = 0; i < width; i++) {
    for (let j = 0; j < height; j++) {
      if (grid[j]![i] !== "#") {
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

  return numSquares;
}
