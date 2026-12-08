enum Type {
  AT = 0,
  DIFF = 1,
  BETWEEN = 2,
  HALFAWAYPOS = 3,
  HALFWAYNEG = 4,
}

type Line =
  | {
      type: Type.AT;
      name: string;
      x: number;
      y: number;
    }
  | {
      type: Type.DIFF;
      name: string;
      dx: number;
      dy: number;
      from: string;
    }
  | {
      type: Type.BETWEEN | Type.HALFAWAYPOS | Type.HALFWAYNEG;
      name: string;
      a: string;
      b: string;
    };

function parse(input: string): Line[] {
  const lines = input
    .split("\r\n")
    .map((line) => line.trim())
    .filter((line) => line.length > 0);

  return lines
    .map((line) => {
      if (line.includes("is at")) {
        const [name, rest] = line.split(" is at ");
        const [x, y] = rest!.split(",").map((n) => parseInt(n));
        return {
          type: Type.AT,
          name,
          x,
          y,
        };
      }
      if (line.includes("is between")) {
        const [name, rest] = line.split(" is between ");
        const [a, b] = rest!.split(" and ");

        return [
          {
            type: Type.BETWEEN,
            name,
            a,
            b,
          },
          {
            type: Type.HALFAWAYPOS,
            name: b,
            a,
            b: name,
          },
          {
            type: Type.HALFWAYNEG,
            name: a,
            a: name,
            b,
          },
        ];
      }
      if (line.includes(" from ")) {
        const [name, rest] = line.split(" is ");
        const [rest2, from] = rest!.split(" from ");
        const [x, y] = rest2!.split(",").map((n) => parseInt(n));
        return [
          {
            type: Type.DIFF,
            name,
            dx: x,
            dy: y,
            from: from,
          },
          {
            type: Type.DIFF,
            name: from,
            dx: -x!,
            dy: -y!,
            from: name,
          },
        ];
      }
    })
    .flatMap((line) => line)
    .filter((line): line is Line => !!line);
}

function getPosition(
  lines: Line[],
  known: Map<string, { x: number; y: number }>,
  name: string,
): { x: number; y: number } {
  const line = lines.find((l) => l.name === name);
  let res = { x: -1, y: -1 };
  if (!line) {
    return res;
  }
  if (known.has(name)) {
    return known.get(name)!;
  }

  if (line?.type === Type.AT) {
    res = { x: line.x, y: line.y };
  }
  if (line?.type === Type.DIFF) {
    const fromPosition = getPosition(lines, known, line.from);
    res = { x: fromPosition.x + line.dx, y: fromPosition.y + line.dy };
  }
  if (line?.type === Type.BETWEEN) {
    const aPosition = getPosition(lines, known, line.a);
    const bPosition = getPosition(lines, known, line.b);
    res = {
      x: (aPosition.x + bPosition.x) / 2,
      y: (aPosition.y + bPosition.y) / 2,
    };
  }
  if (line?.type === Type.HALFAWAYPOS) {
    const aPosition = getPosition(lines, known, line.a);
    const bPosition = getPosition(lines, known, line.b);
    res = {
      x: aPosition.x + 2 * (bPosition.x - aPosition.x),
      y: aPosition.y + 2 * (bPosition.y - aPosition.y),
    };
  }
  if (line?.type === Type.HALFWAYNEG) {
    const aPosition = getPosition(lines, known, line.a);
    const bPosition = getPosition(lines, known, line.b);
    res = {
      x: aPosition.x - 2 * (bPosition.x - aPosition.x),
      y: aPosition.y - 2 * (bPosition.y - aPosition.y),
    };
  }

  known.set(name, res);
  return res;
}

export function task1(input: string) {
  const lines = parse(input);
  const known = new Map<string, { x: number; y: number }>();
  const res = getPosition(lines, known, "SHOVEL");
  return res.x + "," + res.y;
}

export function task2(input: string) {
  const lines = parse(input);
  const known = new Map<string, { x: number; y: number }>();
  const res = getPosition(lines, known, "X");
  return res.x + "," + res.y;
}
