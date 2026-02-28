const SCORE_PREFIX = "punk-arcade-score:";

export function getStoredHighScore(gameSlug: string): number {
  if (typeof window === "undefined") {
    return 0;
  }

  const key = `${SCORE_PREFIX}${gameSlug}`;
  const value = window.localStorage.getItem(key);
  const parsed = Number.parseInt(value ?? "0", 10);

  return Number.isFinite(parsed) ? parsed : 0;
}

export function setStoredHighScore(gameSlug: string, score: number): void {
  if (typeof window === "undefined") {
    return;
  }

  const key = `${SCORE_PREFIX}${gameSlug}`;
  window.localStorage.setItem(key, String(score));
}
