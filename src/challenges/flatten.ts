import type { Challenge } from "./types";

const challenge: Challenge = {
  id: "flatten",
  title: "Reduce Without a Seed",
  difficulty: "intermediate",
  topics: ["arrays", "debugging"],
  kind: "debug",
  estMinutes: 6,
  prompt: `\`flatten\` should merge an array of arrays into a single flat array. It works for non-empty input but **throws on an empty array**.

Find the bug and fix it so \`flatten([])\` returns \`[]\`.`,
  starterCode: `function flatten<T>(rows: T[][]): T[] {
  return rows.reduce((acc, row) => acc.concat(row));
}`,
  tests: `test("flattens nested arrays", () => {
  expect(flatten([[1, 2], [3], [4, 5]])).toEqual([1, 2, 3, 4, 5]);
});
test("returns an empty array for empty input", () => {
  expect(flatten([])).toEqual([]);
});
test("works with strings", () => {
  expect(flatten([["a"], ["b", "c"]])).toEqual(["a", "b", "c"]);
});`,
  solution: `function flatten<T>(rows: T[][]): T[] {
  return rows.reduce((acc, row) => acc.concat(row), [] as T[]);
}`,
  hints: [
    "reduce with no initial value uses the first element as the seed — and throws on an empty array.",
    "Pass an initial accumulator: [] as T[].",
  ],
};

export default challenge;
