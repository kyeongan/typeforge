import type { Challenge } from "./types";

const challenge: Challenge = {
  id: "group-by",
  title: "Group By",
  difficulty: "intermediate",
  topics: ["generics", "arrays"],
  kind: "implement",
  estMinutes: 8,
  prompt: `Implement a generic \`groupBy\` that buckets items by a key derived from each item.

Given a list and a \`keyFn\`, return an object whose keys are the derived keys and whose values are arrays of the items that produced them. Items keep their original order within each bucket.`,
  starterCode: `function groupBy<T, K extends string | number>(
  items: T[],
  keyFn: (item: T) => K
): Record<K, T[]> {
  // TODO: bucket each item under keyFn(item)
  return {} as Record<K, T[]>;
}`,
  tests: `test("groups numbers by parity", () => {
  const result = groupBy([1, 2, 3, 4, 5, 6], (n) => (n % 2 === 0 ? "even" : "odd"));
  expect(result.even).toEqual([2, 4, 6]);
  expect(result.odd).toEqual([1, 3, 5]);
});
test("groups words by first letter", () => {
  const result = groupBy(["apple", "banana", "avocado", "cherry"], (w) => w[0]);
  expect(result.a).toEqual(["apple", "avocado"]);
  expect(result.b).toEqual(["banana"]);
  expect(result.c).toEqual(["cherry"]);
});`,
  solution: `function groupBy<T, K extends string | number>(
  items: T[],
  keyFn: (item: T) => K
): Record<K, T[]> {
  const result = {} as Record<K, T[]>;
  for (const item of items) {
    const key = keyFn(item);
    (result[key] ??= []).push(item);
  }
  return result;
}`,
  hints: [
    "Build up a plain object. For each item compute its key with keyFn.",
    "If the bucket doesn't exist yet, create an empty array — the ??= operator is handy.",
  ],
};

export default challenge;
