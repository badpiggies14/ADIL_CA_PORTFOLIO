"use client";

import { motion, useReducedMotion } from "framer-motion";
import { projects } from "@/lib/projects";
import { ProjectCard } from "./ProjectCard";
import { SectionHeader } from "./SectionHeader";

const layout = [
  "xl:col-span-7",
  "xl:col-span-5",
  "xl:col-span-4",
  "xl:col-span-8",
];

export function Projects() {
  const reducedMotion = useReducedMotion();

  return (
    <section className="px-5 py-24 md:px-8 md:py-32" id="projects">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 40 }}
          whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true, margin: "-80px" }}
        >
          <SectionHeader
            label="Real Work"
            count="(04)"
            title={<>Products I&apos;ve built<br />and shipped.</>}
            subtext="Four real products - full stack, fintech, brand, and privacy tech. Each one live or launching soon."
          />
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-12">
          {projects.map((project, index) => (
            <div className={layout[index]} key={project.id}>
              <ProjectCard project={project} size={index === 0 || index === 3 ? "large" : "small"} index={index} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
