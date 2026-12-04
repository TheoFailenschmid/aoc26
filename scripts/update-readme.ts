/**
 * Regenerates the progress section of README.md from the dayN/ folders.
 * Runs automatically from the pre-commit hook (.githooks/pre-commit),
 * or manually via `bun run readme`.
 */
import { existsSync, readdirSync, readFileSync, writeFileSync } from "fs";
import { join } from "path";

const ROOT = join(import.meta.dir, "..");
const README = join(ROOT, "README.md");
const START = "<!-- progress:start -->";
const END = "<!-- progress:end -->";

function firstAddedDate(file: string): string {
  const out = Bun.spawnSync(
    ["git", "log", "--diff-filter=A", "--follow", "--format=%as", "--", file],
    { cwd: ROOT },
  );
  const dates = out.stdout.toString().trim().split("\n").filter(Boolean);
  // Not committed yet (e.g. inside the pre-commit hook) -> today
  return dates.at(-1) ?? new Date().toISOString().slice(0, 10);
}

const days = readdirSync(ROOT, { withFileTypes: true })
  .filter((d) => d.isDirectory() && /^day\d+$/.test(d.name))
  .map((d) => ({ name: d.name, num: Number(d.name.slice(3)) }))
  // Only days with an actual solution (skip scaffolded, still-empty ones)
  .filter((d) => {
    const file = join(ROOT, d.name, "index.ts");
    return existsSync(file) && readFileSync(file, "utf-8").trim() !== "";
  })
  .sort((a, b) => a.num - b.num);

// Non-empty, non-comment lines
const countLoc = (file: string) =>
  readFileSync(join(ROOT, file), "utf-8")
    .split(/\r?\n/)
    .filter((l) => l.trim() && !l.trim().startsWith("//")).length;

let totalLoc = 0;
const rows = days.map(({ name, num }) => {
  const file = `${name}/index.ts`;
  const loc = countLoc(file);
  totalLoc += loc;
  return `| ${String(num).padStart(2, "0")} | [\`${file}\`](./${file}) | ${loc} | ${firstAddedDate(file)} |`;
});

const section = [
  START,
  `![days solved](https://img.shields.io/badge/days%20solved-${days.length}-success?style=flat-square)`,
  `![lines of code](https://img.shields.io/badge/lines%20of%20code-${totalLoc}-blue?style=flat-square)`,
  "",
  "| Day | Solution | LOC | Solved |",
  "| --: | -------- | --: | ------ |",
  ...rows,
  END,
].join("\n");

const readme = readFileSync(README, "utf-8");
const pattern = new RegExp(`${START}[\\s\\S]*?${END}`);

if (!pattern.test(readme)) {
  console.error(`README.md is missing the ${START} / ${END} markers.`);
  process.exit(1);
}

const updated = readme.replace(pattern, section);
if (updated !== readme) {
  writeFileSync(README, updated);
  console.log(`README.md updated (${days.length} days).`);
}
