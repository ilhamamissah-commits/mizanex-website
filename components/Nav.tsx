"use client";

import { useEffect, useState } from "react";

const LINKS = [
  { href: "#problem", label: "Problem" },
  { href: "#solution", label: "Solution" },
  { href: "#architecture", label: "Architecture" },
  { href: "#packaging", label: "Packaging Intelligence" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled ? "border-b border-rail/60 bg-void/85 backdrop-blur-md" : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-6 sm:px-10 lg:px-16">
        <a href="#top" className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-signal-green shadow-[0_0_8px_2px_rgba(74,242,161,0.7)]" />
          <span className="font-display text-sm font-semibold tracking-[0.15em] text-paper">
            MIZANEX
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="font-mono text-[11px] tracking-[0.15em] text-mist transition-colors hover:text-signal-blue"
            >
              {l.label.toUpperCase()}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="rounded-full border border-signal-blue/40 px-4 py-1.5 font-mono text-[11px] tracking-[0.15em] text-signal-blue transition-colors hover:bg-signal-blue/10"
        >
          REQUEST ACCESS
        </a>
      </div>
    </header>
  );
}
