import type { Challenge } from "./types";

const challenge: Challenge = {
  id: "async-map",
  title: "Order Lost in the Race",
  difficulty: "advanced",
  topics: ["async", "debugging"],
  kind: "debug",
  estMinutes: 10,
  prompt: `\`asyncMap\` runs \`fn\` over every item concurrently and should return the results **in the original input order**.

Because the tasks finish at different times, the results currently come back in completion order — a race. Fix it so the output order always matches the input order.`,
  starterCode: `// Provided — resolves with value after ms milliseconds.
function delayed<T>(value: T, ms: number): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

async function asyncMap<T, R>(items: T[], fn: (item: T) => Promise<R>): Promise<R[]> {
  const results: R[] = [];
  await Promise.all(
    items.map(async (item) => {
      const result = await fn(item);
      results.push(result);
    })
  );
  return results;
}`,
  tests: `test("preserves input order regardless of timing", async () => {
  // Earlier items resolve later, so completion order != input order.
  const out = await asyncMap([1, 2, 3, 4], (n) => delayed(n * 10, (5 - n) * 15));
  expect(out).toEqual([10, 20, 30, 40]);
});
test("handles an empty list", async () => {
  const out = await asyncMap<number, number>([], async (x) => x);
  expect(out).toEqual([]);
});`,
  solution: `function delayed<T>(value: T, ms: number): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

async function asyncMap<T, R>(items: T[], fn: (item: T) => Promise<R>): Promise<R[]> {
  const results: R[] = [];
  await Promise.all(
    items.map(async (item, index) => {
      results[index] = await fn(item);
    })
  );
  return results;
}`,
  hints: [
    "push() appends in completion order, which the race makes unpredictable.",
    "Capture each item's index from map((item, index) => ...) and assign results[index].",
  ],
};

export default challenge;
