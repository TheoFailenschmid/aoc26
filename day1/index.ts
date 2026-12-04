const parse = (input: string) => input.trim().split(/\r?\n/).map(Number);

const product = (nums: number[]) => nums.reduce((acc, n) => acc * n, 1);

function byFrequency(input: string) {
  const counts = new Map<number, number>();
  for (const n of parse(input)) {
    counts.set(n, (counts.get(n) ?? 0) + 1);
  }
  return [...counts.entries()].sort((a, b) => b[1] - a[1]).map((a) => a[0]);
}

export function task1(input: string) {
  return product(byFrequency(input).slice(0, 3));
}

export function task2(input: string) {
  return product(byFrequency(input).slice(-3));
}
