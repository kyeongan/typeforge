import type { Challenge } from "./types";

const challenge: Challenge = {
  id: "lru-cache",
  title: "LRU Cache",
  difficulty: "advanced",
  topics: ["classes", "data-structures", "generics"],
  kind: "implement",
  estMinutes: 14,
  prompt: `Implement a generic least-recently-used cache with a fixed \`capacity\`.

- \`get(key)\` returns the value (or \`undefined\`) and marks the key as most-recently used.
- \`put(key, value)\` inserts/updates the key as most-recently used.
- When inserting beyond capacity, evict the **least-recently used** key.

Hint: a \`Map\` remembers insertion order, which makes this much easier.`,
  starterCode: `class LRUCache<K, V> {
  constructor(capacity: number) {
    // TODO
  }

  get(key: K): V | undefined {
    // TODO
    return undefined;
  }

  put(key: K, value: V): void {
    // TODO
  }
}`,
  tests: `test("evicts the least-recently used entry", () => {
  const cache = new LRUCache<string, number>(2);
  cache.put("a", 1);
  cache.put("b", 2);
  expect(cache.get("a")).toBe(1); // "a" is now most-recently used
  cache.put("c", 3); // capacity exceeded -> evict "b"
  expect(cache.get("b")).toBe(undefined);
  expect(cache.get("c")).toBe(3);
  cache.put("d", 4); // evict "a"
  expect(cache.get("a")).toBe(undefined);
  expect(cache.get("c")).toBe(3);
  expect(cache.get("d")).toBe(4);
});
test("updating an existing key refreshes its recency", () => {
  const cache = new LRUCache<string, number>(2);
  cache.put("a", 1);
  cache.put("b", 2);
  cache.put("a", 10); // refresh "a"
  cache.put("c", 3); // evict "b", not "a"
  expect(cache.get("a")).toBe(10);
  expect(cache.get("b")).toBe(undefined);
});`,
  solution: `class LRUCache<K, V> {
  private capacity: number;
  private map = new Map<K, V>();

  constructor(capacity: number) {
    this.capacity = capacity;
  }

  get(key: K): V | undefined {
    if (!this.map.has(key)) return undefined;
    const value = this.map.get(key) as V;
    this.map.delete(key);
    this.map.set(key, value);
    return value;
  }

  put(key: K, value: V): void {
    if (this.map.has(key)) this.map.delete(key);
    this.map.set(key, value);
    if (this.map.size > this.capacity) {
      const oldest = this.map.keys().next().value as K;
      this.map.delete(oldest);
    }
  }
}`,
  hints: [
    "Back the cache with a Map<K, V>; its keys iterate in insertion order.",
    "On get/put, delete then re-set the key to move it to the most-recent position.",
    "When size exceeds capacity, the first key from map.keys() is the least-recently used.",
  ],
};

export default challenge;
