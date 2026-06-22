"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Header } from "@/components/Header";
import { StreakBadge } from "@/components/StreakBadge";
import {
  difficultyTracks,
  topicTracks,
  topicLabel,
  type Track,
} from "@/lib/tracks";
import {
  displayedStreak,
  isCompleted,
  loadProgress,
  type Progress,
} from "@/lib/progress";

function trackProgress(track: Track, progress: Progress) {
  const done = track.challenges.filter((c) => isCompleted(progress, c.id)).length;
  return { done, total: track.challenges.length };
}

function ProgressBar({ done, total }: { done: number; total: number }) {
  const pct = total === 0 ? 0 : Math.round((done / total) * 100);
  return (
    <div className="mt-3">
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-coal-800">
        <div
          className="h-full rounded-full bg-gradient-to-r from-ember-500 to-forge transition-all"
          style={{ width: `${pct}%` }}
        />
      </div>
      <p className="mt-1.5 text-xs text-ash-400">
        {done} / {total} solved
      </p>
    </div>
  );
}

function DifficultyCard({ track, progress }: { track: Track; progress: Progress }) {
  const { done, total } = trackProgress(track, progress);
  return (
    <Link
      href={`/practice/${track.id}`}
      className="group rounded-xl border border-coal-800 bg-coal-900/60 p-5 transition hover:border-ember-500/50 hover:bg-coal-850"
    >
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-ash-300">{track.label}</h3>
        {done === total && total > 0 && (
          <span className="text-sm text-spark-green">✓ done</span>
        )}
      </div>
      <p className="mt-1 text-sm text-ash-400">{track.description}</p>
      <ProgressBar done={done} total={total} />
    </Link>
  );
}

function TopicChip({ track, progress }: { track: Track; progress: Progress }) {
  const { done, total } = trackProgress(track, progress);
  return (
    <Link
      href={`/practice/${track.id}`}
      className="flex items-center gap-2 rounded-full border border-coal-700 bg-coal-850 px-3.5 py-1.5 text-sm text-ash-300 transition hover:border-ember-500/50 hover:text-ember-300"
    >
      <span>{track.label}</span>
      <span className="text-xs text-ash-400">
        {done}/{total}
      </span>
    </Link>
  );
}

export default function HomePage() {
  const [progress, setProgress] = useState<Progress | null>(null);

  // localStorage is only available in the browser; read after mount.
  useEffect(() => {
    setProgress(loadProgress());
  }, []);

  const diffTracks = difficultyTracks();
  const topics = topicTracks();
  const streak = progress ? displayedStreak(progress) : 0;
  const totalSolved = progress ? Object.keys(progress.completed).length : 0;
  const totalChallenges = diffTracks.reduce((n, t) => n + t.challenges.length, 0);

  return (
    <div className="min-h-full">
      <Header right={<StreakBadge streak={streak} />} />

      <main className="mx-auto max-w-6xl px-5 py-10">
        <section className="max-w-2xl">
          <h1 className="text-3xl font-bold tracking-tight text-ash-300 sm:text-4xl">
            Keep your hands sharp.
          </h1>
          <p className="mt-3 text-base text-ash-400">
            You let AI write the code all day. Spend{" "}
            <span className="text-ember-300">ten minutes</span> writing some
            yourself. Real TypeScript: implement it, debug it, fix the types — by
            hand. Your progress and streak live in this browser, so tomorrow picks
            up where you left off.
          </p>
          <p className="mt-2 text-sm text-ash-400">
            {totalSolved > 0
              ? `${totalSolved} of ${totalChallenges} challenges solved so far.`
              : `${totalChallenges} challenges and counting.`}
          </p>
        </section>

        <section className="mt-10">
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-ash-400">
            Pick a level
          </h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {progress &&
              diffTracks.map((track) => (
                <DifficultyCard key={track.id} track={track} progress={progress} />
              ))}
          </div>
        </section>

        <section className="mt-10">
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-ash-400">
            …or pick a topic
          </h2>
          <div className="flex flex-wrap gap-2.5">
            {progress &&
              topics.map((track) => (
                <TopicChip key={track.id} track={track} progress={progress} />
              ))}
          </div>
        </section>
      </main>

      <footer className="mx-auto max-w-6xl px-5 pb-10 pt-6 text-xs text-ash-400">
        TypeForge · runs entirely in your browser · no account, no tracking ·{" "}
        <span title={topicLabel("data-structures")}>built for daily practice</span>
      </footer>
    </div>
  );
}
