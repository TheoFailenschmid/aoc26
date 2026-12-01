import { readFileSync } from "fs";

const input = readFileSync(new URL("./input", import.meta.url), "utf-8")
  .trim()
  .split(/\r?\n/)
  .map(Number);

const counts = new Map<number, number>();

for (const n of input) counts.set(n, (counts.get(n) ?? 0) + 1);

const top3 = [...counts.entries()].sort((a, b) => b[1] - a[1]).map((a) => a[0]);

const product = (nums: number[]) => nums.reduce((acc, n) => acc * n, 1);

console.log(product(top3.slice(0, 3)));
console.log(product(top3.slice(-3)));
