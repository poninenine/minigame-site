"use client";

import { useEffect } from "react";

type KeyboardHandler = (event: KeyboardEvent) => void;

export function useKeyboard(
  onKeyDown: KeyboardHandler,
  onKeyUp?: KeyboardHandler
): void {
  useEffect(() => {
    window.addEventListener("keydown", onKeyDown);

    if (onKeyUp) {
      window.addEventListener("keyup", onKeyUp);
    }

    return () => {
      window.removeEventListener("keydown", onKeyDown);

      if (onKeyUp) {
        window.removeEventListener("keyup", onKeyUp);
      }
    };
  }, [onKeyDown, onKeyUp]);
}
