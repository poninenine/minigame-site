import { GameCard } from "@/components/ui/GameCard";
import { games } from "@/lib/games/catalog";

export function GameGallery() {
  const featured = games.filter((game) => game.isFeatured);
  const remaining = games.filter((game) => !game.isFeatured);
  const orderedGames = [...featured, ...remaining];

  return (
    <section id="game-gallery" className="gallery-section" aria-labelledby="gallery-title">
      <header className="gallery-head">
        <p className="section-eyebrow">Game Vault</p>
        <h2 id="gallery-title" className="section-title">
          Classic Starts, Loud Style
        </h2>
      </header>

      <div className="game-grid">
        {orderedGames.map((game) => (
          <GameCard key={game.slug} game={game} />
        ))}
      </div>
    </section>
  );
}
