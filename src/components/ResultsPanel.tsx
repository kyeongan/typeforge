"use client";

import type { RunOutcome } from "@/lib/runner";

export function ResultsPanel({
  outcome,
  typeErrors,
  running,
  hasRun,
}: {
  outcome: RunOutcome | null;
  typeErrors: string[];
  running: boolean;
  hasRun: boolean;
}) {
  if (running) {
    return (
      <div className="flex items-center gap-2 p-4 text-sm text-ash-400">
        <span className="h-3 w-3 animate-spin rounded-full border-2 border-ember-400 border-t-transparent" />
        Compiling and running tests…
      </div>
    );
  }

  if (!hasRun || !outcome) {
    return (
      <div className="p-4 text-sm text-ash-400">
        Write your solution, then press{" "}
        <kbd className="rounded bg-coal-800 px-1.5 py-0.5 text-xs">Run</kbd> (or{" "}
        <kbd className="rounded bg-coal-800 px-1.5 py-0.5 text-xs">⌘/Ctrl + Enter</kbd>
        ) to check it.
      </div>
    );
  }

  const passedCount = outcome.tests.filter((t) => t.passed).length;

  return (
    <div className="space-y-3 p-4 text-sm">
      {outcome.compileError && (
        <div className="rounded-lg border border-spark-red/40 bg-spark-red/10 p-3">
          <p className="font-semibold text-spark-red">Compile error</p>
          <pre className="mt-1 overflow-x-auto whitespace-pre-wrap font-mono text-xs text-ash-300">
            {outcome.compileError}
          </pre>
        </div>
      )}

      {typeErrors.length > 0 && (
        <div className="rounded-lg border border-violet-500/40 bg-violet-500/10 p-3">
          <p className="font-semibold text-violet-300">
            Type {typeErrors.length === 1 ? "error" : "errors"} ({typeErrors.length})
          </p>
          <ul className="mt-1 space-y-1 font-mono text-xs text-ash-300">
            {typeErrors.map((e, i) => (
              <li key={i}>• {e}</li>
            ))}
          </ul>
        </div>
      )}

      {outcome.runtimeError && (
        <div className="rounded-lg border border-spark-red/40 bg-spark-red/10 p-3">
          <p className="font-semibold text-spark-red">Runtime error</p>
          <pre className="mt-1 overflow-x-auto whitespace-pre-wrap font-mono text-xs text-ash-300">
            {outcome.runtimeError}
          </pre>
        </div>
      )}

      {outcome.tests.length > 0 && (
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-ash-400">
            Tests · {passedCount}/{outcome.tests.length} passed
          </p>
          <ul className="space-y-1.5">
            {outcome.tests.map((t, i) => (
              <li
                key={i}
                className="flex items-start gap-2 rounded-md border border-coal-800 bg-coal-900/50 px-3 py-2"
              >
                <span className={t.passed ? "text-spark-green" : "text-spark-red"}>
                  {t.passed ? "✓" : "✗"}
                </span>
                <div className="min-w-0">
                  <span className="text-ash-300">{t.name}</span>
                  {!t.passed && t.error && (
                    <pre className="mt-1 overflow-x-auto whitespace-pre-wrap font-mono text-xs text-spark-red/90">
                      {t.error}
                    </pre>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}

      {outcome.logs.length > 0 && (
        <details className="rounded-lg border border-coal-800 bg-coal-900/50 p-3">
          <summary className="cursor-pointer text-xs font-semibold uppercase tracking-wider text-ash-400">
            Console output ({outcome.logs.length})
          </summary>
          <pre className="mt-2 overflow-x-auto whitespace-pre-wrap font-mono text-xs text-ash-400">
            {outcome.logs.join("\n")}
          </pre>
        </details>
      )}

      <p className="text-right text-[11px] text-ash-400">
        ran in {Math.round(outcome.durationMs)}ms
      </p>
    </div>
  );
}
