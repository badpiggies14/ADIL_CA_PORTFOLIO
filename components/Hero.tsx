"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";
import { AnimatedText } from "./AnimatedText";
import { MagneticButton } from "./MagneticButton";

export function Hero() {
  const reducedMotion = useReducedMotion();
  const fade = (delay: number) => ({
    initial: reducedMotion ? false : { opacity: 0, y: 20 },
    animate: reducedMotion ? undefined : { opacity: 1, y: 0 },
    transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] },
  });

  return (
    <section className="hero-grid relative flex min-h-screen items-center overflow-hidden px-5 pt-20 md:px-8" id="home">
      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 py-16 lg:grid-cols-[1fr_420px]">
        <div>
          <motion.div
            {...fade(0.3)}
            className="mb-7 inline-flex items-center gap-3 rounded-full border border-accent-border bg-accent-dim px-4 py-2 font-mono text-xs text-accent"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent [animation:pulse-dot_1.8s_infinite]" />
            Available for new projects
          </motion.div>
          <motion.p {...fade(0.5)} className="mb-5 text-base font-normal tracking-[0.05em] text-text-secondary">
            Full Stack Developer & Designer
          </motion.p>
          <h1 className="max-w-4xl font-display text-[36px] font-extrabold leading-none text-text-primary sm:text-[52px] lg:text-[72px]">
            <AnimatedText text={"Design that thinks in systems."} accentWord="systems." />
          </h1>
          <motion.p {...fade(0.9)} className="mt-7 max-w-[520px] text-lg font-light leading-[1.7] text-text-secondary">
            Building products for biotech, AI & digital health. Where complex ideas meet clean, intentional design.
          </motion.p>
          <motion.div {...fade(1.1)} className="mt-10 flex flex-col gap-4 sm:flex-row">
            <MagneticButton href="#projects" className="bg-accent text-bg-primary">
              View My Work <ArrowDown size={16} />
            </MagneticButton>
            <MagneticButton href="#contact" className="border border-accent-border text-accent hover:bg-accent hover:text-bg-primary">
              Let&apos;s Talk <ArrowRight size={16} />
            </MagneticButton>
          </motion.div>
          <motion.div {...fade(1.3)} className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-[13px] text-text-muted">
            {[
              { label: "LinkedIn", href: "https://www.linkedin.com/in/adilcadev/" },
              { label: "GitHub", href: "https://github.com/badpiggies14" },
              { label: "Twitter", href: "https://x.com/HUNTERMONKX" },
              { label: "Behance", href: "#" },
            ].map((item) => (
              <a
                className="hover-underline relative hover:text-text-primary"
                href={item.href}
                key={item.label}
                rel={item.href === "#" ? undefined : "noopener noreferrer"}
                target={item.href === "#" ? undefined : "_blank"}
              >
                {item.label}
              </a>
            ))}
          </motion.div>
        </div>
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, scale: 0.9 }}
          animate={reducedMotion ? undefined : { opacity: 1, scale: 1 }}
          transition={{ delay: 1.5, duration: 0.7 }}
          className="relative hidden h-[460px] lg:block"
          aria-hidden="true"
        >
          <div className="absolute right-0 top-8 h-[400px] w-[400px] rounded-full border border-accent/10 [animation:orbit_20s_linear_infinite]">
            <span className="absolute left-16 top-8 h-2 w-2 rounded-full bg-accent/40" />
            <span className="absolute bottom-20 right-8 h-1.5 w-1.5 rounded-full bg-accent/30" />
            <span className="absolute left-1/2 top-1/2 h-24 w-px -translate-y-1/2 bg-accent/10" />
          </div>
          <div className="absolute right-28 top-36 h-40 w-40 rounded-full border border-border bg-bg-glass backdrop-blur" />
        </motion.div>
      </div>
      <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 font-mono text-[11px] text-text-muted md:flex">
        <span>Scroll to explore</span>
        <ArrowDown className="[animation:bounce-y_2s_infinite]" size={16} />
      </div>
    </section>
  );
}
