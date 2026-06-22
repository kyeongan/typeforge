"use client";

import { HARNESS_SOURCE, type TestResult } from "./harness";

/** Outcome of running a challenge's tests against the user's code. */
export interface RunOutcome {
  tests: TestResult[];
  logs: string[];
  /** Syntax error produced while compiling the code (blocks execution). */
  compileError?: string;
  /** Uncaught error thrown while running (outside of any single test). */
  runtimeError?: string;
  durationMs: number;
}

/** Pinned TypeScript version used by the in-browser transpiler. */
const TS_VERSION = "6.0.3";
const TS_CDN = `https://cdn.jsdelivr.net/npm/typescript@${TS_VERSION}/lib/typescript.js`;

/** Hard cap on a single run so an infinite loop can't hang the session. */
const RUN_TIMEOUT_MS = 6000;

/**
 * Source of the sandbox worker, assembled as a string and run from a Blob URL.
 * Using a Blob worker (instead of a bundled worker file) keeps the app a clean
 * static export with no bundler-specific worker handling.
 */
const WORKER_SOURCE = `
let __tsReady = false;
function __ensureTs() {
  if (!__tsReady) {
    importScripts(${JSON.stringify(TS_CDN)});
    __tsReady = true;
  }
}

self.onmessage = (e) => {
  const { id, code, tests } = e.data;
  try {
    __ensureTs();
  } catch (err) {
    self.postMessage({ id, compileError: "Could not load the TypeScript compiler (offline?). " + (err && err.message || err) });
    return;
  }

  const harness = ${JSON.stringify(HARNESS_SOURCE)};
  const fullSource = harness + "\\n" + code + "\\n" + tests + "\\nreturn __run();";

  let js;
  try {
    js = ts.transpileModule(fullSource, {
      compilerOptions: { target: ts.ScriptTarget.ES2020, module: ts.ModuleKind.None },
    }).outputText;
  } catch (err) {
    self.postMessage({ id, compileError: (err && err.message) || String(err) });
    return;
  }

  let fn;
  try {
    fn = new Function(js);
  } catch (err) {
    self.postMessage({ id, compileError: (err && err.message) || String(err) });
    return;
  }

  try {
    Promise.resolve(fn()).then(
      (out) => self.postMessage({ id, results: out.results, logs: out.logs }),
      (err) => self.postMessage({ id, runtimeError: (err && err.message) || String(err) })
    );
  } catch (err) {
    self.postMessage({ id, runtimeError: (err && err.message) || String(err) });
  }
};
`;

let worker: Worker | null = null;
let blobUrl: string | null = null;
let nextId = 1;

function getWorker(): Worker {
  if (!worker) {
    blobUrl = URL.createObjectURL(new Blob([WORKER_SOURCE], { type: "text/javascript" }));
    worker = new Worker(blobUrl);
  }
  return worker;
}

/** Tear down the worker (used on timeout so the next run starts clean). */
function killWorker() {
  if (worker) worker.terminate();
  if (blobUrl) URL.revokeObjectURL(blobUrl);
  worker = null;
  blobUrl = null;
}

/**
 * Compile and run the user's `code` against the challenge `tests` inside the
 * sandbox worker. Never rejects — failures come back as compile/runtime errors.
 */
export function runTests(code: string, tests: string): Promise<RunOutcome> {
  return new Promise((resolve) => {
    const w = getWorker();
    const id = nextId++;
    const startedAt = performance.now();

    const timer = setTimeout(() => {
      cleanup();
      killWorker();
      resolve({
        tests: [],
        logs: [],
        runtimeError: `Timed out after ${RUN_TIMEOUT_MS / 1000}s — possible infinite loop.`,
        durationMs: performance.now() - startedAt,
      });
    }, RUN_TIMEOUT_MS);

    function onMessage(e: MessageEvent) {
      if (e.data?.id !== id) return;
      cleanup();
      const { results, logs, compileError, runtimeError } = e.data;
      resolve({
        tests: results ?? [],
        logs: logs ?? [],
        compileError,
        runtimeError,
        durationMs: performance.now() - startedAt,
      });
    }

    function cleanup() {
      clearTimeout(timer);
      w.removeEventListener("message", onMessage);
    }

    w.addEventListener("message", onMessage);
    w.postMessage({ id, code, tests });
  });
}

/** Warm the worker (and TS download) ahead of the first run for snappier UX. */
export function warmRunner() {
  getWorker();
}
