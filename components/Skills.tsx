"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { domains, skillGroups } from "@/lib/skills";
import { SectionHeader } from "./SectionHeader";

function SkillBar({ label, value }: { label: string; value: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const reducedMotion = useReducedMotion();
  return (
    <div ref={ref}>
      <div className="mb-2 flex justify-between text-sm">
        <span className="text-text-secondary">{label}</span>
        <span className="font-mono text-xs text-text-muted">{value}%</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-bg-tertiary">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-accent to-[#E4FF7A]"
          initial={{ width: 0 }}
          animate={{ width: inView || reducedMotion ? `${value}%` : 0 }}
          transition={{ type: "spring", stiffness: 70, damping: 18 }}
        />
      </div>
    </div>
  );
}

export function Skills() {
  return (
    <section className="bg-bg-secondary px-5 py-24 md:px-8 md:py-32" id="skills">
      <div className="mx-auto max-w-7xl">
        <SectionHeader label="Capabilities" title={<>Skill where it<br />changes the outcome.</>} />
        <div className="grid gap-8 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <div className="border border-border bg-bg-primary/40 p-7" key={group.id}>
              <p className="font-mono text-[11px] text-accent">[{group.id}]</p>
              <h3 className="mt-4 font-display text-2xl font-semibold uppercase">{group.title}</h3>
              <p className="mt-2 text-sm text-text-secondary">{group.subhead}</p>
              <div className="mt-8 space-y-5">
                {group.skills.map(([label, value]) => (
                  <SkillBar label={label} value={value} key={label} />
                ))}
              </div>
            </div>
          ))}
          <div className="border border-border bg-bg-primary/40 p-7">
            <p className="font-mono text-[11px] text-accent">[03]</p>
            <h3 className="mt-4 font-display text-2xl font-semibold uppercase">Domain Knowledge</h3>
            <p className="mt-2 text-sm text-text-secondary">Industries I understand</p>
            <div className="mt-8 grid gap-3">
              {domains.map(({ label, icon: Icon }) => (
                <div className="flex items-center gap-3 border border-border bg-bg-glass p-4 text-sm text-text-secondary" key={label}>
                  <Icon className="text-accent" size={18} />
                  {label}
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-16 overflow-hidden border-y border-border py-5">
          <div className="marquee-track tools-marquee flex w-max gap-8 whitespace-nowrap font-mono text-sm text-text-muted">
            {[..."Figma Framer VSCode Vercel GitHub Notion Linear Loom Slack AfterEffects ".repeat(2).split(" ")].map((tool, index) =>
              tool ? <span key={`${tool}-${index}`}>{tool}</span> : null,
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
