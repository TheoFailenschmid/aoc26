const parse = (
  input: string,
): { seed: string; start: number; length: number } => {
  const lines = input.trim().split(/\r?\n/);

  return {
    seed: lines[0]!.split(" ")[1]!,
    start: parseInt(lines[1]!.split(" ")[2]!),
    length: parseInt(lines[2]!.split(" ")[2]!),
  };
};

function letterAt(p: number, seed: string): string {
  while (p > seed.length) {
    let i = 1;
    let pwLength = seed.length;
    while (pwLength + i < p) {
      pwLength += i;
      i++;
    }

    // i-1'steps block: [pwLength+1,...,pwLength+i]
    // => k is index in i-1'steps block
    const pRelative = p - pwLength;
    p = 2 * i - pRelative;
  }
  return seed[p - 1]!;
}

// bruteforce
// function constructPassword(current: string, step: number) {
//   return (
//     current +
//     current
//       .slice(step - 1, 2 * step - 1)
//       .split("")
//       .reverse()
//       .join("")
//   );
// }

export function task1(input: string) {
  const { seed, start, length } = parse(input);

  let result = "";
  for (let i = 0; i < length; i++) {
    result += letterAt(start + i, seed);
  }

  return result;
}

export function task2(input: string) {
  let { seed, start, length } = parse(input);

  start += 100_000_000_000_000;

  let result = "";
  for (let i = 0; i < length; i++) {
    result += letterAt(start + i, seed);
  }

  return result;
}
