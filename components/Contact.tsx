"use client";

import { useMemo, useState } from "react";
import { ArrowRight } from "lucide-react";
import { MagneticButton } from "./MagneticButton";

const projectOptions = ["Web3 Product", "Full-Stack Build", "UI/UX Design", "Community Growth", "Dashboard", "Pitch / Launch"];
const info = [
  ["Response Time", "< 24 hours"],
  ["Availability", "Immediately"],
  ["Engagement", "Project-based"],
  ["Time Zone", "IST (UTC +5:30)"],
  ["Communication", "English"],
  ["Min. Project", "Open to discuss"],
];

export function Contact() {
  const [selected, setSelected] = useState("Web3 Product");
  const mailto = useMemo(() => {
    const subject = encodeURIComponent(`${selected} project inquiry`);
    return `mailto:caadil15100@gmail.com?subject=${subject}`;
  }, [selected]);

  return (
    <section className="bg-gradient-to-b from-bg-primary to-bg-secondary px-5 py-24 md:px-8 md:py-32" id="contact">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <p className="mb-6 font-mono text-[11px] uppercase tracking-[0.2em] text-text-muted">Let&apos;s Work Together</p>
          <h2 className="font-display text-[36px] font-bold leading-[1.08] text-text-primary md:text-[48px]">
            You&apos;ve seen how I build.<br />Let&apos;s build yours.
          </h2>
          <p className="mt-7 max-w-xl text-base font-light leading-[1.7] text-text-secondary">
            I&apos;m available for selected Web3, product, and design projects - from landing pages and dashboards to full-stack builds, community growth, and launch support.
            <br />
            <br />
            I usually respond within 24 hours and can start based on project scope.
          </p>
          <p className="mt-7 flex items-center gap-3 text-sm text-[var(--success)]">
            <span className="h-2 w-2 rounded-full bg-[var(--success)] [animation:pulse-dot_1.8s_infinite]" />
            Available now &mdash; accepting new projects
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <MagneticButton href={mailto} className="bg-accent text-bg-primary">
              Email Me <ArrowRight size={16} />
            </MagneticButton>
            <MagneticButton href="https://www.linkedin.com/in/adilcadev/" className="border border-accent-border text-accent hover:bg-accent hover:text-bg-primary">
              View LinkedIn <ArrowRight size={16} />
            </MagneticButton>
          </div>
          <div className="mt-9">
            <p className="mb-3 text-sm text-text-secondary">What do you need help with?</p>
            <div className="flex flex-wrap gap-3">
              {projectOptions.map((project) => (
                <button
                  className={`rounded-full border px-4 py-2 text-[13px] transition ${
                    selected === project
                      ? "border-accent-border bg-accent-dim text-accent"
                      : "border-border text-text-muted hover:border-border-hover hover:text-text-primary"
                  }`}
                  onClick={() => setSelected(project)}
                  key={project}
                >
                  {project}
                </button>
              ))}
            </div>
          </div>
        </div>
        <aside className="h-fit rounded-xl border border-border bg-bg-secondary p-8">
          {info.map(([label, value], index) => (
            <div className={`grid grid-cols-[1fr_auto] gap-4 px-4 py-4 ${index % 2 ? "bg-bg-glass" : ""}`} key={label}>
              <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-text-muted">{label}</span>
              <span className="text-right text-sm font-medium text-text-primary">{value}</span>
            </div>
          ))}
        </aside>
      </div>
    </section>
  );
}
