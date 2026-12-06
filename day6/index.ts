const parse = (input: string): Map<number, number[]> => {
  let m = new Map<number, number[]>();
  let max = 0;

  for (let line of input.split("\r\n")) {
    let [key, values] = line.split("-");
    if (!key || !values) {
      continue;
    }
    m.set(
      parseInt(key!),
      values!.split(",").map((n) => parseInt(n)),
    );
    if (parseInt(key!) > max) {
      max = parseInt(key!);
    }
    if (
      values!
        .split(",")
        .map((n) => parseInt(n))
        .reduce((a, b) => Math.max(a, b)) > max
    ) {
      max = values!
        .split(",")
        .map((n) => parseInt(n))
        .reduce((a, b) => Math.max(a, b));
    }
  }

  return m;
};

function getAdjacents(lines: Map<number, number[]>): Map<number, Set<number>> {
  const adjacents = new Map<number, Set<number>>();

  for (let line of lines) {
    const [i, values] = line;
    if (!adjacents.has(i)) {
      adjacents.set(i, new Set());
    }

    for (let j = 0; j < values.length; j++) {
      const value = values[j]!;
      if (!adjacents.has(value)) {
        adjacents.set(value, new Set());
      }
      adjacents.get(value)!.add(i);
      adjacents.get(i)!.add(value);
    }
  }
  return adjacents;
}

export function task1(input: string) {
  const lines = parse(input);
  const adjacents = getAdjacents(lines);

  const corners = [...adjacents.entries()]
    .filter(([_, values]) => values.size === 2)
    .map(([key, _]) => key);

  const candidates = new Map<number, number>();

  for (const corner of corners) {
    const visited = bfs(adjacents, corner);

    for (const [key, distance] of visited.entries()) {
      if (!candidates.has(key)) {
        candidates.set(key, distance);
      } else {
        if (candidates.get(key)! != distance) {
          candidates.set(key, -1);
        }
      }
    }
  }

  return candidates
    .entries()
    .filter(([_, distance]) => distance != -1)
    .map(([key, distance]) => key)
    .toArray()[0];
}

export function task2(input: string) {
  const lines = parse(input);
  const adjacents = getAdjacents(lines);

  // fixed points
  const coordinates = new Map<number, [number, number]>();
  coordinates.set(1, [47, 30]);
  coordinates.set(2, [29, 59]);
  coordinates.set(3, [56, 35]);

  // search coords of element 2026
  const target = 2026;
  const distances = new Map<number, number>();

  distances.set(1, bfs(adjacents, 1).get(target)!);
  distances.set(2, bfs(adjacents, 2).get(target)!);
  distances.set(3, bfs(adjacents, 3).get(target)!);

  let results: [number, number][] = [];
  for (
    let x = coordinates.get(1)![0] - distances.get(1)!;
    x <= coordinates.get(1)![0] + distances.get(1)!;
    x++
  ) {
    for (
      let y = coordinates.get(1)![1] - distances.get(1)!;
      y <= coordinates.get(1)![1] + distances.get(1)!;
      y++
    ) {
      const d1 =
        Math.abs(x - coordinates.get(1)![0]) +
        Math.abs(y - coordinates.get(1)![1]);
      const d2 =
        Math.abs(x - coordinates.get(2)![0]) +
        Math.abs(y - coordinates.get(2)![1]);
      const d3 =
        Math.abs(x - coordinates.get(3)![0]) +
        Math.abs(y - coordinates.get(3)![1]);

      if (
        d1 === distances.get(1)! &&
        d2 === distances.get(2)! &&
        d3 === distances.get(3)!
      ) {
        results.push([x, y]);
      }
    }
  }

  const height = Math.sqrt(adjacents.size);

  const range = results.filter(([x, y]) => {
    const xs = [x, ...coordinates.values().map((c) => c[0])];
    const ys = [y, ...coordinates.values().map((c) => c[1])];
    const spanX = Math.max(...xs) - Math.min(...xs);
    const spanY = Math.max(...ys) - Math.min(...ys);

    return Math.max(spanX, spanY) <= height - 1;
  });

  return range.join("|");
}

function bfs(adjacents: Map<number, Set<number>>, start: number) {
  const visited = new Map<number, number>(); // id, distance
  const queue: number[] = [start];

  visited.set(start, 0);

  while (queue.length > 0) {
    const current = queue.shift()!;
    const distance = visited.get(current)!;

    for (const neighbor of adjacents.get(current)!) {
      if (!visited.has(neighbor)) {
        visited.set(neighbor, distance + 1);
        queue.push(neighbor);
      }
    }
  }

  return visited;
}
