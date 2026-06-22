import type { Challenge } from "./types";

const challenge: Challenge = {
  id: "leap-year",
  title: "Leap Year",
  difficulty: "novice",
  topics: ["logic", "debugging"],
  kind: "debug",
  estMinutes: 5,
  prompt: `\`isLeapYear\` is too naive — it thinks every year divisible by 4 is a leap year.

The real rule: a year is a leap year if it is divisible by 4, **except** century years, which must also be divisible by 400.

- 2000 → leap (divisible by 400)
- 1900 → not leap (divisible by 100 but not 400)
- 2024 → leap

Fix the function.`,
  starterCode: `function isLeapYear(year: number): boolean {
  return year % 4 === 0;
}`,
  tests: `test("2000 is a leap year", () => {
  expect(isLeapYear(2000)).toBe(true);
});
test("1900 is not a leap year", () => {
  expect(isLeapYear(1900)).toBe(false);
});
test("2024 is a leap year", () => {
  expect(isLeapYear(2024)).toBe(true);
});
test("2023 is not a leap year", () => {
  expect(isLeapYear(2023)).toBe(false);
});
test("2100 is not a leap year", () => {
  expect(isLeapYear(2100)).toBe(false);
});`,
  solution: `function isLeapYear(year: number): boolean {
  return year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
}`,
  hints: [
    "You need three conditions: divisible by 4, not by 100, unless also by 400.",
    "Combine them: year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0).",
  ],
};

export default challenge;
