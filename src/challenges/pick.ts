import type { Challenge } from "./types";

const challenge: Challenge = {
  id: "pick",
  title: "Type-Safe Pick",
  difficulty: "intermediate",
  topics: ["generics", "types"],
  kind: "fix-types",
  estMinutes: 8,
  prompt: `\`pick\` copies a subset of keys from an object. The runtime logic is fine, but it doesn't compile:

- you can't assign to an index of an empty \`{}\`, and
- the result isn't assignable to \`Pick<T, K>\`.

Fix the types so the function compiles — without using \`any\`.`,
  starterCode: `function pick<T, K extends keyof T>(obj: T, keys: K[]): Pick<T, K> {
  const result = {};
  for (const key of keys) {
    result[key] = obj[key];
  }
  return result;
}`,
  tests: `test("picks the requested keys", () => {
  const user = { id: 1, name: "Ada", role: "admin" };
  expect(pick(user, ["id", "name"])).toEqual({ id: 1, name: "Ada" });
});
test("picking no keys yields an empty object", () => {
  const user = { id: 1, name: "Ada" };
  expect(pick(user, [])).toEqual({});
});`,
  solution: `function pick<T, K extends keyof T>(obj: T, keys: K[]): Pick<T, K> {
  const result = {} as Pick<T, K>;
  for (const key of keys) {
    result[key] = obj[key];
  }
  return result;
}`,
  hints: [
    "The accumulator starts as {} but its real type is the return type.",
    "Annotate it: const result = {} as Pick<T, K>;",
  ],
};

export default challenge;
