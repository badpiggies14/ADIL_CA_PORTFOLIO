"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import styles from "./MobileHero.module.css";

const HEADLINE_LINES = ["Design that", "thinks in", "systems."];

const PARTICLES = [
  { left: "12%", top: "18%", duration: "3.8s", delay: "0.1s" },
  { left: "78%", top: "16%", duration: "5.4s", delay: "0.8s" },
  { left: "90%", top: "36%", duration: "4.4s", delay: "1.5s" },
  { left: "18%", top: "42%", duration: "6.2s", delay: "0.4s" },
  { left: "70%", top: "58%", duration: "3.4s", delay: "2.1s" },
  { left: "9%", top: "72%", duration: "5.8s", delay: "1s" },
  { left: "52%", top: "82%", duration: "4.8s", delay: "1.8s" },
  { left: "86%", top: "78%", duration: "6.8s", delay: "0.2s" },
  { left: "34%", top: "20%", duration: "5.2s", delay: "1.1s", tabletOnly: true },
  { left: "60%", top: "30%", duration: "4.2s", delay: "2.4s", tabletOnly: true },
  { left: "28%", top: "66%", duration: "6s", delay: "1.7s", tabletOnly: true },
  { left: "74%", top: "88%", duration: "5s", delay: "0.7s", tabletOnly: true },
];

const STAT_CARDS = [
  {
    label: "Biotech & AI",
    icon: "SC",
    className: "left-[52%] bottom-[190px] md:left-auto md:right-14 md:bottom-[230px]",
    delay: 3.5,
    duration: "4.6s",
    tone: "text-text-secondary",
  },
  {
    label: "4 Products Shipped",
    icon: "04",
    className: "left-5 bottom-[146px] md:left-12 md:bottom-[184px]",
    delay: 3.8,
    duration: "5.4s",
    tone: "text-accent",
  },
  {
    label: "Remote / IST",
    icon: "IN",
    className: `${styles.hideTiny} left-[48%] bottom-[102px] md:left-auto md:right-20 md:bottom-[138px]`,
    delay: 4.1,
    duration: "4.2s",
    tone: "text-text-secondary",
  },
  {
    label: "VenoDesign Founder",
    icon: "VD",
    className: `${styles.hideTiny} left-[18%] bottom-[58px] md:left-[34%] md:bottom-[92px]`,
    delay: 4.4,
    duration: "5.8s",
    tone: "text-text-secondary",
  },
];

function useTypedHeadline(prefersReduced: boolean | null) {
  const [typedLines, setTypedLines] = useState(() => (prefersReduced ? HEADLINE_LINES : ["", "", ""]));
  const [typingDone, setTypingDone] = useState(Boolean(prefersReduced));
  const [showCursor, setShowCursor] = useState(!prefersReduced);

  useEffect(() => {
    if (prefersReduced) return;

    let cancelled = false;
    let timeoutId: number | null = null;
    let lineIndex = 0;
    let charIndex = 0;

    const tick = () => {
      if (cancelled) return;

      const currentLine = HEADLINE_LINES[lineIndex];
      const currentLineIndex = lineIndex;
      charIndex += 1;
      const nextText = currentLine.slice(0, charIndex);
      setTypedLines((current) => {
        const next = [...current];
        next[currentLineIndex] = nextText;
        return next;
      });

      if (charIndex < currentLine.length) {
        timeoutId = window.setTimeout(tick, 45);
        return;
      }

      lineIndex += 1;
      charIndex = 0;

      if (lineIndex < HEADLINE_LINES.length) {
        timeoutId = window.setTimeout(tick, 200);
        return;
      }

      setTypingDone(true);
      timeoutId = window.setTimeout(() => {
        if (!cancelled) setShowCursor(false);
      }, 1500);
    };

    timeoutId = window.setTimeout(tick, 500);

    return () => {
      cancelled = true;
      if (timeoutId !== null) window.clearTimeout(timeoutId);
    };
  }, [prefersReduced]);

  const activeLine = useMemo(() => {
    if (prefersReduced) return HEADLINE_LINES.length - 1;
    const firstIncomplete = typedLines.findIndex((line, index) => line.length < HEADLINE_LINES[index].length);
    return firstIncomplete === -1 ? HEADLINE_LINES.length - 1 : firstIncomplete;
  }, [prefersReduced, typedLines]);

  return {
    activeLine,
    showCursor: prefersReduced ? false : showCursor,
    typedLines: prefersReduced ? HEADLINE_LINES : typedLines,
    typingDone: prefersReduced ? true : typingDone,
  };
}

export default function MobileHero() {
  const prefersReduced = useReducedMotion();
  const { activeLine, showCursor, typedLines, typingDone } = useTypedHeadline(prefersReduced);

  const scrollToProjects = () => {
    document.querySelector("#projects")?.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth" });
  };

  return (
    <section id="home" className="relative min-h-[100dvh] overflow-hidden bg-[#0A0A0B] px-6 py-8 md:px-10">
      <div className="absolute inset-0 overflow-hidden">
        <div className={`${styles.blob} ${styles.blobPrimary} ${prefersReduced ? "" : styles.pulseFast}`} />
        <div className={`${styles.blob} ${styles.blobSecondary} ${prefersReduced ? "" : styles.pulseSlow}`} />
        <div className={`${styles.scanLine} ${prefersReduced ? "" : styles.scanMotion}`} />
        {PARTICLES.map((particle) => (
          <span
            key={`${particle.left}-${particle.top}`}
            className={`${styles.particle} ${prefersReduced ? "" : styles.particleMotion} ${particle.tabletOnly ? "hidden md:block" : ""}`}
            style={{
              animationDelay: particle.delay,
              animationDuration: particle.duration,
              left: particle.left,
              top: particle.top,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 flex min-h-[calc(100dvh-64px)] flex-col justify-center pb-28 pt-20 md:min-h-[calc(100dvh-80px)] md:max-w-3xl md:pb-24 md:pt-24">
        <motion.div
          className="mb-5 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.15em] text-[#4ADDA8]"
          initial={prefersReduced ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.4 }}
        >
          <span className={`${styles.statusDot} ${prefersReduced ? "" : styles.statusPulse}`} />
          Available for projects
        </motion.div>

        <motion.p
          className="mb-4 font-sans text-[13px] font-light text-text-secondary"
          initial={prefersReduced ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.4 }}
        >
          Full Stack Developer & Designer
        </motion.p>

        <motion.h1
          className="font-display text-[clamp(32px,7.2vw,40px)] font-extrabold leading-none text-text-primary md:text-[clamp(42px,7vw,56px)]"
          initial={prefersReduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.35 }}
        >
          {typedLines.map((line, index) => (
            <span key={HEADLINE_LINES[index]} className={index === 2 ? "block text-accent" : "block"}>
              {line}
              {showCursor && activeLine === index ? <span className={`${styles.cursor} ${styles.blink}`}>|</span> : null}
            </span>
          ))}
        </motion.h1>

        <motion.p
          className="mt-6 max-w-[32rem] font-sans text-[15px] font-light leading-[1.7] text-text-secondary md:text-base"
          initial={prefersReduced ? false : { opacity: 0, y: 16 }}
          animate={typingDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.5, delay: prefersReduced ? 0 : 0.1 }}
        >
          Building products for biotech, AI & digital health.
        </motion.p>

        <motion.div
          className="mt-8 flex flex-col gap-3 md:flex-row md:gap-4"
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          animate={typingDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, delay: prefersReduced ? 0 : 0.5 }}
        >
          <motion.button
            type="button"
            onClick={scrollToProjects}
            className="h-[52px] w-full bg-accent px-6 font-display text-[15px] font-semibold text-bg-primary transition-[filter] hover:brightness-95 md:w-auto md:min-w-48"
            whileTap={prefersReduced ? undefined : { scale: 0.97, filter: "brightness(0.9)" }}
          >
            View My Work ↓
          </motion.button>
          <motion.a
            href="https://www.linkedin.com/in/adilcadev/"
            target="_blank"
            rel="noopener noreferrer"
            className="grid h-[52px] w-full place-items-center border border-accent-border px-6 font-display text-[15px] font-semibold text-accent transition-colors hover:bg-accent-dim md:w-auto md:min-w-48"
            whileTap={prefersReduced ? undefined : { scale: 0.97 }}
          >
            Let&apos;s Talk →
          </motion.a>
        </motion.div>
      </div>

      {STAT_CARDS.map((card) => (
        <motion.div
          key={card.label}
          className={`${styles.statCard} ${prefersReduced ? "" : styles.floatMotion} ${card.className}`}
          style={{ animationDuration: card.duration }}
          initial={prefersReduced ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: prefersReduced ? 0 : card.delay, duration: 0.45 }}
        >
          <span className="text-accent">{card.icon}</span>
          <span className={card.tone}>{card.label}</span>
        </motion.div>
      ))}

      <motion.div
        className="absolute bottom-[calc(22px+env(safe-area-inset-bottom))] left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-2"
        initial={prefersReduced ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: prefersReduced ? 0 : 4.6, duration: 0.4 }}
      >
        <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-text-muted">Scroll</span>
        <span className={`${styles.scrollLine} ${prefersReduced ? "" : styles.drawLine}`} />
      </motion.div>

      <div className="absolute bottom-[calc(28px+env(safe-area-inset-bottom))] right-6 z-20 hidden flex-col gap-4 min-[380px]:flex">
        <a
          href="https://www.linkedin.com/in/adilcadev/"
          target="_blank"
          rel="noopener noreferrer"
          className="[writing-mode:vertical-rl] font-mono text-[10px] text-text-muted transition-colors hover:text-text-primary"
        >
          LinkedIn
        </a>
        <a
          href="https://github.com/badpiggies14"
          target="_blank"
          rel="noopener noreferrer"
          className="[writing-mode:vertical-rl] font-mono text-[10px] text-text-muted transition-colors hover:text-text-primary"
        >
          GitHub
        </a>
      </div>
    </section>
  );
}
