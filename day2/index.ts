import { readFileSync } from "fs";

const order = ["r", "o", "y", "g", "b", "v"];
let curr = "r";

function stepNum(a: string, b: string): number {
  const aI = order.findIndex((v) => v == a);
  const bI = order.findIndex((v) => v == b);

  if (aI < bI) {
    return bI - aI;
  }

  return order.length - aI + bI;
}

const input = readFileSync(new URL("./input", import.meta.url), "utf-8")
  .trim()
  .split("")
  .map(String);

let count = 0;

for (let i = 0; i < input.length; i++) {
  const next = input[i] ?? "r";
  count += stepNum(curr, next);
  curr = next;
}

console.log(count);

const longestOrder = ["r", ...order.slice(1).reverse()];
const reordered = longestOrder.flatMap((c) => input.filter((v) => v == c));

let longest = 0;
curr = "r";
for (const next of reordered) {
  longest += stepNum(curr, next);
  curr = next;
}

console.log(longest);
