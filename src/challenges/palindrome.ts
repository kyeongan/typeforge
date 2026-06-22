import type { Challenge } from "./types";

const challenge: Challenge = {
  id: "palindrome",
  title: "Palindrome Check",
  difficulty: "novice",
  topics: ["strings"],
  kind: "implement",
  estMinutes: 6,
  prompt: `Implement \`isPalindrome\` so it returns true when the text reads the same forwards and backwards.

Ignore casing and any non-alphanumeric characters (spaces, punctuation).

- "racecar" → true
- "A man, a plan, a canal: Panama" → true
- "hello" → false`,
  starterCode: `function isPalindrome(input: string): boolean {
  // TODO: ignore case and non-alphanumeric characters
  return false;
}`,
  tests: `test("a simple palindrome", () => {
  expect(isPalindrome("racecar")).toBe(true);
});
test("ignores case, spaces and punctuation", () => {
  expect(isPalindrome("A man, a plan, a canal: Panama")).toBe(true);
});
test("a non-palindrome", () => {
  expect(isPalindrome("hello")).toBe(false);
});
test("the empty string is a palindrome", () => {
  expect(isPalindrome("")).toBe(true);
});`,
  solution: `function isPalindrome(input: string): boolean {
  const cleaned = input.toLowerCase().replace(/[^a-z0-9]/g, "");
  return cleaned === cleaned.split("").reverse().join("");
}`,
  hints: [
    "First normalize: lowercase, then strip everything that isn't a letter or digit.",
    "A string equals its reverse when it's a palindrome. Reverse via split/reverse/join.",
  ],
};

export default challenge;
