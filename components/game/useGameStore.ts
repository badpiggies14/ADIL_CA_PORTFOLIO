"use client";

import { create } from "zustand";
import { playCoinSound, playDeathSound, playJumpSound, playPowerSound } from "./sounds";

export type GamePhase = "idle" | "playing" | "dead";
export type Lane = -1 | 0 | 1;

type ObstacleKind = "WALL_GAP" | "LOW_BAR" | "SIDE_WALL_L" | "SIDE_WALL_R" | "ZIGZAG";

export type RunnerObstacle = {
  id: number;
  kind: ObstacleKind;
  z: number;
  lane: Lane;
};

type GameState = {
  phase: GamePhase;
  score: number;
  speed: number;
  lane: Lane;
  isJumping: boolean;
  isSliding: boolean;
  highScore: number;
  deathBurst: number;
  coinBurst: number;
  scoreMultiplier: number;
  superUntil: number;
  obstacles: RunnerObstacle[];
  startGame: () => void;
  restartGame: () => void;
  moveLeft: () => void;
  moveRight: () => void;
  jump: () => void;
  slide: () => void;
  tick: (delta: number) => void;
  addScore: (amount: number) => void;
  activateSuper: () => void;
  spawnObstacle: (obstacle: RunnerObstacle) => void;
  updateObstacles: (obstacles: RunnerObstacle[]) => void;
  die: () => void;
  loadHighScore: () => void;
};

const INITIAL_SPEED = 8;
const MAX_SPEED = 24;

function readHighScore() {
  if (typeof window === "undefined") return 0;
  try {
    return Number(localStorage.getItem("neon_runner_high_score") || 0);
  } catch {
    return 0;
  }
}

function writeHighScore(score: number) {
  try {
    localStorage.setItem("neon_runner_high_score", String(score));
  } catch {
    // High score persistence is a bonus, not a blocker.
  }
}

export const useGameStore = create<GameState>((set, get) => ({
  phase: "idle",
  score: 0,
  speed: INITIAL_SPEED,
  lane: 0,
  isJumping: false,
  isSliding: false,
  highScore: 0,
  deathBurst: 0,
  coinBurst: 0,
  scoreMultiplier: 1,
  superUntil: 0,
  obstacles: [],
  loadHighScore: () => set({ highScore: readHighScore() }),
  startGame: () =>
    set({
      phase: "playing",
      score: 0,
      speed: INITIAL_SPEED,
      lane: 0,
      isJumping: false,
      isSliding: false,
      scoreMultiplier: 1,
      superUntil: 0,
      obstacles: [],
    }),
  restartGame: () => get().startGame(),
  moveLeft: () => {
    if (get().phase !== "playing") return;
    set((state) => ({ lane: Math.max(-1, state.lane - 1) as Lane }));
  },
  moveRight: () => {
    if (get().phase !== "playing") return;
    set((state) => ({ lane: Math.min(1, state.lane + 1) as Lane }));
  },
  jump: () => {
    if (get().phase !== "playing" || get().isJumping || get().isSliding) return;
    playJumpSound();
    set({ isJumping: true });
    window.setTimeout(() => set({ isJumping: false }), 720);
  },
  slide: () => {
    if (get().phase !== "playing" || get().isSliding || get().isJumping) return;
    set({ isSliding: true });
    window.setTimeout(() => set({ isSliding: false }), 600);
  },
  tick: (delta: number) => {
    if (get().phase !== "playing") return;
    set((state) => {
      const isSuper = state.superUntil > performance.now();
      const multiplier = isSuper ? 2 : 1;
      const nextScore = state.score + delta * 100 * multiplier;
      const nextSpeed = Math.min(MAX_SPEED, INITIAL_SPEED + Math.floor(nextScore / 1000) * 0.5);
      return {
        score: nextScore,
        speed: nextSpeed,
        scoreMultiplier: multiplier,
      };
    });
  },
  addScore: (amount) => {
    playCoinSound();
    set((state) => ({
      score: state.score + amount * state.scoreMultiplier,
      coinBurst: state.coinBurst + 1,
    }));
  },
  activateSuper: () => {
    playPowerSound();
    set({ superUntil: performance.now() + 8000, scoreMultiplier: 2 });
  },
  spawnObstacle: (obstacle) => set((state) => ({ obstacles: [...state.obstacles, obstacle] })),
  updateObstacles: (obstacles) => set({ obstacles }),
  die: () => {
    const { score, highScore, phase, deathBurst } = get();
    if (phase === "dead") return;
    playDeathSound();
    const finalScore = Math.floor(score);
    const best = Math.max(highScore, finalScore);
    writeHighScore(best);
    set({
      phase: "dead",
      highScore: best,
      deathBurst: deathBurst + 1,
      speed: INITIAL_SPEED,
    });
  },
}));

export const laneToX = (lane: Lane) => lane * 1.55;
export const MAX_SPEED_LEVEL = MAX_SPEED;
export const INITIAL_SPEED_LEVEL = INITIAL_SPEED;
