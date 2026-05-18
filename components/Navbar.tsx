"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Menu, X } from "lucide-react";
import { MagneticButton } from "./MagneticButton";

const links = [
  { label: "Works", href: "#projects", id: "projects" },
  { label: "About", href: "#about", id: "about" },
  { label: "Process", href: "#process", id: "process" },
  { label: "Contact", href: "#contact", id: "contact" },
];

export function Navbar() {
  const { scrollY, scrollYProgress } = useScroll();
  const progressScale = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("projects");
  const [open, setOpen] = useState(false);

  useEffect(() => scrollY.on("change", (latest) => setScrolled(latest > 60)), [scrollY]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0.01 },
    );
    links.forEach((link) => {
      const section = document.getElementById(link.id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <motion.div
        className="fixed left-0 top-0 z-[80] h-0.5 origin-left bg-accent"
        style={{ scaleX: progressScale, width: "100%" }}
      />
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.1 }}
        className={`fixed left-0 top-0 z-[70] w-full border-b transition-all duration-300 ${
          scrolled
            ? "border-border bg-[rgba(10,10,11,0.85)] backdrop-blur-[20px]"
            : "border-transparent bg-transparent"
        }`}
      >
        <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 md:px-8">
          <a href="#main" className="font-display text-[15px] font-semibold tracking-[0.15em] text-accent">
            ADIL CA
          </a>
          <div className="hidden items-center gap-9 lg:flex">
            {links.map((link) => (
              <a
                className={`nav-link relative font-sans text-[13px] uppercase tracking-[0.1em] transition-colors ${
                  active === link.id ? "is-active text-accent" : "text-text-secondary hover:text-text-primary"
                }`}
                href={link.href}
                key={link.id}
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="hidden items-center gap-4 lg:flex">
            <span className="flex items-center gap-2 text-xs text-[var(--success)]">
              <span className="h-1 w-1 rounded-full bg-[var(--success)] [animation:pulse-dot_1.8s_infinite]" />
              Available
            </span>
            <MagneticButton href="#contact" className="border border-accent-border px-4 py-3 text-xs text-accent hover:bg-accent hover:text-bg-primary">
              Let&apos;s Talk
            </MagneticButton>
          </div>
          <button
            className="grid h-11 w-11 place-items-center border border-border text-text-primary lg:hidden"
            aria-label="Toggle menu"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>
      </motion.header>
      <motion.div
        className="fixed inset-0 z-[65] flex flex-col justify-center bg-bg-primary px-8 lg:hidden"
        initial={false}
        animate={{ opacity: open ? 1 : 0, pointerEvents: open ? "auto" : "none" }}
      >
        <div className="flex flex-col gap-8">
          {links.map((link) => (
            <a
              className="font-display text-5xl font-bold text-text-primary hover:text-accent"
              href={link.href}
              key={link.id}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </div>
      </motion.div>
    </>
  );
}
