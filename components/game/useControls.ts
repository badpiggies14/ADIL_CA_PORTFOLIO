"use client";

import { useCallback, useEffect, useRef } from "react";
import { useGameStore } from "./useGameStore";

const SWIPE_THRESHOLD = 34;

export function useControls() {
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const phase = useGameStore((state) => state.phase);
  const startGame = useGameStore((state) => state.startGame);
  const restartGame = useGameStore((state) => state.restartGame);
  const moveLeft = useGameStore((state) => state.moveLeft);
  const moveRight = useGameStore((state) => state.moveRight);
  const jump = useGameStore((state) => state.jump);
  const slide = useGameStore((state) => state.slide);

  const startOrRestart = useCallback(() => {
    if (phase === "dead") restartGame();
    else if (phase === "idle") startGame();
  }, [phase, restartGame, startGame]);

  const action = useCallback(
    (type: "left" | "right" | "jump" | "slide") => {
      if (phase !== "playing") {
        startOrRestart();
        return;
      }
      if (type === "left") moveLeft();
      if (type === "right") moveRight();
      if (type === "jump") jump();
      if (type === "slide") slide();
    },
    [jump, moveLeft, moveRight, phase, slide, startOrRestart],
  );

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const key = event.key.toLowerCase();
      if ([" ", "arrowup", "arrowdown", "arrowleft", "arrowright", "w", "a", "s", "d"].includes(key)) {
        event.preventDefault();
      }
      if (key === " " && phase !== "playing") startOrRestart();
      if (key === "arrowup" || key === "w" || key === " ") action("jump");
      if (key === "arrowdown" || key === "s") action("slide");
      if (key === "arrowleft" || key === "a") action("left");
      if (key === "arrowright" || key === "d") action("right");
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [action, phase, startOrRestart]);

  const onTouchStart = useCallback((event: React.TouchEvent<HTMLElement>) => {
    const touch = event.touches[0];
    touchStart.current = { x: touch.clientX, y: touch.clientY };
  }, []);

  const onTouchEnd = useCallback(
    (event: React.TouchEvent<HTMLElement>) => {
      if (!touchStart.current) return;
      const touch = event.changedTouches[0];
      const dx = touch.clientX - touchStart.current.x;
      const dy = touch.clientY - touchStart.current.y;
      touchStart.current = null;

      if (Math.max(Math.abs(dx), Math.abs(dy)) < SWIPE_THRESHOLD) {
        startOrRestart();
        return;
      }

      if (Math.abs(dx) > Math.abs(dy)) action(dx > 0 ? "right" : "left");
      else action(dy > 0 ? "slide" : "jump");
    },
    [action, startOrRestart],
  );

  return {
    action,
    onTouchStart,
    onTouchEnd,
    startOrRestart,
  };
}
