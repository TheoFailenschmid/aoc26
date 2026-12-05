const parse = (input: string) =>
  input.trim().replaceAll("[", "").replaceAll("]", "").split(" ");

function handleCommand(command: string, current: number): number {
  if (command.length === 1) {
    if (current === 0) {
      return parseInt(command);
    }
    return parseInt(current.toString() + command);
  }

  if (command[0] === "*") {
    return current * parseInt(command.substring(1));
  }

  if (command[0] === "/") {
    return Math.floor(current / parseInt(command.substring(1)));
  }

  if (command.slice(1, 3) === "->") {
    return parseInt(
      current.toString().replaceAll(command.slice(0, 1), command.slice(3)),
    );
  }

  if (command === "oct") {
    return parseInt(current.toString(8));
  }

  if (command === "bksp") {
    if (current.toString().length === 1) {
      return 0;
    }
    return parseInt(current.toString().slice(0, -1));
  }

  return current;
}

function sequences(arr: string[], length: number): string[][] {
  if (length === 1) {
    return arr.map((item) => [item]);
  }

  return arr.flatMap((item) =>
    sequences(arr, length - 1).map((rest) => [item, ...rest]),
  );
}

export function task1(input: string) {
  const commands = parse(input);
  const results = [];

  for (let i = 1; i <= 3; i++) {
    const perms = sequences(commands, i);
    for (let perm of perms) {
      let current = 0;
      for (let command of perm) {
        current = handleCommand(command, current);
      }
      results.push(current);
    }
  }
  return Array.from(new Set(results)).reduce((a, b) => a + b, 0);
}

export function task2(input: string) {
  const commands = parse(input);
  const seenNums = new Set([0]);
  const toCheck = [0];

  while (toCheck.length > 0) {
    const current = toCheck.pop()!;
    for (const command of commands) {
      const next = handleCommand(command, current);

      if (next > 9999 || seenNums.has(next)) {
        continue;
      }

      seenNums.add(next);
      toCheck.push(next);
    }
  }

  return Array.from(seenNums).reduce((a, b) => a + b, 0);
}
