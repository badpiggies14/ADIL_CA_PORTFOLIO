"use client";

import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import type { MotionValue } from "framer-motion";
import { ArrowDown } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

const TOTAL_FRAMES = 240;
const PRIORITY_FRAMES = 60;
const STATIC_FRAME_INDEX = 120;
const FRAME_LOAD_TIMEOUT_MS = 4500;
const FRAME_PATHS = Array.from(
  { length: TOTAL_FRAMES },
  (_, index) => `/frames/frame_${String(index).padStart(4, "0")}.jpg`,
);

function LoadingOverlay({ progress }: { progress: number }) {
  return (
    <motion.div
      className="fixed inset-0 z-[9999] grid place-items-center overflow-hidden bg-[#0A0A0B]"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      role="status"
      aria-label={`Loading scroll experience ${progress}%`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_50%_50%,rgba(200,240,77,0.08),transparent_62%)]" />
      <motion.div
        className="absolute h-[360px] w-[360px] rounded-full opacity-70 blur-3xl"
        animate={{ scale: [0.92, 1.08, 0.96], opacity: [0.3, 0.75, 0.35] }}
        transition={{ duration: 1.8, ease: "easeInOut", repeat: Infinity }}
        style={{ background: "rgba(200,240,77,0.08)" }}
      />
      <div className="relative flex w-[min(82vw,320px)] flex-col items-center">
        <div className="relative grid h-24 w-24 place-items-center rounded-full border border-accent-border bg-bg-glass backdrop-blur-sm">
          <motion.span
            className="absolute inset-[-1px] rounded-full"
            style={{
              background:
                "conic-gradient(from 0deg, transparent 0deg, rgba(200,240,77,0) 210deg, #C8F04D 300deg, transparent 360deg)",
              mask: "radial-gradient(farthest-side, transparent calc(100% - 2px), black calc(100% - 2px))",
              WebkitMask: "radial-gradient(farthest-side, transparent calc(100% - 2px), black calc(100% - 2px))",
            }}
            animate={{ rotate: 360 }}
            transition={{ duration: 1.25, ease: "linear", repeat: Infinity }}
          />
          <span className="font-display text-2xl font-bold tracking-[-0.02em] text-accent">AC</span>
        </div>
        <span className="sr-only">Loading experience {progress}%</span>
      </div>
    </motion.div>
  );
}

function ScrollHint({ opacity }: { opacity?: number | MotionValue<number> }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className="pointer-events-none absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-3"
      style={{ opacity }}
    >
      <motion.div
        className="relative rounded-full border border-accent-border bg-[#0A0A0B]/70 px-5 py-3 shadow-[0_0_32px_rgba(200,240,77,0.2)] backdrop-blur-md"
        animate={
          shouldReduceMotion
            ? undefined
            : {
                boxShadow: [
                  "0 0 18px rgba(200,240,77,0.12)",
                  "0 0 34px rgba(200,240,77,0.34)",
                  "0 0 18px rgba(200,240,77,0.12)",
                ],
              }
        }
        transition={shouldReduceMotion ? undefined : { repeat: Infinity, duration: 2.1, ease: "easeInOut" }}
      >
        <span className="font-mono text-xs uppercase tracking-[0.18em] text-accent">Scroll to explore</span>
      </motion.div>
      <motion.div
        className="grid h-10 w-10 place-items-center rounded-full border border-accent-border bg-accent-dim text-accent shadow-[0_0_22px_rgba(200,240,77,0.25)]"
        animate={shouldReduceMotion ? undefined : { y: [0, 10, 0], opacity: [0.72, 1, 0.72] }}
        transition={shouldReduceMotion ? undefined : { repeat: Infinity, duration: 1.55, ease: "easeInOut" }}
      >
        <ArrowDown size={18} />
      </motion.div>
    </motion.div>
  );
}

export default function DesktopScrollHero() {
  const shouldReduceMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const framesRef = useRef<(HTMLImageElement | ImageBitmap | null)[]>(new Array(TOTAL_FRAMES).fill(null));
  const canvasSizeRef = useRef({ width: 0, height: 0, dpr: 1 });
  const pendingFrameRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);
  const currentFrameRef = useRef(0);
  const [loadProgress, setLoadProgress] = useState(0);
  const [allLoaded, setAllLoaded] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });
  const frameIndex = useTransform(scrollYProgress, [0, 1], [0, TOTAL_FRAMES - 1]);
  const hintOpacity = useTransform(scrollYProgress, [0, 0.12], [1, 0]);

  const drawFrame = useCallback((index: number) => {
    const canvas = canvasRef.current;
    const frame = framesRef.current[index];
    if (!canvas || !frame) return;

    const ctx = canvas.getContext("2d", {
      alpha: false,
      desynchronized: true,
      willReadFrequently: false,
    } as CanvasRenderingContext2DSettings);
    if (!ctx) return;

    const { width, height, dpr } = canvasSizeRef.current;
    const sourceWidth = frame instanceof HTMLImageElement ? frame.naturalWidth : frame.width;
    const sourceHeight = frame instanceof HTMLImageElement ? frame.naturalHeight : frame.height;
    const canvasAspect = width / height;
    const imgAspect = Number(sourceWidth) / Number(sourceHeight);

    let drawWidth = width;
    let drawHeight = height;
    let offsetX = 0;
    let offsetY = 0;

    if (imgAspect > canvasAspect) {
      drawHeight = height;
      drawWidth = drawHeight * imgAspect;
      offsetX = (width - drawWidth) / 2;
    } else {
      drawWidth = width;
      drawHeight = drawWidth / imgAspect;
      offsetY = (height - drawHeight) / 2;
    }

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);
    ctx.drawImage(frame, offsetX, offsetY, drawWidth, drawHeight);
    currentFrameRef.current = index;
  }, []);

  const scheduleFrame = useCallback(
    (index: number) => {
      pendingFrameRef.current = Math.round(Math.min(Math.max(index, 0), TOTAL_FRAMES - 1));
      if (rafRef.current !== null) return;
      rafRef.current = requestAnimationFrame(() => {
        if (pendingFrameRef.current !== null) drawFrame(pendingFrameRef.current);
        rafRef.current = null;
      });
    },
    [drawFrame],
  );

  useEffect(() => {
    if (shouldReduceMotion) return;

    let cancelled = false;
    let loadedCount = 0;
    const frameStore = framesRef.current;

    async function loadFrame(index: number) {
      return new Promise<void>((resolve) => {
        const img = document.createElement("img");
        let settled = false;
        let timeoutId: number | null = null;
        img.decoding = "async";
        const finish = async () => {
          if (settled) return;
          settled = true;
          if (timeoutId !== null) window.clearTimeout(timeoutId);
          if (!cancelled && img.complete && img.naturalWidth > 0) {
            try {
              frameStore[index] = "createImageBitmap" in window ? await createImageBitmap(img) : img;
            } catch {
              frameStore[index] = img;
            }
          }
          loadedCount += 1;
          setLoadProgress(Math.round((loadedCount / TOTAL_FRAMES) * 100));
          resolve();
        };
        img.onload = finish;
        img.onerror = finish;
        img.src = FRAME_PATHS[index];
        timeoutId = window.setTimeout(finish, FRAME_LOAD_TIMEOUT_MS);
        if (img.complete) void finish();
      });
    }

    async function loadAllFrames() {
      const priority = Array.from({ length: PRIORITY_FRAMES }, (_, index) => index);
      const deferred = Array.from({ length: TOTAL_FRAMES - PRIORITY_FRAMES }, (_, index) => index + PRIORITY_FRAMES);
      await Promise.all(priority.map(loadFrame));
      if (!cancelled) {
        setAllLoaded(true);
        drawFrame(0);
      }
      await Promise.all(deferred.map(loadFrame));
      if (!cancelled) drawFrame(currentFrameRef.current);
    }

    void loadAllFrames();
    return () => {
      cancelled = true;
      frameStore.forEach((frame) => {
        if (frame && "close" in frame && typeof frame.close === "function") frame.close();
      });
    };
  }, [drawFrame, shouldReduceMotion]);

  useEffect(() => {
    if (shouldReduceMotion) return;

    const resizeCanvas = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = window.innerWidth;
      const height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      canvasSizeRef.current = { width, height, dpr };
      drawFrame(currentFrameRef.current);
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);
    return () => window.removeEventListener("resize", resizeCanvas);
  }, [drawFrame, shouldReduceMotion]);

  useMotionValueEvent(frameIndex, "change", (latest) => {
    if (!shouldReduceMotion) scheduleFrame(latest);
  });

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  if (shouldReduceMotion) {
    return (
      <section className="relative min-h-screen overflow-hidden bg-[#0A0A0B]" id="home">
        <Image
          src={FRAME_PATHS[STATIC_FRAME_INDEX]}
          alt="Adil CA hero preview"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0B]/10 via-transparent to-[#0A0A0B]/40" />
        <ScrollHint />
      </section>
    );
  }

  return (
    <>
      <AnimatePresence>{!allLoaded ? <LoadingOverlay progress={loadProgress} /> : null}</AnimatePresence>
      <section ref={containerRef} className="relative h-[500vh] bg-[#0A0A0B]" id="home">
        <div className="sticky top-0 h-screen overflow-hidden">
          <canvas ref={canvasRef} className="absolute inset-0 h-full w-full bg-[#0A0A0B]" />
          <ScrollHint opacity={hintOpacity} />
        </div>
      </section>
    </>
  );
}
