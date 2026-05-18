"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp } from "lucide-react";
import { NeonRunner } from "./NeonRunner";
import { INITIAL_SPEED_LEVEL, MAX_SPEED_LEVEL, useGameStore } from "./useGameStore";
import { useControls } from "./useControls";

function formatScore(score: number) {
  return Math.floor(score).toLocaleString("en-US");
}

export function GameSection() {
  const phase = useGameStore((state) => state.phase);
  const score = useGameStore((state) => state.score);
  const speed = useGameStore((state) => state.speed);
  const highScore = useGameStore((state) => state.highScore);
  const scoreMultiplier = useGameStore((state) => state.scoreMultiplier);
  const loadHighScore = useGameStore((state) => state.loadHighScore);
  const startGame = useGameStore((state) => state.startGame);
  const restartGame = useGameStore((state) => state.restartGame);
  const { action, onTouchStart, onTouchEnd } = useControls();
  const speedProgress = ((speed - INITIAL_SPEED_LEVEL) / (MAX_SPEED_LEVEL - INITIAL_SPEED_LEVEL)) * 100;

  useEffect(() => {
    loadHighScore();
  }, [loadHighScore]);

  return (
    <section className="px-5 py-24 md:px-8 md:py-32" id="take-a-break">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 max-w-2xl">
          <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.2em] text-text-muted">Take a Break</p>
          <h2 className="font-display text-[36px] font-bold leading-[1.08] text-text-primary md:text-[42px]">
            A game? In a portfolio?
          </h2>
          <p className="mt-5 text-base font-light leading-[1.7] text-text-secondary">
            Yes. Because the best designers think in experiences, not just pixels. Jump in.
          </p>
        </div>

        <div
          className="relative h-[400px] overflow-hidden border border-border bg-[#0A0A0B] md:h-[500px]"
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <NeonRunner />

          <div className="pointer-events-none absolute left-5 top-5 z-10 font-mono text-2xl text-accent drop-shadow-[0_0_12px_rgba(200,240,77,0.55)]">
            {formatScore(score)}
          </div>
          <div className="pointer-events-none absolute right-5 top-5 z-10 text-right font-mono text-[13px] uppercase tracking-[0.12em] text-text-muted">
            Best<br />
            <span className="text-text-primary">{formatScore(highScore)}</span>
          </div>
          <div className="pointer-events-none absolute left-1/2 top-6 z-10 h-1 w-44 -translate-x-1/2 overflow-hidden rounded-full bg-bg-tertiary">
            <div className="h-full bg-accent shadow-[0_0_14px_rgba(200,240,77,0.75)]" style={{ width: `${speedProgress}%` }} />
          </div>
          {scoreMultiplier > 1 ? (
            <div className="pointer-events-none absolute left-5 top-14 z-10 border border-accent-border bg-accent-dim px-3 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
              Super x2
            </div>
          ) : null}

          <AnimatePresence>
            {phase === "idle" ? (
              <motion.div
                className="absolute inset-0 z-20 grid place-items-center bg-[#0A0A0B]/76 px-5 text-center backdrop-blur-sm"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <div>
                  <div className="mx-auto mb-5 grid h-14 w-14 place-items-center rounded-full border border-accent-border bg-accent-dim font-display text-lg font-bold text-accent shadow-[0_0_30px_rgba(200,240,77,0.18)]">
                    AC
                  </div>
                  <h3 className="font-display text-[42px] font-extrabold text-accent drop-shadow-[0_0_18px_rgba(200,240,77,0.45)] md:text-[52px]">
                    NEON RUNNER
                  </h3>
                  <p className="mt-3 text-base font-light text-text-secondary">Survive the corridor. Don&apos;t blink.</p>
                  <button
                    className="mt-8 bg-accent px-7 py-4 font-display text-sm font-bold uppercase tracking-[0.12em] text-bg-primary shadow-[0_0_28px_rgba(200,240,77,0.26)] transition hover:brightness-110"
                    onClick={startGame}
                  >
                    Press Space / Tap to Start
                  </button>
                  <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.18em] text-text-muted">
                    W/Space Jump - S Slide - A/D Change Lane
                  </p>
                </div>
              </motion.div>
            ) : null}

            {phase === "dead" ? (
              <motion.div
                className="absolute inset-0 z-20 grid place-items-center bg-[#0A0A0B]/82 px-5 text-center backdrop-blur-sm"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <motion.div className="pointer-events-none absolute inset-0 bg-white" initial={{ opacity: 0.55 }} animate={{ opacity: 0 }} transition={{ duration: 0.12 }} />
                <div className="relative">
                  <h3 className="font-display text-[40px] font-bold text-[var(--error)] md:text-[52px]">YOU CRASHED</h3>
                  <p className="mt-3 font-display text-[30px] font-semibold text-text-primary">Score: {formatScore(score)}</p>
                  <p className="mt-1 text-base text-text-secondary">Best: {formatScore(highScore)}</p>
                  <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                    <button className="bg-accent px-6 py-4 font-display text-sm font-bold uppercase tracking-[0.12em] text-bg-primary" onClick={restartGame}>
                      Try Again
                    </button>
                    <button
                      className="border border-accent-border px-6 py-4 font-display text-sm font-bold uppercase tracking-[0.12em] text-accent"
                      onClick={() => document.getElementById("process")?.scrollIntoView({ behavior: "smooth" })}
                    >
                      Back to Portfolio
                    </button>
                  </div>
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>

          <div className="absolute bottom-4 left-1/2 z-10 grid -translate-x-1/2 grid-cols-3 gap-2 md:hidden">
            <span />
            <button className="grid h-[52px] w-[52px] place-items-center border border-accent-border bg-accent-dim text-accent" onClick={() => action("jump")} aria-label="Jump">
              <ArrowUp size={20} />
            </button>
            <span />
            <button className="grid h-[52px] w-[52px] place-items-center border border-accent-border bg-accent-dim text-accent" onClick={() => action("left")} aria-label="Move left">
              <ArrowLeft size={20} />
            </button>
            <button className="grid h-[52px] w-[52px] place-items-center border border-accent-border bg-accent-dim text-accent" onClick={() => action("slide")} aria-label="Slide">
              <ArrowDown size={20} />
            </button>
            <button className="grid h-[52px] w-[52px] place-items-center border border-accent-border bg-accent-dim text-accent" onClick={() => action("right")} aria-label="Move right">
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
