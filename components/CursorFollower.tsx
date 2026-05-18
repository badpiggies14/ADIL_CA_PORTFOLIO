"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

type CursorState = "default" | "interactive" | "project";

export function CursorFollower() {
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const ringX = useSpring(mouseX, { stiffness: 150, damping: 18 });
  const ringY = useSpring(mouseY, { stiffness: 150, damping: 18 });
  const [state, setState] = useState<CursorState>("default");
  const [pressed, setPressed] = useState(false);

  useEffect(() => {
    const handleMove = (event: MouseEvent) => {
      mouseX.set(event.clientX);
      mouseY.set(event.clientY);
    };
    const handleDown = () => setPressed(true);
    const handleUp = () => setPressed(false);
    const handleOver = (event: Event) => {
      const target = event.target as HTMLElement;
      if (target.closest("[data-cursor='project']")) setState("project");
      else if (target.closest("a, button, [data-cursor='interactive']")) setState("interactive");
    };
    const handleOut = (event: Event) => {
      const related = (event as MouseEvent).relatedTarget as HTMLElement | null;
      if (!related?.closest("[data-cursor='project'], a, button, [data-cursor='interactive']")) {
        setState("default");
      }
    };

    window.addEventListener("mousemove", handleMove);
    window.addEventListener("mousedown", handleDown);
    window.addEventListener("mouseup", handleUp);
    document.addEventListener("mouseover", handleOver);
    document.addEventListener("mouseout", handleOut);
    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mousedown", handleDown);
      window.removeEventListener("mouseup", handleUp);
      document.removeEventListener("mouseover", handleOver);
      document.removeEventListener("mouseout", handleOut);
    };
  }, [mouseX, mouseY]);

  return (
    <div className="pointer-events-none fixed inset-0 z-[90] hidden lg:block" aria-hidden="true">
      <motion.div
        className="fixed left-0 top-0 h-1.5 w-1.5 rounded-full bg-accent"
        style={{ x: mouseX, y: mouseY, translateX: "-50%", translateY: "-50%" }}
        animate={{
          scale: pressed ? 0.45 : state === "default" ? 1 : 0,
          opacity: state === "default" ? 1 : 0,
        }}
      />
      <motion.div
        className="fixed left-0 top-0 grid place-items-center border border-accent text-[10px] font-mono text-accent"
        style={{ x: ringX, y: ringY, translateX: "-50%", translateY: "-50%" }}
        animate={{
          width: state === "default" ? 36 : state === "interactive" ? 60 : 64,
          height: state === "default" ? 36 : state === "interactive" ? 60 : 44,
          borderRadius: state === "project" ? 12 : 999,
          backgroundColor: state === "default" ? "rgba(200,240,77,0)" : "rgba(200,240,77,0.12)",
        }}
      >
        {state === "project" ? "VIEW" : ""}
      </motion.div>
    </div>
  );
}
