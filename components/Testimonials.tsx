export function Testimonials() {
  return (
    <section className="border-y border-border bg-bg-glass px-5 py-20 md:px-8">
      <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-3">
        {["Web3-native builder", "Design that ships", "Community-first execution"].map((quote) => (
          <figure className="border border-border bg-bg-secondary p-6" key={quote}>
            <blockquote className="font-display text-xl text-text-primary">{quote}</blockquote>
            <figcaption className="mt-5 font-mono text-[11px] uppercase tracking-[0.15em] text-text-muted">
              Work Signal
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
