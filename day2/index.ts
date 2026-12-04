const order = ["r", "o", "y", "g", "b", "v"];
const parse = (input: string) => input.trim().split("");

function stepNum(a: string, b: string): number {
  const aI = order.indexOf(a);
  const bI = order.indexOf(b);

  if (aI < bI) return bI - aI;

  return order.length - aI + bI;
}

function walk(colors: string[]) {
  let curr = "r";
  let steps = 0;
  for (const next of colors) {
    steps += stepNum(curr, next);
    curr = next;
  }
  return steps;
}

export function task1(input: string) {
  return walk(parse(input));
}

export function task2(input: string) {
  const colors = parse(input);
  const longestOrder = ["r", ...order.slice(1).reverse()];
  return walk(longestOrder.flatMap((c) => colors.filter((v) => v == c)));
}
