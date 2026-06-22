import type { Challenge } from "./types";

const challenge: Challenge = {
  id: "retry",
  title: "Retry an Async Call",
  difficulty: "intermediate",
  topics: ["async", "generics"],
  kind: "implement",
  estMinutes: 9,
  prompt: `Implement \`retry\`: call the async function \`fn\` and return its result. If it rejects, try again — up to \`attempts\` total tries.

- Resolve as soon as a call succeeds.
- If every attempt fails, reject with the **last** error.`,
  starterCode: `async function retry<T>(fn: () => Promise<T>, attempts: number): Promise<T> {
  // TODO: call fn, retrying on rejection up to "attempts" times
  return fn();
}`,
  tests: `const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

test("resolves on the first success", async () => {
  let calls = 0;
  const result = await retry(async () => {
    calls++;
    return 42;
  }, 3);
  expect(result).toBe(42);
  expect(calls).toBe(1);
});
test("retries until it succeeds", async () => {
  let calls = 0;
  const result = await retry(async () => {
    calls++;
    if (calls < 3) throw new Error("transient");
    return "ok";
  }, 5);
  expect(result).toBe("ok");
  expect(calls).toBe(3);
});
test("rejects after exhausting attempts", async () => {
  let calls = 0;
  let threw = false;
  try {
    await retry(async () => {
      calls++;
      throw new Error("nope");
    }, 3);
  } catch (e) {
    threw = true;
  }
  expect(threw).toBeTruthy();
  expect(calls).toBe(3);
});`,
  solution: `async function retry<T>(fn: () => Promise<T>, attempts: number): Promise<T> {
  let lastError: unknown;
  for (let i = 0; i < attempts; i++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError;
}`,
  hints: [
    "Loop up to `attempts` times. await fn() inside a try/catch.",
    "Return immediately on success; remember the error and throw it after the loop ends.",
  ],
};

export default challenge;
