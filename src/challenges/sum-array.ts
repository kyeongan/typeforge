import type { Challenge } from "./types";

const challenge: Challenge = {
  id: "sum-array",
  title: "Sum an Array",
  difficulty: "novice",
  topics: ["arrays"],
  kind: "implement",
  estMinutes: 3,
  prompt: `Implement \`sumArray\` so it returns the total of every number in the list.

- An empty array sums to **0**.
- Negative numbers are allowed.

A warm-up to get your hands moving.`,
  starterCode: `function sumArray(nums: number[]): number {
  // TODO: return the sum of all numbers
  return 0;
}`,
  tests: `test("sums a list of numbers", () => {
  expect(sumArray([1, 2, 3, 4])).toBe(10);
});
test("returns 0 for an empty array", () => {
  expect(sumArray([])).toBe(0);
});
test("handles negative numbers", () => {
  expect(sumArray([-5, 5, 10])).toBe(10);
});`,
  solution: `function sumArray(nums: number[]): number {
  return nums.reduce((total, n) => total + n, 0);
}`,
  hints: [
    "Array.prototype.reduce is built for accumulating a single value from a list.",
    "Give reduce an initial accumulator of 0 so an empty array works too.",
  ],
};

export default challenge;
