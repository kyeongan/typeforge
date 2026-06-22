import type { Challenge } from "./types";

const challenge: Challenge = {
  id: "deep-readonly",
  title: "DeepReadonly<T>",
  difficulty: "advanced",
  topics: ["mapped-types", "types"],
  kind: "fix-types",
  estMinutes: 12,
  prompt: `Write a recursive mapped type \`DeepReadonly<T>\` that makes every property — at every level of nesting, including inside arrays — \`readonly\`.

This is a **type-level** challenge: there's no runtime logic to write. Fix \`DeepReadonly\` until the compile-time assertion at the bottom passes (the red squiggle disappears). Don't edit below the marked line.`,
  starterCode: `// TODO: make this recursive so nested objects and arrays become readonly too.
type DeepReadonly<T> = T;

// ---- Do not edit below this line ----
type Equal<X, Y> =
  (<T>() => T extends X ? 1 : 2) extends (<T>() => T extends Y ? 1 : 2) ? true : false;
type Expect<T extends true> = T;

type Sample = {
  id: number;
  nested: { tags: string[]; meta: { active: boolean } };
};
type Expected = {
  readonly id: number;
  readonly nested: {
    readonly tags: readonly string[];
    readonly meta: { readonly active: boolean };
  };
};

type _Check = Expect<Equal<DeepReadonly<Sample>, Expected>>;`,
  tests: `test("the compiler verifies the type — this just confirms it ran", () => {
  expect(true).toBe(true);
});`,
  solution: `type DeepReadonly<T> = T extends (infer U)[]
  ? ReadonlyArray<DeepReadonly<U>>
  : T extends object
    ? { readonly [K in keyof T]: DeepReadonly<T[K]> }
    : T;

// ---- Do not edit below this line ----
type Equal<X, Y> =
  (<T>() => T extends X ? 1 : 2) extends (<T>() => T extends Y ? 1 : 2) ? true : false;
type Expect<T extends true> = T;

type Sample = {
  id: number;
  nested: { tags: string[]; meta: { active: boolean } };
};
type Expected = {
  readonly id: number;
  readonly nested: {
    readonly tags: readonly string[];
    readonly meta: { readonly active: boolean };
  };
};

type _Check = Expect<Equal<DeepReadonly<Sample>, Expected>>;`,
  hints: [
    "Handle three cases with conditional types: arrays, objects, and everything else.",
    "Check arrays first (T extends (infer U)[]) and recurse: ReadonlyArray<DeepReadonly<U>>.",
    "For objects, map keys with a readonly modifier and recurse: { readonly [K in keyof T]: DeepReadonly<T[K]> }.",
  ],
};

export default challenge;
