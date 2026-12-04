const colors = ["r", "o", "y", "g", "b", "v"];

const parse = (input: string) => input.trim().split(/\r?\n/);

export function task1(input: string) {
  let instructions = 0;

  for (const line of parse(input)) {
    for (let p = 1; p <= line.length; p++) {
      let valid = true;

      for (let i = 0; i < p && valid; i++) {
        let seen = "";

        // multiples of i
        for (let j = i; j < line.length; j += p) {
          if (line[j] === "?") continue;

          if (seen != "" && seen !== line[j]) {
            valid = false;
            break;
          }
          seen = line[j]!;
        }
      }

      if (valid) {
        instructions += p;
        break;
      }
    }
  }

  return instructions;
}

export function task2(input: string) {
  const line = parse(input).join("");
  return task1(line);
}
