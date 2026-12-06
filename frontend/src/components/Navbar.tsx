"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";

const links = [
  ["About", "#about"],
  ["Skills", "#skills"],
  ["Projects", "#projects"],
  ["GitHub", "#github"],
  ["Contact", "#contact"],
] as const;

export function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const desktop = window.matchMedia("(min-width: 768px)");
    const onChange = () => desktop.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onChange);
    return () => {
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onChange);
    };
  }, [open]);

  return (
    <header className="site-header fixed inset-x-0 top-0 z-50 border-b border-white/[.07] bg-[var(--background)]/90 backdrop-blur-md">
      <div className="container-page flex h-14 items-center justify-between">
        <a href="#home" className="-ml-2 flex h-11 items-center px-2 font-mono text-base font-bold tracking-tight">
          SY<span className="text-[var(--accent)]">.</span>
          <span className="sr-only">Back to top</span>
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-6 text-sm text-slate-400 md:flex">
          {links.map(([label, href]) => (
            <a key={href} href={href} className="py-2 transition-colors hover:text-white">
              {label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-1">
          <ThemeToggle />
          <button
            type="button"
            className="-mr-2 inline-flex h-11 w-11 items-center justify-center rounded-full text-slate-200 transition-colors hover:bg-white/[.06] md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="container-page flex max-h-[calc(100dvh-3.5rem)] flex-col overflow-y-auto border-t border-white/[.07] py-2 md:hidden"
        >
          {links.map(([label, href]) => (
            <a
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className="flex min-h-12 items-center text-base text-slate-300 transition-colors hover:text-white"
            >
              {label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
