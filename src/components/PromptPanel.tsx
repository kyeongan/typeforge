"use client";

import { useState } from "react";
import { Markdown } from "./Markdown";
import { topicLabel } from "@/lib/tracks";
import {
  DIFFICULTY_LABELS,
  KIND_LABELS,
  type Challenge,
} from "@/challenges/types";

const KIND_STYLES: Record<Challenge["kind"], string> = {
  implement: "border-sky-500/40 bg-sky-500/10 text-sky-300",
  debug: "border-ember-500/40 bg-ember-500/10 text-ember-300",
  "fix-types": "border-violet-500/40 bg-violet-500/10 text-violet-300",
};

export function PromptPanel({ challenge }: { challenge: Challenge }) {
  const [revealedHints, setRevealedHints] = useState(0);
  const [showSolution, setShowSolution] = useState(false);

  // Reset disclosure state when the challenge changes.
  // (key on challenge.id at the call site remounts this component.)

  return (
    <div className="flex h-full flex-col overflow-y-auto p-5">
      <div className="flex flex-wrap items-center gap-2">
        <span
          className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${KIND_STYLES[challenge.kind]}`}
        >
          {KIND_LABELS[challenge.kind]}
        </span>
        <span className="rounded-full border border-coal-700 bg-coal-850 px-2.5 py-0.5 text-xs text-ash-400">
          {DIFFICULTY_LABELS[challenge.difficulty]}
        </span>
        <span className="text-xs text-ash-400">~{challenge.estMinutes} min</span>
      </div>

      <h2 className="mt-3 text-xl font-semibold text-ash-300">{challenge.title}</h2>

      <div className="mt-1 flex flex-wrap gap-1.5">
        {challenge.topics.map((t) => (
          <span key={t} className="text-xs text-ash-400">
            #{topicLabel(t).toLowerCase().replace(/\s+/g, "")}
          </span>
        ))}
      </div>

      <div className="mt-4">
        <Markdown source={challenge.prompt} />
      </div>

      <div className="mt-6 space-y-3">
        {/* Progressive hints */}
        <div className="rounded-lg border border-coal-800 bg-coal-900/50 p-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-ash-400">
              Hints
            </span>
            {revealedHints < challenge.hints.length && (
              <button
                onClick={() => setRevealedHints((n) => n + 1)}
                className="text-xs text-ember-300 hover:text-ember-400"
              >
                {revealedHints === 0 ? "Need a hint?" : "Another hint"}
              </button>
            )}
          </div>
          {revealedHints > 0 && (
            <ol className="mt-2 list-decimal space-y-1.5 pl-5 text-sm text-ash-400">
              {challenge.hints.slice(0, revealedHints).map((h, i) => (
                <li key={i}>{h}</li>
              ))}
            </ol>
          )}
        </div>

        {/* Reference solution */}
        <div className="rounded-lg border border-coal-800 bg-coal-900/50 p-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-ash-400">
              Solution
            </span>
            <button
              onClick={() => setShowSolution((s) => !s)}
              className="text-xs text-ash-400 hover:text-ash-300"
            >
              {showSolution ? "Hide" : "Reveal"}
            </button>
          </div>
          {showSolution && (
            <pre className="mt-2 overflow-x-auto rounded bg-coal-950 p-3 text-xs leading-relaxed text-ash-300">
              <code>{challenge.solution}</code>
            </pre>
          )}
        </div>
      </div>
    </div>
  );
}
