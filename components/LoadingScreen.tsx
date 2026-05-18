"use client";

import { useCallback, useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface LoadingScreenProps {
  onComplete: () => void;
}

const LETTERS = ["A", "D", "I", "L", " ", "C", "A"];

function markIntroShown() {
  try {
    sessionStorage.setItem("intro_shown", "true");
  } catch {
    // Private browsing or blocked storage should not stop the intro.
  }
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const reducedMotion = useReducedMotion();
  const completedRef = useRef(false);

  const finish = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    markIntroShown();
    onComplete();
  }, [onComplete]);

  useEffect(() => {
    const timer = window.setTimeout(finish, reducedMotion ? 650 : 1900);
    return () => window.clearTimeout(timer);
  }, [finish, reducedMotion]);

  return (
    <motion.div
      className="fixed inset-0 z-[120] grid place-items-center overflow-hidden bg-[#0A0A0B]"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      role="status"
      aria-label="Loading Adil CA portfolio"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_50%_50%,rgba(200,240,77,0.08),transparent_62%)]" />
      <motion.div
        className="absolute h-[360px] w-[360px] rounded-full opacity-70 blur-3xl"
        initial={false}
        animate={reducedMotion ? { opacity: 0.35 } : { scale: [0.92, 1.08, 0.96], opacity: [0.3, 0.75, 0.35] }}
        transition={{ duration: 1.8, ease: "easeInOut" }}
        style={{ background: "rgba(200,240,77,0.08)" }}
      />

      <div className="relative flex flex-col items-center">
        <motion.div
          className="relative grid h-24 w-24 place-items-center rounded-full border border-accent-border bg-bg-glass backdrop-blur-sm"
          initial={reducedMotion ? false : { opacity: 0, scale: 0.86 }}
          animate={reducedMotion ? undefined : { opacity: 1, scale: 1 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.span
            className="absolute inset-[-1px] rounded-full"
            style={{
              background: "conic-gradient(from 0deg, transparent 0deg, rgba(200,240,77,0) 210deg, #C8F04D 300deg, transparent 360deg)",
              mask: "radial-gradient(farthest-side, transparent calc(100% - 2px), black calc(100% - 2px))",
              WebkitMask: "radial-gradient(farthest-side, transparent calc(100% - 2px), black calc(100% - 2px))",
            }}
            animate={reducedMotion ? undefined : { rotate: 360 }}
            transition={{ duration: 1.25, ease: "linear", repeat: Infinity }}
          />
          <motion.span
            className="font-display text-2xl font-bold tracking-[-0.02em] text-accent"
            animate={reducedMotion ? undefined : { textShadow: ["0 0 0 rgba(200,240,77,0)", "0 0 18px rgba(200,240,77,0.65)", "0 0 0 rgba(200,240,77,0)"] }}
            transition={{ duration: 1.4, ease: "easeInOut" }}
          >
            AC
          </motion.span>
        </motion.div>

        <div className="mt-8 flex items-center justify-center gap-[0.18em] font-display text-[34px] font-bold tracking-[0.16em] text-text-primary sm:text-[42px]">
          {LETTERS.map((letter, index) => (
            <motion.span
              key={`${letter}-${index}`}
              className={letter === " " ? "w-4" : "inline-block"}
              initial={reducedMotion ? false : { opacity: 0, y: 18, filter: "blur(8px)" }}
              animate={reducedMotion ? undefined : { opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.45, delay: 0.18 + index * 0.055, ease: [0.22, 1, 0.36, 1] }}
            >
              {letter}
            </motion.span>
          ))}
        </div>

        <motion.div
          className="mt-5 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-text-muted"
          initial={reducedMotion ? false : { opacity: 0, y: 10 }}
          animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.55 }}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_14px_rgba(200,240,77,0.8)]" />
          Portfolio loading
        </motion.div>
      </div>
      <span className="sr-only">Loading portfolio</span>
    </motion.div>
  );
}
