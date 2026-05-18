"use client";

import { motion, useReducedMotion } from "framer-motion";
import { SectionHeader } from "./SectionHeader";

const steps = [
  ["01", "Understand", "Before a single pixel, I need to understand the system.", "I start with your business goals, your users, and your competitive landscape. For biotech and health products, I also spend time understanding the science."],
  ["02", "Architecture", "Structure before style.", "Information architecture, user flows, content hierarchy. I map out what needs to be communicated and in what order."],
  ["03", "Design", "Precision over decoration.", "High-fidelity Figma designs with full component libraries, responsive specs, and motion notes."],
  ["04", "Build", "I can take it all the way to production.", "For web projects, I can go Figma to coded product in Next.js + Tailwind. No handoff friction. No lost detail."],
  ["05", "Refine", "Great work is iterated, not invented.", "I work in tight feedback loops. Share early, share often, refine fast. Most projects reach final quality in 2-3 review cycles."],
];

export function Process() {
  const reducedMotion = useReducedMotion();
  return (
    <section className="px-5 py-24 md:px-8 md:py-32" id="process">
      <div className="mx-auto max-w-5xl">
        <SectionHeader label="How I Work" title="The process that makes great design repeatable." />
        <div className="relative space-y-5 md:pl-12 before:hidden before:absolute before:left-3 before:top-2 before:h-full before:w-px before:bg-accent-border md:before:block">
          {steps.map(([number, title, lead, body], index) => (
            <motion.article
              className="relative border-l-2 border-accent-border p-6 transition hover:bg-bg-glass md:border-l-0"
              initial={reducedMotion ? false : { opacity: 0, x: -32 }}
              whileInView={reducedMotion ? undefined : { opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              viewport={{ once: true, margin: "-80px" }}
              key={number}
            >
              <span className="absolute -left-[53px] top-7 hidden h-3 w-3 rounded-full border border-accent bg-bg-primary md:block" />
              <p className="font-mono text-[11px] text-accent">{number}</p>
              <h3 className="mt-3 font-display text-[22px] font-semibold uppercase text-text-primary">{title}</h3>
              <p className="mt-3 text-lg text-text-primary">{lead}</p>
              <p className="mt-2 text-[15px] font-light leading-[1.8] text-text-secondary">{body}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
