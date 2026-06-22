import type { Challenge } from "./types";

// Novice
import sumArray from "./sum-array";
import sumToN from "./sum-to-n";
import titleCase from "./title-case";
import leapYear from "./leap-year";
import countVowels from "./count-vowels";
import doubleNumber from "./double-number";
import palindrome from "./palindrome";

// Intermediate
import groupBy from "./group-by";
import flatten from "./flatten";
import retry from "./retry";
import totalPrice from "./total-price";
import shapeArea from "./shape-area";
import pick from "./pick";
import debounce from "./debounce";

// Advanced
import memoize from "./memoize";
import makeCounters from "./make-counters";
import eventEmitter from "./event-emitter";
import deepReadonly from "./deep-readonly";
import lruCache from "./lru-cache";
import asyncMap from "./async-map";

/**
 * The ordered challenge pool. To add a new challenge, create a file in this
 * folder exporting a default `Challenge` and add it to this list — nothing else
 * needs to change. Tracks (by difficulty / by topic) derive from this array.
 */
export const challenges: Challenge[] = [
  // Novice
  sumArray,
  sumToN,
  titleCase,
  leapYear,
  countVowels,
  doubleNumber,
  palindrome,
  // Intermediate
  groupBy,
  flatten,
  retry,
  totalPrice,
  shapeArea,
  pick,
  debounce,
  // Advanced
  memoize,
  makeCounters,
  eventEmitter,
  deepReadonly,
  lruCache,
  asyncMap,
];

const byId = new Map(challenges.map((c) => [c.id, c]));

export function getChallenge(id: string): Challenge | undefined {
  return byId.get(id);
}

export type { Challenge } from "./types";
