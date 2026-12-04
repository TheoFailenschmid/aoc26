// Note: this file is AI-generated (Claude) to help with testing; not part of the puzzle solutions.
/**
 * One generic test for every day. Per-day files (all optional):
 *   input            puzzle input
 *   output           expected answers for `input`, one per line (task1, task2)
 *   example          one or more example inputs, separated by a line of `---`
 *   example.output   their answers in the same order, also separated by `---`;
 *                    one answer per line (task1, task2), leave a line blank to
 *                    skip that task
 * Blank files are skipped, so freshly scaffolded days stay green.
 */
import { describe, expect, test } from "bun:test";
import { getCases, listDays, loadSolution } from "./lib/days";

for (const day of listDays()) {
  describe(`day${day}`, async () => {
    const solution = await loadSolution(day);

    for (const c of getCases(day, { needAnswers: true })) {
      for (const [i, task] of [solution.task1, solution.task2].entries()) {
        const expected = c.answers[i];
        if (!expected) continue;
        test(`${c.name}: task${i + 1}`, () => {
          expect(task, `day${day} must export task${i + 1}`).toBeFunction();
          expect(String(task!(c.input))).toBe(expected);
        });
      }
    }
  });
}
