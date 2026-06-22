import type { Challenge } from "./types";

const challenge: Challenge = {
  id: "make-counters",
  title: "Closure in a Loop",
  difficulty: "advanced",
  topics: ["closures", "debugging"],
  kind: "debug",
  estMinutes: 6,
  prompt: `\`makeCounters(n)\` should return an array of \`n\` functions, where calling the function at index \`i\` returns \`i\`.

Right now every returned function returns the same value. Find the classic closure bug and fix it.`,
  starterCode: `function makeCounters(n: number): Array<() => number> {
  const counters: Array<() => number> = [];
  for (var i = 0; i < n; i++) {
    counters.push(() => i);
  }
  return counters;
}`,
  tests: `test("each function captures its own index", () => {
  const counters = makeCounters(3);
  expect(counters).toHaveLength(3);
  expect(counters[0]()).toBe(0);
  expect(counters[1]()).toBe(1);
  expect(counters[2]()).toBe(2);
});`,
  solution: `function makeCounters(n: number): Array<() => number> {
  const counters: Array<() => number> = [];
  for (let i = 0; i < n; i++) {
    counters.push(() => i);
  }
  return counters;
}`,
  hints: [
    "With var, every closure shares the same i — which ends up equal to n.",
    "Declare the loop variable with let so each iteration gets its own binding.",
  ],
};

export default challenge;
