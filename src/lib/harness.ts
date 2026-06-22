/**
 * The test harness. This source is a plain-JS string that gets prepended to the
 * user's (transpiled) code inside the sandbox Web Worker. It provides the global
 * `test()` and `expect()` helpers that challenge `tests` rely on, plus a captured
 * `console` so we can show output back to the user.
 *
 * It is kept as a string (not real module code) because it must execute in the
 * worker's isolated scope alongside the user's code, sharing the same lexical
 * environment so test code can call the functions the user defined.
 */
export const HARNESS_SOURCE = String.raw`
const __results = [];
const __logs = [];
const __tests = [];

function __fmt(v) {
  if (typeof v === "string") return JSON.stringify(v);
  if (typeof v === "function") return "[Function " + (v.name || "anonymous") + "]";
  if (v === undefined) return "undefined";
  try { return JSON.stringify(v); } catch (e) { return String(v); }
}

function __errMsg(e) {
  if (e && typeof e.message === "string") return e.message;
  return String(e);
}

function __eq(a, b) {
  if (a === b) return true;
  if (typeof a === "number" && typeof b === "number") {
    return Number.isNaN(a) && Number.isNaN(b);
  }
  if (a && b && typeof a === "object" && typeof b === "object") {
    if (Array.isArray(a) !== Array.isArray(b)) return false;
    if (a instanceof Map && b instanceof Map) {
      if (a.size !== b.size) return false;
      for (const [k, v] of a) { if (!b.has(k) || !__eq(v, b.get(k))) return false; }
      return true;
    }
    if (a instanceof Set && b instanceof Set) {
      if (a.size !== b.size) return false;
      for (const v of a) { if (!b.has(v)) return false; }
      return true;
    }
    const ka = Object.keys(a), kb = Object.keys(b);
    if (ka.length !== kb.length) return false;
    return ka.every((k) => __eq(a[k], b[k]));
  }
  return false;
}

const console = {
  log: (...a) => __logs.push(a.map(__fmt).join(" ")),
  info: (...a) => __logs.push(a.map(__fmt).join(" ")),
  warn: (...a) => __logs.push(a.map(__fmt).join(" ")),
  error: (...a) => __logs.push(a.map(__fmt).join(" ")),
  debug: (...a) => __logs.push(a.map(__fmt).join(" ")),
};

function test(name, fn) {
  __tests.push({ name, fn });
}

function expect(actual) {
  return {
    toBe(expected) {
      if (actual !== expected)
        throw new Error("expected " + __fmt(expected) + " but received " + __fmt(actual));
    },
    toEqual(expected) {
      if (!__eq(actual, expected))
        throw new Error("expected " + __fmt(expected) + " but received " + __fmt(actual));
    },
    toBeCloseTo(expected, precision = 2) {
      const diff = Math.abs(actual - expected);
      if (diff > Math.pow(10, -precision) / 2)
        throw new Error("expected " + __fmt(actual) + " to be close to " + __fmt(expected));
    },
    toBeTruthy() {
      if (!actual) throw new Error("expected " + __fmt(actual) + " to be truthy");
    },
    toBeFalsy() {
      if (actual) throw new Error("expected " + __fmt(actual) + " to be falsy");
    },
    toBeGreaterThan(n) {
      if (!(actual > n)) throw new Error("expected " + __fmt(actual) + " to be greater than " + __fmt(n));
    },
    toBeLessThan(n) {
      if (!(actual < n)) throw new Error("expected " + __fmt(actual) + " to be less than " + __fmt(n));
    },
    toContain(item) {
      const ok = typeof actual === "string" ? actual.includes(item) : Array.isArray(actual) && actual.includes(item);
      if (!ok) throw new Error("expected " + __fmt(actual) + " to contain " + __fmt(item));
    },
    toHaveLength(n) {
      if (!actual || actual.length !== n)
        throw new Error("expected length " + __fmt(n) + " but received " + __fmt(actual && actual.length));
    },
    toThrow() {
      let threw = false;
      try { actual(); } catch (e) { threw = true; }
      if (!threw) throw new Error("expected function to throw");
    },
  };
}

async function __run() {
  for (const t of __tests) {
    try {
      await t.fn();
      __results.push({ name: t.name, passed: true });
    } catch (e) {
      __results.push({ name: t.name, passed: false, error: __errMsg(e) });
    }
  }
  return { results: __results, logs: __logs };
}
`;

/** One test's outcome, mirrored from the harness. */
export interface TestResult {
  name: string;
  passed: boolean;
  error?: string;
}
