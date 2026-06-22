import { Playground } from "@/components/Playground";
import { difficultyTracks, topicTracks } from "@/lib/tracks";

/** Pre-render one static page per track for the static export. */
export function generateStaticParams() {
  return [...difficultyTracks(), ...topicTracks()].map((track) => ({
    trackId: track.id,
  }));
}

export default async function PracticePage({
  params,
}: {
  params: Promise<{ trackId: string }>;
}) {
  const { trackId } = await params;
  return <Playground trackId={trackId} />;
}
