import type { Challenge } from "./types";

const challenge: Challenge = {
  id: "title-case",
  title: "Title Case",
  difficulty: "novice",
  topics: ["strings"],
  kind: "implement",
  estMinutes: 5,
  prompt: `Implement \`titleCase\` so each word starts with an uppercase letter and the rest of the word is lowercase.

Words are separated by single spaces.

- "hello world" becomes "Hello World"
- "the QUICK brown fox" becomes "The Quick Brown Fox"`,
  starterCode: `function titleCase(input: string): string {
  // TODO: capitalize the first letter of each word, lowercase the rest
  return "";
}`,
  tests: `test("capitalizes each word", () => {
  expect(titleCase("hello world")).toBe("Hello World");
});
test("normalizes mixed casing", () => {
  expect(titleCase("the QUICK brown fox")).toBe("The Quick Brown Fox");
});
test("handles a single word", () => {
  expect(titleCase("typescript")).toBe("Typescript");
});
test("handles an empty string", () => {
  expect(titleCase("")).toBe("");
});`,
  solution: `function titleCase(input: string): string {
  return input
    .split(" ")
    .map((word) =>
      word.length === 0 ? word : word[0].toUpperCase() + word.slice(1).toLowerCase()
    )
    .join(" ");
}`,
  hints: [
    "Split on spaces, transform each word, then join back with spaces.",
    "For a word: uppercase the first character, lowercase the remainder with slice(1).",
  ],
};

export default challenge;
