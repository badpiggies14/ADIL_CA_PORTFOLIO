import { ReactNode } from "react";

type SectionHeaderProps = {
  label: string;
  title: ReactNode;
  subtext?: string;
  count?: string;
};

export function SectionHeader({ label, title, subtext, count }: SectionHeaderProps) {
  return (
    <div className="mb-12 md:mb-16">
      <div className="mb-7 flex items-center gap-4">
        <span className="h-px w-10 bg-border md:w-20" />
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-text-muted">{label}</span>
        <span className="h-px flex-1 bg-border" />
        {count ? <span className="font-display text-lg text-text-muted">{count}</span> : null}
      </div>
      <h2 className="max-w-3xl font-display text-[34px] font-bold leading-[1.08] text-text-primary md:text-[48px]">
        {title}
      </h2>
      {subtext ? (
        <p className="mt-6 max-w-xl font-sans text-base font-light leading-[1.7] text-text-secondary">
          {subtext}
        </p>
      ) : null}
    </div>
  );
}
