import type { GameDefinition } from "@/lib/games/types";

export const games: GameDefinition[] = [
  {
    title: "Snake",
    slug: "snake",
    tagline: "Thread the maze, eat pixels, avoid your own tail.",
    difficulty: "Easy",
    status: "playable",
    controls: ["Arrow keys or WASD to steer", "Tap controls on mobile"],
    isFeatured: true,
    accent: "teal",
    notes: "Playable now: score tracking, local high score, keyboard and touch input."
  },
  {
    title: "Pong",
    slug: "pong",
    tagline: "Classic duel mode against a stubborn little AI paddle.",
    difficulty: "Medium",
    status: "coming-soon",
    controls: ["W/S or Up/Down to move paddle", "First to 7 points wins"],
    isFeatured: true,
    accent: "red",
    notes: "Ball physics and AI tuning will be wired after Snake."
  },
  {
    title: "Breakout",
    slug: "breakout",
    tagline: "Smash through noisy brick walls one bounce at a time.",
    difficulty: "Medium",
    status: "coming-soon",
    controls: ["Left/Right arrows to move paddle", "Keep the ball alive"],
    isFeatured: false,
    accent: "teal",
    notes: "Brick collision, combo scoring, and life system planned."
  },
  {
    title: "Tic-Tac-Toe",
    slug: "tic-tac-toe",
    tagline: "Fast local matchups with punk-sticker style UI feedback.",
    difficulty: "Easy",
    status: "playable",
    controls: ["Click or tap any empty square", "Three in a row wins"],
    isFeatured: false,
    accent: "red",
    notes: "Playable now: local two-player rounds with score tracking and reset."
  }
];

export function getGameBySlug(slug: string): GameDefinition | undefined {
  return games.find((game) => game.slug === slug);
}
