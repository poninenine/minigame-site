"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

import { GameShell } from "@/components/game/GameShell";
import { buttonClass } from "@/components/ui/Button";

type Mark = "X" | "O";
type Cell = Mark | null;
type RoundResult = Mark | "draw" | null;

type Scoreboard = {
  X: number;
  O: number;
  draws: number;
};

const WINNING_LINES: number[][] = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6]
];

function createEmptyBoard(): Cell[] {
  return Array.from({ length: 9 }, () => null);
}

function getWinner(board: Cell[]): { winner: Mark; line: number[] } | null {
  for (const line of WINNING_LINES) {
    const [a, b, c] = line;
    if (board[a] && board[a] === board[b] && board[b] === board[c]) {
      return { winner: board[a], line };
    }
  }

  return null;
}

export default function TicTacToePage() {
  const [board, setBoard] = useState<Cell[]>(() => createEmptyBoard());
  const [currentPlayer, setCurrentPlayer] = useState<Mark>("X");
  const [nextStarter, setNextStarter] = useState<Mark>("X");
  const [roundResult, setRoundResult] = useState<RoundResult>(null);
  const [winningLine, setWinningLine] = useState<number[] | null>(null);
  const [scores, setScores] = useState<Scoreboard>({ X: 0, O: 0, draws: 0 });

  const statusLabel = useMemo(() => {
    if (roundResult === "draw") {
      return "Round ended in a draw.";
    }

    if (roundResult) {
      return `${roundResult} wins this round.`;
    }

    return `Current turn: ${currentPlayer}`;
  }, [currentPlayer, roundResult]);

  const handleCellSelect = (index: number) => {
    if (board[index] !== null || roundResult !== null) {
      return;
    }

    const nextBoard = [...board];
    nextBoard[index] = currentPlayer;

    const winnerResult = getWinner(nextBoard);
    const isDraw = winnerResult === null && nextBoard.every((cell) => cell !== null);

    setBoard(nextBoard);

    if (winnerResult) {
      setRoundResult(winnerResult.winner);
      setWinningLine(winnerResult.line);
      setScores((prev) => ({
        ...prev,
        [winnerResult.winner]: prev[winnerResult.winner] + 1
      }));
      return;
    }

    if (isDraw) {
      setRoundResult("draw");
      setScores((prev) => ({
        ...prev,
        draws: prev.draws + 1
      }));
      return;
    }

    setCurrentPlayer((prev) => (prev === "X" ? "O" : "X"));
  };

  const startNextRound = () => {
    const starter = nextStarter;
    setBoard(createEmptyBoard());
    setRoundResult(null);
    setWinningLine(null);
    setCurrentPlayer(starter);
    setNextStarter((prev) => (prev === "X" ? "O" : "X"));
  };

  const resetMatch = () => {
    setBoard(createEmptyBoard());
    setRoundResult(null);
    setWinningLine(null);
    setCurrentPlayer("X");
    setNextStarter("X");
    setScores({ X: 0, O: 0, draws: 0 });
  };

  return (
    <GameShell
      title="Tic-Tac-Toe"
      tagline="Two-player local classic with fast rounds and loud visuals."
      statusLabel="Playable"
      controls={[
        "Tap or click any empty square to place your mark.",
        "First to align three marks wins.",
        "Use New Round to keep the same match score."
      ]}
    >
      <div className="ttt-root">
        <p className="ttt-status" aria-live="polite">
          {statusLabel}
        </p>

        <section className="ttt-scoreboard" aria-label="Scoreboard">
          <p>X Wins: {scores.X}</p>
          <p>O Wins: {scores.O}</p>
          <p>Draws: {scores.draws}</p>
        </section>

        <div className="ttt-grid" role="grid" aria-label="Tic-Tac-Toe board">
          {board.map((cell, index) => {
            const isWinningCell = winningLine?.includes(index) ?? false;
            const pressed = cell !== null;

            return (
              <button
                key={index}
                type="button"
                aria-label={`Cell ${index + 1}${cell ? `: ${cell}` : ""}`}
                className={`ttt-cell ${isWinningCell ? "is-winning" : ""}`}
                onClick={() => handleCellSelect(index)}
                disabled={pressed || roundResult !== null}
              >
                {cell ?? ""}
              </button>
            );
          })}
        </div>

        <div className="ttt-actions">
          <button type="button" className={buttonClass("solid")} onClick={startNextRound}>
            New Round
          </button>
          <button type="button" className={buttonClass("outline")} onClick={resetMatch}>
            Reset Match
          </button>
          <Link href="/" className={buttonClass("outline")}>
            Back to Gallery
          </Link>
        </div>
      </div>
    </GameShell>
  );
}
