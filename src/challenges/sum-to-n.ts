import type { Challenge } from "./types";

const challenge: Challenge = {
  id: "sum-to-n",
  title: "Off-by-One",
  difficulty: "novice",
  topics: ["loops", "debugging"],
  kind: "debug",
  estMinutes: 4,
  prompt: `\`sumToN(n)\` should return **1 + 2 + ... + n** (the sum of every integer from 1 up to and including n).

It's returning the wrong total. Find the bug and fix it.`,
  starterCode: `function sumToN(n: number): number {
  let total = 0;
  for (let i = 1; i < n; i++) {
    total += i;
  }
  return total;
}`,
  tests: `test("sums 1..5", () => {
  expect(sumToN(5)).toBe(15);
});
test("sums 1..10", () => {
  expect(sumToN(10)).toBe(55);
});
test("sumToN(1) is 1", () => {
  expect(sumToN(1)).toBe(1);
});`,
  solution: `function sumToN(n: number): number {
  let total = 0;
  for (let i = 1; i <= n; i++) {
    total += i;
  }
  return total;
}`,
  hints: [
    "Walk through the loop with n = 5. Which value of i never gets added?",
    "The loop condition stops one iteration too early.",
  ],
};

export default challenge;
