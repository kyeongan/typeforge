import type { Challenge } from "./types";

const challenge: Challenge = {
  id: "double-number",
  title: "Wrong Type",
  difficulty: "novice",
  topics: ["types"],
  kind: "fix-types",
  estMinutes: 3,
  prompt: `This function doesn't compile. \`double\` is supposed to take a **number** and return it multiplied by two, but the parameter is typed as \`string\`.

Fix the type so the code compiles. (Green means both the tests pass **and** the types are clean.)`,
  starterCode: `function double(n: string): number {
  return n * 2;
}`,
  tests: `test("doubles a positive number", () => {
  expect(double(21)).toBe(42);
});
test("doubles zero", () => {
  expect(double(0)).toBe(0);
});
test("doubles a negative number", () => {
  expect(double(-4)).toBe(-8);
});`,
  solution: `function double(n: number): number {
  return n * 2;
}`,
  hints: [
    "You can't multiply a string by a number in TypeScript.",
    "Change the parameter type from string to number.",
  ],
};

export default challenge;
