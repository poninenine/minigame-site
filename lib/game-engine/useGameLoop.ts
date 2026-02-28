"use client";

import { useEffect, useRef } from "react";

type GameLoopCallback = (deltaMs: number) => void;

export function useGameLoop(callback: GameLoopCallback, active = true): void {
  const animationFrameRef = useRef<number | null>(null);
  const previousTimeRef = useRef<number | null>(null);

  useEffect(() => {
    if (!active) {
      if (animationFrameRef.current !== null) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      previousTimeRef.current = null;
      return;
    }

    const frame = (time: number) => {
      const previous = previousTimeRef.current ?? time;
      const delta = time - previous;
      previousTimeRef.current = time;
      callback(delta);
      animationFrameRef.current = requestAnimationFrame(frame);
    };

    animationFrameRef.current = requestAnimationFrame(frame);

    return () => {
      if (animationFrameRef.current !== null) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      previousTimeRef.current = null;
    };
  }, [active, callback]);
}
