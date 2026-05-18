"use client";

import { motion, useReducedMotion } from "framer-motion";

type AnimatedTextProps = {
  text: string;
  accentWord?: string;
  className?: string;
};

export function AnimatedText({ text, accentWord, className }: AnimatedTextProps) {
  const reducedMotion = useReducedMotion();
  const words = text.split(" ");

  return (
    <span className={className} aria-label={text}>
      {words.map((word, index) => {
        const cleanWord = word.replace(/\n/g, "");
        return (
          <motion.span
            aria-hidden="true"
            className="inline-block overflow-hidden pr-[0.18em]"
            key={`${word}-${index}`}
          >
            <motion.span
              className={`inline-block ${cleanWord === accentWord ? "text-accent" : ""}`}
              initial={reducedMotion ? false : { y: 60, opacity: 0 }}
              animate={reducedMotion ? undefined : { y: 0, opacity: 1 }}
              transition={{
                duration: 0.7,
                delay: 0.6 + index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {word}
            </motion.span>
          </motion.span>
        );
      })}
    </span>
  );
}
