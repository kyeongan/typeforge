import type { Challenge } from "./types";

const challenge: Challenge = {
  id: "count-vowels",
  title: "Count Vowels",
  difficulty: "novice",
  topics: ["strings"],
  kind: "implement",
  estMinutes: 4,
  prompt: `Implement \`countVowels\` so it returns how many vowels (a, e, i, o, u) appear in the string.

Counting is **case-insensitive**: "AEIOU" has 5 vowels.`,
  starterCode: `function countVowels(input: string): number {
  // TODO: count the vowels, ignoring case
  return 0;
}`,
  tests: `test("counts vowels in a word", () => {
  expect(countVowels("hello")).toBe(2);
});
test("returns 0 when there are none", () => {
  expect(countVowels("rhythm")).toBe(0);
});
test("is case-insensitive", () => {
  expect(countVowels("AEIOU")).toBe(5);
});`,
  solution: `function countVowels(input: string): number {
  const matches = input.match(/[aeiou]/gi);
  return matches ? matches.length : 0;
}`,
  hints: [
    "A regular expression with the g and i flags can match every vowel at once.",
    "String.prototype.match returns null when nothing matches — guard for that.",
  ],
};

export default challenge;
