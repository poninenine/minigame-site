import { GameGallery } from "@/components/layout/GameGallery";
import { HeroIntro } from "@/components/layout/HeroIntro";
import { RetroBackground } from "@/components/ui/RetroBackground";

export default function HomePage() {
  return (
    <main className="page">
      <RetroBackground />
      <div className="page-shell">
        <HeroIntro />
        <GameGallery />
      </div>
    </main>
  );
}
