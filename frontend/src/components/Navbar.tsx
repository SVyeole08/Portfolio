"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  ["About", "#about"], ["Skills", "#skills"], ["Projects", "#projects"], ["GitHub", "#github"], ["Contact", "#contact"],
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const desktop = window.matchMedia("(min-width: 768px)");
    const onChange = (e: MediaQueryListEvent) => e.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onChange);
    return () => {
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onChange);
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[.07] bg-[#0a0b0d]/90 pt-[env(safe-area-inset-top)] backdrop-blur-md">
      <div className="container-page flex h-14 items-center justify-between">
        <a href="#home" className="font-mono text-base font-bold tracking-tight">SY<span className="text-[var(--accent)]">.</span></a>
        <nav aria-label="Primary" className="hidden items-center gap-6 text-sm text-slate-500 md:flex">
          {links.map(([label, href]) => <a key={href} href={href} className="transition hover:text-white">{label}</a>)}
        </nav>
        <button
          type="button"
          className="-mr-2 inline-flex h-10 w-10 items-center justify-center rounded-full text-slate-200 transition hover:bg-white/[.05] md:hidden"
          onClick={() => setOpen(v => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-nav"
        >
          {open ? <X size={20}/> : <Menu size={20}/>}
        </button>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="container-page flex flex-col border-t border-white/[.07] py-2 md:hidden">
          {links.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)} className="py-3 text-base text-slate-300 transition hover:text-white">
              {label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
