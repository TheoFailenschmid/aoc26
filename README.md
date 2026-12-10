# 🎄 Advent of Code 2026

Solutions for [Advent of Code 2026](https://adventofcode.com/2026)

## Progress

<!-- progress:start -->
![days solved](https://img.shields.io/badge/days%20solved-9-success?style=flat-square)
![lines of code](https://img.shields.io/badge/lines%20of%20code-681-blue?style=flat-square)

| Day | Solution | LOC | Solved |
| --: | -------- | --: | ------ |
| 01 | [`day1/index.ts`](./day1/index.ts) | 15 | 2026-12-01 |
| 02 | [`day2/index.ts`](./day2/index.ts) | 25 | 2026-12-02 |
| 03 | [`day3/index.ts`](./day3/index.ts) | 54 | 2026-12-03 |
| 04 | [`day4/index.ts`](./day4/index.ts) | 30 | 2026-12-04 |
| 05 | [`day5/index.ts`](./day5/index.ts) | 71 | 2026-12-05 |
| 06 | [`day6/index.ts`](./day6/index.ts) | 139 | 2026-12-06 |
| 07 | [`day7/index.ts`](./day7/index.ts) | 152 | 2026-12-08 |
| 08 | [`day8/index.ts`](./day8/index.ts) | 40 | 2026-12-08 |
| 09 | [`day9/index.ts`](./day9/index.ts) | 155 | 2026-12-10 |
<!-- progress:end -->

## Getting started

```sh
bun install   # installs types and enables the git hooks
```

Run a day's solution (prints part 1, then part 2):

```sh
bun day1/index.ts
```

## Structure

```
dayN/
├── index.ts   # solution for both parts
└── input      # puzzle input
scripts/
└── update-readme.ts   # regenerates the progress table
.githooks/
└── pre-commit         # runs the script above and stages README.md
```

Adding a new day is just creating `dayN/index.ts` (+ `input`) — the next commit adds it to the table.

## Git hook

`bun install` runs the `prepare` script, which points git at the versioned hooks folder:

```sh
git config core.hooksPath .githooks
```

To update the README by hand: `bun run readme`.

## License

[MIT](./LICENSE)
