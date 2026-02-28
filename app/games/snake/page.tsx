"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";

import { GameShell } from "@/components/game/GameShell";
import { buttonClass } from "@/components/ui/Button";
import { useGameLoop } from "@/lib/game-engine/useGameLoop";
import { useKeyboard } from "@/lib/game-engine/useKeyboard";
import { getStoredHighScore, setStoredHighScore } from "@/lib/game-engine/storage";

type Direction = "up" | "down" | "left" | "right";

type Position = {
  x: number;
  y: number;
};

type SnakeState = {
  snake: Position[];
  direction: Direction;
  food: Position;
  score: number;
  highScore: number;
  isGameOver: boolean;
};

const GRID_SIZE = 16;
const GRID_TOTAL = GRID_SIZE * GRID_SIZE;
const STEP_MS = 120;

const DIRECTION_VECTORS: Record<Direction, Position> = {
  up: { x: 0, y: -1 },
  down: { x: 0, y: 1 },
  left: { x: -1, y: 0 },
  right: { x: 1, y: 0 }
};

function isSameCell(a: Position, b: Position): boolean {
  return a.x === b.x && a.y === b.y;
}

function isOppositeDirection(current: Direction, incoming: Direction): boolean {
  return (
    (current === "up" && incoming === "down") ||
    (current === "down" && incoming === "up") ||
    (current === "left" && incoming === "right") ||
    (current === "right" && incoming === "left")
  );
}

function nextHead(head: Position, direction: Direction): Position {
  const vector = DIRECTION_VECTORS[direction];
  return {
    x: head.x + vector.x,
    y: head.y + vector.y
  };
}

function getRandomFood(snake: Position[]): Position {
  if (snake.length >= GRID_TOTAL) {
    return { x: 0, y: 0 };
  }

  while (true) {
    const candidate = {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE)
    };

    const blocked = snake.some((segment) => isSameCell(segment, candidate));
    if (!blocked) {
      return candidate;
    }
  }
}

function createInitialState(highScore = 0): SnakeState {
  const initialSnake: Position[] = [
    { x: 7, y: 8 },
    { x: 6, y: 8 },
    { x: 5, y: 8 }
  ];

  return {
    snake: initialSnake,
    direction: "right",
    food: getRandomFood(initialSnake),
    score: 0,
    highScore,
    isGameOver: false
  };
}

function directionFromKey(key: string): Direction | null {
  switch (key) {
    case "ArrowUp":
    case "arrowup":
    case "Up":
    case "w":
    case "W":
    case "KeyW":
      return "up";
    case "ArrowDown":
    case "arrowdown":
    case "Down":
    case "s":
    case "S":
    case "KeyS":
      return "down";
    case "ArrowLeft":
    case "arrowleft":
    case "Left":
    case "a":
    case "A":
    case "KeyA":
      return "left";
    case "ArrowRight":
    case "arrowright":
    case "Right":
    case "d":
    case "D":
    case "KeyD":
      return "right";
    default:
      return null;
  }
}

export default function SnakePage() {
  const [state, setState] = useState<SnakeState>(() =>
    createInitialState(getStoredHighScore("snake"))
  );

  const stateRef = useRef(state);
  const directionRef = useRef<Direction>("right");
  const queuedDirectionRef = useRef<Direction | null>(null);
  const accumulatedTimeRef = useRef(0);

  useEffect(() => {
    stateRef.current = state;
    directionRef.current = state.direction;
  }, [state]);

  useEffect(() => {
    setStoredHighScore("snake", state.highScore);
  }, [state.highScore]);

  const queueDirection = useCallback((next: Direction) => {
    if (stateRef.current.isGameOver) {
      return;
    }

    const current = queuedDirectionRef.current ?? directionRef.current;
    if (isOppositeDirection(current, next)) {
      return;
    }
    queuedDirectionRef.current = next;
  }, []);

  const stepSnake = useCallback(() => {
    setState((previous) => {
      if (previous.isGameOver) {
        return previous;
      }

      const queued = queuedDirectionRef.current;
      const nextDirection =
        queued && !isOppositeDirection(previous.direction, queued)
          ? queued
          : previous.direction;
      queuedDirectionRef.current = null;
      directionRef.current = nextDirection;

      const next = nextHead(previous.snake[0], nextDirection);
      const hitWall =
        next.x < 0 || next.y < 0 || next.x >= GRID_SIZE || next.y >= GRID_SIZE;

      const ateFood = isSameCell(next, previous.food);
      const tailSafeSnake = ateFood
        ? previous.snake
        : previous.snake.slice(0, previous.snake.length - 1);
      const hitSelf = tailSafeSnake.some((segment) => isSameCell(segment, next));

      if (hitWall || hitSelf) {
        return {
          ...previous,
          direction: nextDirection,
          isGameOver: true
        };
      }

      const grownSnake = [next, ...previous.snake];
      if (!ateFood) {
        grownSnake.pop();
      }

      const nextScore = ateFood ? previous.score + 10 : previous.score;
      const nextHighScore =
        nextScore > previous.highScore ? nextScore : previous.highScore;

      return {
        snake: grownSnake,
        direction: nextDirection,
        food: ateFood ? getRandomFood(grownSnake) : previous.food,
        score: nextScore,
        highScore: nextHighScore,
        isGameOver: false
      };
    });
  }, []);

  const gameLoop = useCallback(
    (delta: number) => {
      if (stateRef.current.isGameOver) {
        return;
      }

      accumulatedTimeRef.current += delta;
      while (accumulatedTimeRef.current >= STEP_MS) {
        stepSnake();
        accumulatedTimeRef.current -= STEP_MS;
      }
    },
    [stepSnake]
  );

  useGameLoop(gameLoop, true);

  const onKeyDown = useCallback(
    (event: KeyboardEvent) => {
      const direction = directionFromKey(event.key) ?? directionFromKey(event.code);
      if (!direction) {
        return;
      }
      event.preventDefault();
      queueDirection(direction);
    },
    [queueDirection]
  );

  useKeyboard(onKeyDown);

  const resetGame = () => {
    queuedDirectionRef.current = null;
    accumulatedTimeRef.current = 0;
    directionRef.current = "right";
    setState(createInitialState(stateRef.current.highScore));
  };

  const head = state.snake[0];
  const headIndex = head.y * GRID_SIZE + head.x;
  const foodIndex = state.food.y * GRID_SIZE + state.food.x;

  const snakeCells = useMemo(() => {
    return new Set(state.snake.map((segment) => segment.y * GRID_SIZE + segment.x));
  }, [state.snake]);

  const statusText = state.isGameOver
    ? "Game over. Hit restart to play again."
    : "Live run in progress.";

  return (
    <GameShell
      title="Snake"
      tagline="Move fast, stay sharp, and never cross your own trail."
      statusLabel="Playable"
      controls={[
        "Arrow keys or WASD to steer.",
        "Reverse direction is blocked to keep movement valid.",
        "On touch devices, use the on-screen D-pad."
      ]}
    >
      <div className="snake-root">
        <p className="snake-status" aria-live="polite">
          {statusText}
        </p>

        <section className="snake-scoreboard" aria-label="Snake scores">
          <p>Score: {state.score}</p>
          <p suppressHydrationWarning>High Score: {state.highScore}</p>
          <p>Speed: {Math.round(1000 / STEP_MS)} ticks/s</p>
        </section>

        <div className="snake-board-wrap">
          <div className="snake-grid" role="img" aria-label="Snake board">
            {Array.from({ length: GRID_TOTAL }, (_, index) => {
              const isHead = index === headIndex;
              const isFood = index === foodIndex;
              const isBody = !isHead && snakeCells.has(index);

              const classes = [
                "snake-cell",
                isBody ? "is-body" : "",
                isHead ? "is-head" : "",
                isFood ? "is-food" : ""
              ]
                .filter(Boolean)
                .join(" ");

              return <span key={index} className={classes} />;
            })}
          </div>
        </div>

        <div className="snake-dpad" aria-label="Touch controls">
          <button
            type="button"
            className={`${buttonClass("outline")} snake-dpad-up`}
            onClick={() => queueDirection("up")}
          >
            Up
          </button>
          <button
            type="button"
            className={`${buttonClass("outline")} snake-dpad-left`}
            onClick={() => queueDirection("left")}
          >
            Left
          </button>
          <button
            type="button"
            className={`${buttonClass("outline")} snake-dpad-right`}
            onClick={() => queueDirection("right")}
          >
            Right
          </button>
          <button
            type="button"
            className={`${buttonClass("outline")} snake-dpad-down`}
            onClick={() => queueDirection("down")}
          >
            Down
          </button>
        </div>

        <div className="snake-actions">
          <button type="button" className={buttonClass("solid")} onClick={resetGame}>
            Restart
          </button>
          <Link href="/" className={buttonClass("outline")}>
            Back to Gallery
          </Link>
        </div>
      </div>
    </GameShell>
  );
}
