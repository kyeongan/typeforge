import type { Challenge } from "./types";

const challenge: Challenge = {
  id: "debounce",
  title: "Debounce",
  difficulty: "intermediate",
  topics: ["functions", "timers", "generics"],
  kind: "implement",
  estMinutes: 10,
  prompt: `Implement \`debounce\`: return a wrapped function that delays calling \`fn\` until \`ms\` milliseconds have passed without another call.

- Rapid back-to-back calls collapse into a **single** call.
- That call uses the **most recent** arguments.`,
  starterCode: `function debounce<T extends (...args: any[]) => void>(
  fn: T,
  ms: number
): (...args: Parameters<T>) => void {
  // TODO: only invoke fn after "ms" of quiet
  return (...args: Parameters<T>) => {
    fn(...args);
  };
}`,
  tests: `const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

test("collapses rapid calls into one", async () => {
  let calls = 0;
  let lastArg = 0;
  const d = debounce((n) => {
    calls++;
    lastArg = n;
  }, 20);
  d(1);
  d(2);
  d(3);
  expect(calls).toBe(0);
  await sleep(60);
  expect(calls).toBe(1);
  expect(lastArg).toBe(3);
});
test("allows another call after the window passes", async () => {
  let calls = 0;
  const d = debounce(() => {
    calls++;
  }, 20);
  d();
  await sleep(60);
  d();
  await sleep(60);
  expect(calls).toBe(2);
});`,
  solution: `function debounce<T extends (...args: any[]) => void>(
  fn: T,
  ms: number
): (...args: Parameters<T>) => void {
  let timer: ReturnType<typeof setTimeout> | undefined;
  return (...args: Parameters<T>) => {
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  };
}`,
  hints: [
    "Keep a timer handle in a closure variable that survives between calls.",
    "On each call, clear the previous timer and start a new setTimeout for ms.",
  ],
};

export default challenge;
