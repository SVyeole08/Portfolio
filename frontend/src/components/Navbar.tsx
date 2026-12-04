"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  ["About", "#about"], ["Skills", "#skills"], ["Projects", "#projects"], ["GitHub", "#github"], ["Contact", "#contact"],
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[.07] bg-[#0a0b0d]/90 backdrop-blur-md">
      <div className="container-page flex h-14 items-center justify-between">
        <a href="#home" className="font-mono text-base font-bold tracking-tight">SY<span className="text-[var(--accent)]">.</span></a>
        <nav className="hidden items-center gap-6 text-sm text-slate-500 md:flex">
          {links.map(([label, href]) => <a key={href} href={href} className="transition hover:text-white">{label}</a>)}
        </nav>
        <button className="md:hidden" onClick={() => setOpen(v => !v)} aria-label="Toggle menu">{open ? <X size={19}/> : <Menu size={19}/>}</button>
      </div>
      {open && <nav className="container-page flex flex-col gap-3 border-t border-white/[.07] py-4 md:hidden">
        {links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)} className="text-base text-slate-300">{label}</a>)}
      </nav>}
    </header>
  );
}
