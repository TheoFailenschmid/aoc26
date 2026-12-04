// Note: this file is AI-generated (Claude) to help with testing; not part of the puzzle solutions.
/**
 * Run solutions with timings and check them against the expected answers.
 *   bun run solve        all days, real input
 *   bun run solve 3      one day
 *   bun run solve 3 -e   the example* files instead of `input`
 */
import { getCases, listDays, loadSolution } from "../lib/days";

const args = process.argv.slice(2);
const useExample = args.includes("-e") || args.includes("--example");
const wanted = args.filter((a) => /^\d+$/.test(a)).map(Number);
const days = wanted.length ? wanted : listDays();

let failed = false;
for (const day of days) {
  const cases = getCases(day, { examples: useExample, real: !useExample });
  if (cases.length === 0) {
    console.log(
      `day${day}: nothing to run ${useExample ? "(no example files)" : "(empty input)"}`,
    );
    continue;
  }
  const solution = await loadSolution(day);

  for (const c of cases) {
    for (const [i, task] of [solution.task1, solution.task2].entries()) {
      const label = `day${day} ${c.name} task${i + 1}`;
      if (!task) {
        console.log(`${label}: not implemented`);
        continue;
      }
      const start = performance.now();
      const answer = String(task(c.input));
      const ms = (performance.now() - start).toFixed(1);
      const want = c.answers[i];
      const mark = !want ? "?" : want === answer ? "✓" : "✗";
      if (mark === "✗") failed = true;
      console.log(
        `${label}: ${answer}  ${mark}  (${ms}ms)` +
          (mark === "✗" ? `  expected ${want}` : ""),
      );
    }
  }
}
process.exit(failed ? 1 : 0);
