import { challenges } from "@/challenges";
import {
  DIFFICULTY_LABELS,
  DIFFICULTY_ORDER,
  type Challenge,
  type Difficulty,
} from "@/challenges/types";

/**
 * A track is an ordered path through a subset of the challenge pool. There are
 * two families, both derived from the single `challenges` array:
 *   - difficulty tracks ("difficulty:novice", ...)
 *   - topic tracks ("topic:generics", ...)
 */
export interface Track {
  id: string;
  kind: "difficulty" | "topic";
  label: string;
  description: string;
  challenges: Challenge[];
}

const difficultyRank: Record<Difficulty, number> = {
  novice: 0,
  intermediate: 1,
  advanced: 2,
};

// Track ids avoid colons so they map cleanly to static-export file paths.
function difficultyTrackId(d: Difficulty): string {
  return `difficulty-${d}`;
}

function topicTrackId(topic: string): string {
  return `topic-${topic}`;
}

const DIFFICULTY_DESCRIPTIONS: Record<Difficulty, string> = {
  novice: "Fundamentals: arrays, strings, loops, and basic types.",
  intermediate: "Generics, async/await, narrowing, and real-world bugs.",
  advanced: "Mapped types, closures, data structures, and concurrency.",
};

/** All difficulty tracks, in tier order. */
export function difficultyTracks(): Track[] {
  return DIFFICULTY_ORDER.map((d) => ({
    id: difficultyTrackId(d),
    kind: "difficulty" as const,
    label: DIFFICULTY_LABELS[d],
    description: DIFFICULTY_DESCRIPTIONS[d],
    challenges: challenges.filter((c) => c.difficulty === d),
  }));
}

/** All topic tracks, sorted by topic name. Challenges ordered easiest-first. */
export function topicTracks(): Track[] {
  const topics = new Set<string>();
  for (const c of challenges) c.topics.forEach((t) => topics.add(t));

  return [...topics]
    .sort()
    .map((topic) => {
      const inTopic = challenges
        .filter((c) => c.topics.includes(topic))
        .sort((a, b) => difficultyRank[a.difficulty] - difficultyRank[b.difficulty]);
      return {
        id: topicTrackId(topic),
        kind: "topic" as const,
        label: topicLabel(topic),
        description: `${inTopic.length} challenge${inTopic.length === 1 ? "" : "s"} touching ${topicLabel(topic).toLowerCase()}.`,
        challenges: inTopic,
      };
    })
    .filter((t) => t.challenges.length > 0);
}

export function getTrack(trackId: string): Track | undefined {
  return [...difficultyTracks(), ...topicTracks()].find((t) => t.id === trackId);
}

/** Pretty label for a topic slug, e.g. "data-structures" -> "Data Structures". */
export function topicLabel(topic: string): string {
  return topic
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}
