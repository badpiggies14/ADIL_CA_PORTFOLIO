"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Clock3 } from "lucide-react";
import Image from "next/image";
import type { CSSProperties } from "react";
import type { Project } from "@/lib/projects";

type ProjectCardProps = {
  project: Project;
  size: "large" | "small";
  index: number;
};

function hexAlpha(hex: string, alpha: string) {
  return `${hex}${alpha}`;
}

export function ProjectCard({ project, size, index }: ProjectCardProps) {
  const reducedMotion = useReducedMotion();
  const isComingSoon = project.status === "coming_soon";
  const accent = project.accentColor;
  const cardStyle = {
    "--project-accent": accent,
    "--project-accent-dim": hexAlpha(accent, "26"),
    "--project-accent-border": hexAlpha(accent, "66"),
  } as CSSProperties;

  const content = (
    <>
      <div
        className={`relative overflow-hidden bg-bg-tertiary ${size === "large" ? "h-[280px]" : "h-[220px]"}`}
        style={
          isComingSoon
            ? {
                background:
                  "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(180,77,240,0.12) 0%, transparent 70%), #111113",
              }
            : undefined
        }
      >
        {isComingSoon ? (
          <div className="absolute inset-0 grid place-items-center">
            <div className="text-center">
              <Image
                src="/projects/shadowleak-logo.png"
                alt="ShadowLeak logo"
                width={280}
                height={120}
                className="mx-auto h-auto w-[min(70%,280px)]"
              />
              <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#B44DF0]">
                In Development
              </p>
            </div>
          </div>
        ) : (
          <Image
            src={project.thumbnail}
            alt={`${project.title} screenshot`}
            fill
            className="project-image object-cover transition-transform duration-500 ease-out"
            sizes={size === "large" ? "(min-width: 1280px) 60vw, 100vw" : "(min-width: 1280px) 40vw, 100vw"}
          />
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0B]/85 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        {isComingSoon ? (
          <div className="pointer-events-none absolute inset-0 opacity-100 [background-image:repeating-linear-gradient(45deg,transparent,transparent_8px,rgba(180,77,240,0.04)_8px,rgba(180,77,240,0.04)_9px)]" />
        ) : null}

        <span
          className="absolute left-4 top-4 rounded-sm border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.1em]"
          style={{
            backgroundColor: hexAlpha(accent, "26"),
            borderColor: hexAlpha(accent, "66"),
            color: accent,
          }}
        >
          {project.category}
        </span>
        <span
          className={`absolute right-4 top-4 rounded-sm border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.1em] ${
            isComingSoon
              ? "border-[#B44DF066] bg-[#B44DF026] text-[#B44DF0] [animation:pulse-dot_2s_infinite]"
              : "border-border bg-bg-tertiary text-text-muted"
          }`}
        >
          {isComingSoon ? "Coming Soon" : project.year}
        </span>
      </div>

      <div className="p-7">
        <p className="mb-2 font-mono text-[11px] text-text-muted">{project.number}</p>
        <h3
          className={`font-display font-semibold leading-tight text-text-primary ${
            size === "large" ? "text-[22px]" : "text-[18px]"
          }`}
        >
          {project.title}
        </h3>
        <p className="mt-3 line-clamp-2 text-sm font-light leading-[1.7] text-text-secondary">
          {project.longDescription}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              className="rounded-sm border border-border bg-bg-tertiary px-2 py-1 font-mono text-[10px] text-text-muted"
              key={tag}
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-5 flex items-center justify-between gap-4 border-t border-border pt-4">
          {isComingSoon ? (
            <>
              <div className="flex items-center gap-2 text-[13px] font-medium text-[#B44DF0]">
                <Clock3 size={15} />
                Dropping Soon
                <span className="h-4 w-px bg-[#B44DF0] [animation:pulse-dot_1s_infinite]" />
              </div>
              <button
                className="border border-[#B44DF066] px-3 py-2 text-[13px] font-medium text-[#B44DF0] transition hover:bg-[#B44DF026]"
                onClick={() => {
                  window.location.href = "mailto:adil@venodesign.com?subject=Notify%20me%20about%20ShadowLeak";
                }}
              >
                Notify Me
              </button>
            </>
          ) : (
            <a
              className="group/link flex w-full items-center justify-between text-[13px] font-medium transition"
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.title} - opens in new tab`}
              style={{ color: accent }}
            >
              <span>↗ View Live Project</span>
              <ArrowUpRight className="transition-transform group-hover/link:translate-x-1 group-hover/link:-translate-y-1" size={17} />
            </a>
          )}
        </div>
      </div>
    </>
  );

  return (
    <motion.article
      data-cursor={isComingSoon ? "interactive" : "project"}
      className={`project-card group relative overflow-hidden rounded-xl border border-border bg-bg-secondary transition-shadow duration-300 ${
        isComingSoon ? "shadow-[0_0_0_1px_rgba(180,77,240,0.08)]" : ""
      }`}
      style={cardStyle}
      initial={reducedMotion ? false : { opacity: 0, y: 50 }}
      whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
      whileHover={reducedMotion || isComingSoon ? undefined : { y: -6 }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      viewport={{ once: true, margin: "-80px" }}
      onMouseEnter={(event) => {
        event.currentTarget.style.boxShadow = `0 0 0 1px ${hexAlpha(accent, "30")}, 0 22px 70px ${hexAlpha(accent, "14")}`;
      }}
      onMouseLeave={(event) => {
        event.currentTarget.style.boxShadow = isComingSoon ? "0 0 0 1px rgba(180,77,240,0.08)" : "";
      }}
    >
      {isComingSoon ? (
        <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <div className="h-full w-[220%] -translate-x-1/2 bg-[linear-gradient(110deg,transparent_35%,rgba(180,77,240,0.12)_50%,transparent_65%)] transition-transform duration-1000 group-hover:translate-x-0" />
        </div>
      ) : null}
      {content}
    </motion.article>
  );
}
