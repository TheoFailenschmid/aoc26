// Note: this file is AI-generated (Claude) to help with testing; not part of the puzzle solutions.
import { existsSync, readdirSync, readFileSync } from "fs";
import { join } from "path";

export const ROOT = join(import.meta.dir, "..");

export type Task = (input: string) => number | string;
export type Solution = { task1?: Task; task2?: Task };

/** Sorted day numbers that have a dayN/index.ts. */
export function listDays(): number[] {
  return readdirSync(ROOT, { withFileTypes: true })
    .filter((d) => d.isDirectory() && /^day\d+$/.test(d.name))
    .map((d) => Number(d.name.slice(3)))
    .filter((n) => existsSync(join(ROOT, `day${n}`, "index.ts")))
    .sort((a, b) => a - b);
}

/** Text of dayN/<file>, or undefined if missing or blank. */
export function readDayFile(day: number, file: string): string | undefined {
  const path = join(ROOT, `day${day}`, file);
  if (!existsSync(path)) return undefined;
  const text = readFileSync(path, "utf-8");
  return text.trim() ? text : undefined;
}

/** Expected answers: one per line, [task1, task2]. */
export function readAnswers(day: number, file: string): (string | undefined)[] {
  const text = readDayFile(day, file);
  if (!text) return [];
  return text
    .trim()
    .split(/\r?\n/)
    .map((l) => l.trim());
}

export async function loadSolution(day: number): Promise<Solution> {
  return import(join(ROOT, `day${day}`, "index.ts"));
}

export type Case = {
  name: string;
  input: string;
  answers: (string | undefined)[];
};

/** A line containing only `---` separates examples (and their outputs). */
const SEPARATOR = /^§§§§§§§§§§[ \t]*\r?$/m;

/** Split on the separator, dropping only leading/trailing blank lines per section. */
function sections(text: string | undefined): string[] {
  if (text === undefined) return [];
  return text
    .split(SEPARATOR)
    .map((s) => s.replace(/^(\r?\n)+|(\r?\n)+$/g, ""));
}

const toAnswers = (section: string | undefined) =>
  (section ?? "")
    .trim()
    .split(/\r?\n/)
    .map((l) => l.trim());

/**
 * Runnable cases for a day. `example` holds any number of example inputs
 * separated by a `---` line; `example.output` holds their answers (task1, task2
 * per line) separated the same way, in the same order. The real puzzle is
 * `input` / `output`. With `needAnswers` (tests), cases without answers are
 * dropped; the runner keeps them so it can still print the result.
 */
export function getCases(
  day: number,
  { examples = true, real = true, needAnswers = false } = {},
): Case[] {
  const cases: Case[] = [];

  if (examples) {
    const inputs = sections(readDayFile(day, "example"));
    const outputs = sections(readDayFile(day, "example.output"));
    inputs.forEach((input, i) => {
      if (!input.trim()) return;
      const name = inputs.length > 1 ? `example ${i + 1}` : "example";
      cases.push({ name, input, answers: toAnswers(outputs[i]) });
    });
  }

  const input = readDayFile(day, "input");
  if (real && input !== undefined) {
    cases.push({ name: "input", input, answers: readAnswers(day, "output") });
  }

  return needAnswers ? cases.filter((c) => c.answers.some(Boolean)) : cases;
}
