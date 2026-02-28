import Link from "next/link";

import { buttonClass } from "@/components/ui/Button";

export function HeroIntro() {
  return (
    <section className="hero-intro" aria-labelledby="hero-title">
      <p className="hero-kicker">Raw fun. Fast loops. Handmade glitches.</p>
      <h1 id="hero-title" className="hero-title">
        Neon Riot Arcade
      </h1>
      <p className="hero-copy">
        This is a tiny punk-flavored corner of the web where I ship small games as
        they are built. No bloat, no waiting room, just playable experiments.
      </p>

      <div className="hero-actions">
        <Link href="#game-gallery" className={buttonClass("solid")}>
          Enter Arcade
        </Link>
        <Link href="/games/tic-tac-toe" className={buttonClass("outline")}>
          Start With Tic-Tac-Toe
        </Link>
      </div>
    </section>
  );
}
