import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { GameShell } from "@/components/game/GameShell";
import { buttonClass } from "@/components/ui/Button";
import { getGameBySlug } from "@/lib/games/catalog";

type GamePageParams = { slug: string };

type GamePageProps = {
  params: Promise<GamePageParams>;
};

export async function generateMetadata({
  params
}: GamePageProps): Promise<Metadata> {
  const { slug } = await Promise.resolve(params);
  const game = getGameBySlug(slug);

  if (!game) {
    return {
      title: "Game Not Found"
    };
  }

  return {
    title: game.title,
    description: game.tagline
  };
}

export default async function GamePage({
  params
}: GamePageProps) {
  const { slug } = await Promise.resolve(params);
  const game = getGameBySlug(slug);

  if (!game) {
    notFound();
  }

  return (
    <GameShell
      title={game.title}
      tagline={game.tagline}
      controls={game.controls}
      statusLabel={game.status === "prototype" ? "Prototype Bay" : "Roadmap"}
    >
      <div className="prototype-frame">
        <p className="prototype-callout">
          This route is live and styled. Full gameplay logic is the next phase.
        </p>
        <p className="prototype-notes">{game.notes ?? "Gameplay tasks pending."}</p>

        <div className="prototype-actions">
          <Link href="/" className={buttonClass("outline")}>
            Back to Gallery
          </Link>
        </div>
      </div>
    </GameShell>
  );
}
