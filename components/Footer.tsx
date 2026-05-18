export function Footer() {
  return (
    <footer className="border-t border-border bg-bg-secondary px-5 py-8 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <a href="#main" className="font-display text-xl font-bold text-accent">
            ADIL CA
          </a>
          <p className="text-[13px] text-text-muted">Designed & built by Adil CA - 2025</p>
        </div>
        <div className="mt-8 flex flex-col justify-between gap-4 border-t border-border pt-6 md:flex-row md:items-center">
          <p className="text-[13px] text-text-muted">© 2025 VenoDesign. All rights reserved.</p>
          <div className="flex gap-5 text-[13px] text-text-muted">
            <a href="https://www.linkedin.com/in/adilcadev/" target="_blank" rel="noopener noreferrer" className="hover:text-text-primary">
              LinkedIn
            </a>
            <a href="https://github.com/badpiggies14" target="_blank" rel="noopener noreferrer" className="hover:text-text-primary">
              GitHub
            </a>
            <a href="https://x.com/HUNTERMONKX" target="_blank" rel="noopener noreferrer" className="hover:text-text-primary">
              Twitter
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
