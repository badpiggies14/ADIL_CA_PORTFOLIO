const items = [
  "Biotech",
  "AI Products",
  "Digital Health",
  "Dashboard UI",
  "Motion Design",
  "Design Systems",
  "Full Stack",
  "VenoDesign",
  "Web3",
  "Framer",
  "Figma",
  "Next.js",
  "React",
  "TypeScript",
];

export function Marquee() {
  const row = [...items, ...items];
  return (
    <section className="overflow-hidden border-y border-border bg-bg-secondary py-[18px]" aria-label="Capabilities">
      <div className="marquee-track flex w-max gap-5 whitespace-nowrap font-mono text-xs uppercase tracking-[0.1em] text-text-secondary">
        {[...row, ...row].map((item, index) => (
          <span className="flex items-center gap-5" key={`${item}-${index}`}>
            <span className="text-accent">★</span>
            {item}
            <span className="text-text-muted">·</span>
          </span>
        ))}
      </div>
    </section>
  );
}
