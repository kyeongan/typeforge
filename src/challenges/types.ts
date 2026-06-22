/** Difficulty tiers a challenge can belong to. */
export type Difficulty = "novice" | "intermediate" | "advanced";

/**
 * The flavor of a challenge:
 * - `implement`: write a function from scratch to pass the tests.
 * - `debug`: broken code is provided; fix it so the tests pass.
 * - `fix-types`: code has type errors; make it type-check (and pass tests).
 */
export type ChallengeKind = "implement" | "debug" | "fix-types";

export interface Challenge {
  /** Stable slug. Used as the key for saved progress and drafts. */
  id: string;
  title: string;
  difficulty: Difficulty;
  /** Free-form topic tags, e.g. "arrays", "generics", "async". */
  topics: string[];
  kind: ChallengeKind;
  /** Rough time-to-solve in minutes, shown to the user. */
  estMinutes: number;
  /** Markdown task description. */
  prompt: string;
  /** Code the editor starts with. */
  starterCode: string;
  /**
   * Test code appended after the user's code before execution. It runs against
   * whatever the user defined and uses the global `expect`/`test` harness.
   */
  tests: string;
  /** Reference solution, revealable after success or on giving up. */
  solution: string;
  /** Progressive hints, revealed one at a time. */
  hints: string[];
}

/** Human-readable labels for difficulty tiers. */
export const DIFFICULTY_LABELS: Record<Difficulty, string> = {
  novice: "Novice",
  intermediate: "Intermediate",
  advanced: "Advanced",
};

/** Display order for difficulty tiers. */
export const DIFFICULTY_ORDER: Difficulty[] = [
  "novice",
  "intermediate",
  "advanced",
];

/** Human-readable labels for challenge kinds. */
export const KIND_LABELS: Record<ChallengeKind, string> = {
  implement: "Implement",
  debug: "Debug",
  "fix-types": "Fix Types",
};
