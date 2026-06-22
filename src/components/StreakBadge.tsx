/** Small flame badge showing the current daily streak. */
export function StreakBadge({ streak }: { streak: number }) {
  const active = streak > 0;
  return (
    <div
      className={`flex items-center gap-1.5 rounded-full border px-3 py-1 text-sm font-medium ${
        active
          ? "border-ember-500/40 bg-ember-500/10 text-ember-300"
          : "border-coal-700 bg-coal-850 text-ash-400"
      }`}
      title={active ? `${streak}-day streak — come back tomorrow to keep it!` : "Solve one challenge to start a streak"}
    >
      <span aria-hidden="true">{active ? "🔥" : "·"}</span>
      <span>
        {streak} day{streak === 1 ? "" : "s"}
      </span>
    </div>
  );
}
