import Link from "next/link";

import { Badge, type BadgeTone } from "@/components/ui/Badge";
import { buttonClass } from "@/components/ui/Button";
import { Panel } from "@/components/ui/Panel";
import type { GameDefinition, GameStatus } from "@/lib/games/types";

const statusLabelMap: Record<GameStatus, string> = {
  playable: "Playable",
  prototype: "Prototype",
  "coming-soon": "Coming Soon"
};

const statusToneMap: Record<GameStatus, BadgeTone> = {
  playable: "teal",
  prototype: "sand",
  "coming-soon": "black"
};

const statusButtonMap: Record<GameStatus, string> = {
  playable: "Play now",
  prototype: "Open prototype",
  "coming-soon": "View roadmap"
};

export function GameCard({ game }: { game: GameDefinition }) {
  const accentClass = game.accent === "teal" ? "card-accent-teal" : "card-accent-red";

  return (
    <Panel as="article" className={`game-card ${accentClass}`}>
      <header className="game-card-head">
        <Badge tone={statusToneMap[game.status]}>{statusLabelMap[game.status]}</Badge>
        <Badge tone={game.difficulty === "Easy" ? "teal" : "red"}>
          {game.difficulty}
        </Badge>
      </header>

      <h3 className="game-card-title">{game.title}</h3>
      <p className="game-card-tagline">{game.tagline}</p>

      <ul className="game-card-controls">
        {game.controls.map((control) => (
          <li key={control}>{control}</li>
        ))}
      </ul>

      <Link href={`/games/${game.slug}`} className={buttonClass("outline")}>
        {statusButtonMap[game.status]}
      </Link>
    </Panel>
  );
}
