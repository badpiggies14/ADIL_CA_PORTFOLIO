"use client";

import { motion, useInView, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { Linkedin } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

function Stat({ value, suffix = "", label }: { value: number; suffix?: string; label: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const motionValue = useMotionValue(0);
  const spring = useSpring(motionValue, { stiffness: 80, damping: 18 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (inView) motionValue.set(value);
  }, [inView, motionValue, value]);

  useEffect(() => spring.on("change", (latest) => setDisplay(Math.round(latest))), [spring]);

  return (
    <div ref={ref} className="border-border pr-5 md:border-r">
      <div className="font-display text-[32px] font-bold text-accent">
        {display}
        {suffix}
      </div>
      <div className="mt-1 text-xs text-text-muted">{label}</div>
    </div>
  );
}

export function About() {
  const reducedMotion = useReducedMotion();
  const badges = ["React", "TypeScript", "Next.js", "Framer Motion", "Figma", "Node.js", "Tailwind"];
  return (
    <section className="px-5 py-24 md:px-8 md:py-32" id="about">
      <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 40 }}
          whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: "-80px" }}
        >
          <p className="mb-6 font-mono text-[11px] uppercase tracking-[0.2em] text-text-muted">About</p>
          <h2 className="font-display text-[36px] font-bold leading-[1.1] text-text-primary md:text-[42px]">
            Not just a designer.<br />A builder who thinks.
          </h2>
          <div className="mt-8 space-y-6 text-base font-light leading-[1.8] text-text-secondary">
            <p>I&apos;m Adil CA - a Full-Stack Developer, UI/UX Designer, Web3 Community Manager, and Founder of VenoDesign.</p>
            <p>I came up through Web3, where I worked across communities, brands, interfaces, and technical products. That mix shaped how I build: not just making things look good, but making them useful, clear, and ready to launch.</p>
            <p>What makes me different is simple: I can design the product, build the frontend, understand the tech, and communicate it to the community. From Figma to production, from landing pages to dashboards, from community campaigns to product launches - I connect design, development, and growth.</p>
            <p>I built VenoDesign to help founders, Web3 teams, and digital products turn complex ideas into clean, credible, launch-ready experiences.</p>
            <p>I built MandateMukti to find, cancel and dispute unwanted UPI AutoPay, e-mandate, NACH and subscription debits.</p>
            <p>The domains I understand best are Web3, crypto communities, developer tools, full-stack products, dashboards, and founder-led product launches.</p>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-5 md:grid-cols-4">
            <Stat value={3} suffix="+" label="Years Exp" />
            <Stat value={30} suffix="+" label="Projects Delivered" />
            <Stat value={3} label="Products Founded" />
            <Stat value={100} suffix="%" label="Remote-Ready" />
          </div>
        </motion.div>
        <div className="lg:pl-10">
          <motion.div
            className="rounded-xl border border-border bg-bg-secondary p-8 shadow-2xl shadow-black/30 lg:rotate-[1.5deg]"
            initial={reducedMotion ? false : { opacity: 0, y: 40 }}
            whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="relative h-[120px] w-[120px] overflow-hidden rounded-full border border-accent-border bg-accent-dim shadow-[0_0_28px_rgba(200,240,77,0.12)]">
              <Image
                src="/adil-ca-official-photo.png"
                alt="Portrait of Adil CA"
                fill
                className="object-cover object-center"
                sizes="120px"
                priority={false}
              />
            </div>
            <h3 className="mt-7 font-display text-xl font-semibold">Adil CA</h3>
            <p className="mt-2 text-[13px] text-text-secondary">Designer x Developer x Founder</p>
            <div className="my-7 h-px bg-border" />
            <p className="text-[13px] text-text-muted">Currently:</p>
            <p className="mt-1 text-accent">Shipping full-stack products & community</p>
            <a href="https://www.linkedin.com/in/adilcadev/" className="mt-7 inline-flex items-center gap-2 border border-border px-4 py-3 text-sm text-text-primary hover:border-accent-border hover:text-accent">
              <Linkedin size={16} /> LinkedIn
            </a>
          </motion.div>
          <div className="mt-9 flex flex-wrap gap-3">
            {badges.map((badge, index) => (
              <span
                className="rounded-full border border-border px-4 py-2 font-mono text-[11px] text-text-muted transition hover:border-accent-border hover:text-accent"
                style={{ transform: `rotate(${(index % 3) - 1.5}deg)` }}
                key={badge}
              >
                {badge}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
