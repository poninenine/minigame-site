export type GameDifficulty = "Easy" | "Medium" | "Hard";

export type GameStatus = "playable" | "prototype" | "coming-soon";

export interface GameDefinition {
  title: string;
  slug: string;
  tagline: string;
  difficulty: GameDifficulty;
  status: GameStatus;
  controls: string[];
  isFeatured: boolean;
  accent: "teal" | "red";
  notes?: string;
}
