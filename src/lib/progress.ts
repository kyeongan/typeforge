"use client";

/**
 * Browser-local progress. No backend, no account — everything lives in
 * localStorage so returning tomorrow resumes your streak and your drafts.
 */

const STORAGE_KEY = "typeforge.progress.v1";

interface CompletionRecord {
  attempts: number;
  completedAt: string; // ISO timestamp
}

export interface Streak {
  current: number;
  longest: number;
  lastActiveDate: string | null; // YYYY-MM-DD (local)
}

export interface Progress {
  version: 1;
  completed: Record<string, CompletionRecord>;
  /** In-progress code per challenge id, so a half-finished task resumes later. */
  drafts: Record<string, string>;
  /** Total attempts per challenge (whether or not it was completed). */
  attempts: Record<string, number>;
  streak: Streak;
  /** Current index reached within each track id. */
  trackPositions: Record<string, number>;
}

function emptyProgress(): Progress {
  return {
    version: 1,
    completed: {},
    drafts: {},
    attempts: {},
    streak: { current: 0, longest: 0, lastActiveDate: null },
    trackPositions: {},
  };
}

/** Local calendar date as YYYY-MM-DD (not UTC), so "today" matches the user. */
function localDateKey(d: Date = new Date()): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

/** Whole-day difference between two YYYY-MM-DD keys (b - a). */
function dayDiff(a: string, b: string): number {
  const da = new Date(a + "T00:00:00");
  const db = new Date(b + "T00:00:00");
  return Math.round((db.getTime() - da.getTime()) / 86_400_000);
}

export function loadProgress(): Progress {
  if (typeof window === "undefined") return emptyProgress();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyProgress();
    const parsed = JSON.parse(raw) as Partial<Progress>;
    return { ...emptyProgress(), ...parsed, version: 1 };
  } catch {
    return emptyProgress();
  }
}

function save(p: Progress) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(p));
  } catch {
    /* quota or privacy mode — ignore, app still works in-session */
  }
}

/**
 * Update the daily streak for activity happening "today". Call this whenever the
 * user completes a challenge. Returns the updated progress.
 */
function touchStreak(p: Progress): Progress {
  const today = localDateKey();
  const last = p.streak.lastActiveDate;
  let current = p.streak.current;

  if (last === today) {
    // already counted today
  } else if (last && dayDiff(last, today) === 1) {
    current += 1; // consecutive day
  } else {
    current = 1; // first ever, or a gap broke the streak
  }

  p.streak = {
    current,
    longest: Math.max(current, p.streak.longest),
    lastActiveDate: today,
  };
  return p;
}

/**
 * If the user opens the app after missing a day, their streak should read as
 * broken. This computes the *displayed* streak without mutating storage.
 */
export function displayedStreak(p: Progress): number {
  const last = p.streak.lastActiveDate;
  if (!last) return 0;
  const gap = dayDiff(last, localDateKey());
  if (gap <= 0) return p.streak.current; // today
  if (gap === 1) return p.streak.current; // yesterday — still alive, act today to extend
  return 0; // missed a day
}

export function isCompleted(p: Progress, id: string): boolean {
  return Boolean(p.completed[id]);
}

export function recordAttempt(id: string): Progress {
  const p = loadProgress();
  p.attempts[id] = (p.attempts[id] ?? 0) + 1;
  save(p);
  return p;
}

export function markCompleted(id: string): Progress {
  const p = loadProgress();
  if (!p.completed[id]) {
    p.completed[id] = {
      attempts: p.attempts[id] ?? 1,
      completedAt: new Date().toISOString(),
    };
  }
  touchStreak(p);
  save(p);
  return p;
}

export function saveDraft(id: string, code: string): void {
  const p = loadProgress();
  p.drafts[id] = code;
  save(p);
}

export function getDraft(p: Progress, id: string): string | undefined {
  return p.drafts[id];
}

export function setTrackPosition(trackId: string, index: number): Progress {
  const p = loadProgress();
  p.trackPositions[trackId] = Math.max(p.trackPositions[trackId] ?? 0, index);
  save(p);
  return p;
}

export function resetProgress(): Progress {
  const fresh = emptyProgress();
  save(fresh);
  return fresh;
}
