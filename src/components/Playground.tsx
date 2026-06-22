"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Header } from "./Header";
import { StreakBadge } from "./StreakBadge";
import { PromptPanel } from "./PromptPanel";
import { ResultsPanel } from "./ResultsPanel";
import { CodeEditor, type EditorApi } from "./CodeEditor";
import { getTrack } from "@/lib/tracks";
import { runTests, warmRunner, type RunOutcome } from "@/lib/runner";
import {
  displayedStreak,
  getDraft,
  isCompleted,
  loadProgress,
  markCompleted,
  recordAttempt,
  saveDraft,
  setTrackPosition,
  type Progress,
} from "@/lib/progress";

type Status = "idle" | "pass" | "fail";

export function Playground({ trackId }: { trackId: string }) {
  const track = useMemo(() => getTrack(trackId), [trackId]);

  const [progress, setProgress] = useState<Progress | null>(null);
  const [index, setIndex] = useState(0);
  const [code, setCode] = useState("");
  const [outcome, setOutcome] = useState<RunOutcome | null>(null);
  const [typeErrors, setTypeErrors] = useState<string[]>([]);
  const [running, setRunning] = useState(false);
  const [status, setStatus] = useState<Status>("idle");

  const editorApiRef = useRef<EditorApi | null>(null);
  const draftTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const challenge = track?.challenges[index];

  // Initial load: progress + resume position + warm the runner.
  useEffect(() => {
    if (!track) return;
    const p = loadProgress();
    setProgress(p);
    const saved = p.trackPositions[trackId] ?? 0;
    setIndex(Math.min(saved, track.challenges.length - 1));
    warmRunner();
  }, [track, trackId]);

  // Load the editor with the saved draft (or starter) whenever the challenge changes.
  useEffect(() => {
    if (!challenge) return;
    const p = progress ?? loadProgress();
    setCode(getDraft(p, challenge.id) ?? challenge.starterCode);
    setOutcome(null);
    setTypeErrors([]);
    setStatus("idle");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [challenge?.id]);

  const onCodeChange = useCallback(
    (next: string) => {
      setCode(next);
      if (!challenge) return;
      if (draftTimer.current) clearTimeout(draftTimer.current);
      const id = challenge.id;
      draftTimer.current = setTimeout(() => saveDraft(id, next), 400);
    },
    [challenge]
  );

  const run = useCallback(async () => {
    if (!challenge || running) return;
    setRunning(true);
    setStatus("idle");
    recordAttempt(challenge.id);

    const errors = editorApiRef.current
      ? await editorApiRef.current.getTypeErrors().catch(() => [])
      : [];
    const result = await runTests(code, challenge.tests);

    const testsPassed =
      result.tests.length > 0 && result.tests.every((t) => t.passed);
    const passed =
      testsPassed &&
      !result.compileError &&
      !result.runtimeError &&
      errors.length === 0;

    setTypeErrors(errors);
    setOutcome(result);
    setStatus(passed ? "pass" : "fail");
    setRunning(false);

    if (passed) {
      markCompleted(challenge.id);
      const p = setTrackPosition(trackId, Math.min(index + 1, track!.challenges.length - 1));
      setProgress(p);
    }
  }, [challenge, code, index, running, track, trackId]);

  // ⌘/Ctrl + Enter to run.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
        e.preventDefault();
        void run();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [run]);

  if (!track || !challenge) {
    return (
      <div className="min-h-full">
        <Header />
        <div className="mx-auto max-w-2xl px-5 py-20 text-center">
          <p className="text-ash-300">That track doesn&apos;t exist.</p>
          <Link href="/" className="mt-3 inline-block text-ember-300 hover:text-ember-400">
            ← Back to all tracks
          </Link>
        </div>
      </div>
    );
  }

  const streak = progress ? displayedStreak(progress) : 0;
  const completedHere = progress ? isCompleted(progress, challenge.id) : false;
  const hasNext = index < track.challenges.length - 1;
  const isLast = !hasNext;

  return (
    <div className="flex h-screen flex-col">
      <Header
        right={
          <div className="flex items-center gap-3">
            <Link href="/" className="text-sm text-ash-400 hover:text-ash-300">
              ← All tracks
            </Link>
            <StreakBadge streak={streak} />
          </div>
        }
      />

      {/* Stepper */}
      <div className="border-b border-coal-800/80 bg-coal-900/30">
        <div className="mx-auto flex max-w-6xl items-center gap-2 overflow-x-auto px-5 py-2.5">
          <span className="mr-1 shrink-0 text-xs font-medium text-ash-400">
            {track.label}:
          </span>
          {track.challenges.map((c, i) => {
            const done = progress ? isCompleted(progress, c.id) : false;
            const current = i === index;
            return (
              <button
                key={c.id}
                onClick={() => setIndex(i)}
                title={c.title}
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-xs font-medium transition ${
                  current
                    ? "border-ember-500 bg-ember-500/20 text-ember-300"
                    : done
                      ? "border-spark-green/40 bg-spark-green/10 text-spark-green"
                      : "border-coal-700 bg-coal-850 text-ash-400 hover:border-coal-600"
                }`}
              >
                {done && !current ? "✓" : i + 1}
              </button>
            );
          })}
        </div>
      </div>

      {/* Body */}
      <div className="mx-auto grid w-full max-w-6xl flex-1 grid-cols-1 gap-4 overflow-hidden px-5 py-4 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        {/* Left: prompt */}
        <div className="min-h-0 overflow-hidden rounded-xl border border-coal-800 bg-coal-900/40">
          <PromptPanel key={challenge.id} challenge={challenge} />
        </div>

        {/* Right: editor + actions + results */}
        <div className="flex min-h-0 flex-col gap-4">
          <div className="flex min-h-[260px] flex-1 flex-col overflow-hidden rounded-xl border border-coal-800 bg-coal-900">
            <div className="flex items-center justify-between border-b border-coal-800 px-3 py-1.5">
              <span className="font-mono text-xs text-ash-400">{challenge.id}.ts</span>
              <button
                onClick={() => onCodeChange(challenge.starterCode)}
                className="text-xs text-ash-400 hover:text-ash-300"
              >
                Reset
              </button>
            </div>
            <div className="min-h-0 flex-1">
              <CodeEditor
                path={`${challenge.id}.ts`}
                value={code}
                onChange={onCodeChange}
                onReady={(api) => (editorApiRef.current = api)}
              />
            </div>
          </div>

          {/* Action bar */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => void run()}
              disabled={running}
              className="rounded-lg bg-ember-500 px-5 py-2 text-sm font-semibold text-coal-950 transition hover:bg-ember-400 disabled:opacity-60"
            >
              {running ? "Running…" : "Run ▶"}
            </button>

            {status === "pass" && (
              <span className="text-sm font-medium text-spark-green">
                Solved! {completedHere ? "" : ""}
              </span>
            )}
            {status === "fail" && (
              <span className="text-sm text-ash-400">Not yet — check the results.</span>
            )}

            <div className="ml-auto">
              {status === "pass" && hasNext && (
                <button
                  onClick={() => setIndex((i) => i + 1)}
                  className="rounded-lg border border-ember-500/50 bg-ember-500/10 px-4 py-2 text-sm font-semibold text-ember-300 transition hover:bg-ember-500/20"
                >
                  Next challenge →
                </button>
              )}
              {status === "pass" && isLast && (
                <Link
                  href="/"
                  className="rounded-lg border border-spark-green/40 bg-spark-green/10 px-4 py-2 text-sm font-semibold text-spark-green transition hover:bg-spark-green/20"
                >
                  Track complete — back home ✓
                </Link>
              )}
            </div>
          </div>

          {/* Results */}
          <div className="min-h-[120px] overflow-y-auto rounded-xl border border-coal-800 bg-coal-900/40">
            <ResultsPanel
              outcome={outcome}
              typeErrors={typeErrors}
              running={running}
              hasRun={status !== "idle"}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
