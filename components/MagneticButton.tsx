"use client";

import { MouseEvent, ReactNode, Ref, useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

type MagneticButtonProps = {
  children: ReactNode;
  href?: string;
  className?: string;
  ariaLabel?: string;
};

export function MagneticButton({ children, href, className = "", ariaLabel }: MagneticButtonProps) {
  const ref = useRef<HTMLElement | null>(null);
  const reducedMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 200, damping: 25 });
  const springY = useSpring(y, { stiffness: 200, damping: 25 });

  function handleMove(event: MouseEvent<HTMLElement>) {
    if (reducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = event.clientX - rect.left - rect.width / 2;
    const relY = event.clientY - rect.top - rect.height / 2;
    x.set(Math.max(-15, Math.min(15, relX * 0.25)));
    y.set(Math.max(-8, Math.min(8, relY * 0.2)));
  }

  function handleLeave() {
    x.set(0);
    y.set(0);
  }

  const props = {
    className: `inline-flex items-center justify-center gap-2 px-6 py-4 font-display text-sm font-semibold uppercase tracking-[0.08em] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent ${className}`,
    style: { x: springX, y: springY },
    onMouseMove: handleMove,
    onMouseLeave: handleLeave,
    whileTap: reducedMotion ? undefined : { scale: 0.98 },
    "aria-label": ariaLabel,
  };

  if (href) {
    return (
      <motion.a href={href} {...props} ref={ref as Ref<HTMLAnchorElement>}>
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button type="button" {...props} ref={ref as Ref<HTMLButtonElement>}>
      {children}
    </motion.button>
  );
}
