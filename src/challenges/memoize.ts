import type { Challenge } from "./types";

const challenge: Challenge = {
  id: "memoize",
  title: "Memoize",
  difficulty: "advanced",
  topics: ["generics", "functions"],
  kind: "implement",
  estMinutes: 10,
  prompt: `Implement a generic \`memoize\` that caches results by arguments. Calling the memoized function twice with the same arguments must return the cached value and **not** call the original function again.

Assume arguments are JSON-serializable.`,
  starterCode: `function memoize<A extends unknown[], R>(fn: (...args: A) => R): (...args: A) => R {
  // TODO: cache results keyed by the arguments
  return (...args: A) => fn(...args);
}`,
  tests: `test("caches by arguments", () => {
  let calls = 0;
  const add = memoize((a: number, b: number) => {
    calls++;
    return a + b;
  });
  expect(add(1, 2)).toBe(3);
  expect(add(1, 2)).toBe(3);
  expect(calls).toBe(1);
  expect(add(2, 2)).toBe(4);
  expect(calls).toBe(2);
});
test("distinguishes different arguments", () => {
  let calls = 0;
  const greet = memoize((name: string) => {
    calls++;
    return "hi " + name;
  });
  expect(greet("ada")).toBe("hi ada");
  expect(greet("bob")).toBe("hi bob");
  expect(greet("ada")).toBe("hi ada");
  expect(calls).toBe(2);
});`,
  solution: `function memoize<A extends unknown[], R>(fn: (...args: A) => R): (...args: A) => R {
  const cache = new Map<string, R>();
  return (...args: A) => {
    const key = JSON.stringify(args);
    if (!cache.has(key)) {
      cache.set(key, fn(...args));
    }
    return cache.get(key) as R;
  };
}`,
  hints: [
    "Use a Map keyed by a string built from the arguments — JSON.stringify(args) works.",
    "Only call fn when the key is missing; otherwise return the cached value.",
  ],
};

export default challenge;
