"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { gsap, MOTION, prefersReducedMotion } from "../lib/gsap";
import { ThemeToggle } from "./ThemeToggle";

const links = [
  { label: "About", href: "#about", id: "about" },
  { label: "Skills", href: "#skills", id: "skills" },
  { label: "Projects", href: "#projects", id: "projects" },
  { label: "GitHub", href: "#github", id: "github" },
  { label: "Contact", href: "#contact", id: "contact" },
] as const;

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("");
  const [scrolled, setScrolled] = useState(false);
  const mobileNavRef = useRef<HTMLElement>(null);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ["about", "skills", "projects", "github", "contact"];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length) return;

    const visibleMap = new Map<string, number>();

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visibleMap.set(entry.target.id, entry.intersectionRatio);
          } else {
            visibleMap.delete(entry.target.id);
          }
        }

        if (window.scrollY < 140) {
          setActiveId("");
          return;
        }

        if (visibleMap.size > 0) {
          let bestId = "";
          let bestRatio = -1;
          for (const [id, ratio] of visibleMap) {
            if (ratio > bestRatio) {
              bestRatio = ratio;
              bestId = id;
            }
          }
          if (bestId) setActiveId(bestId);
        }
      },
      {
        rootMargin: "-20% 0px -45% 0px",
        threshold: [0, 0.15, 0.4, 0.7],
      },
    );

    elements.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleBtnRef.current?.focus();
      }
    };
    const desktop = window.matchMedia("(min-width: 768px)");
    const onChange = () => desktop.matches && setOpen(false);

    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onChange);

    if (mobileNavRef.current && !prefersReducedMotion()) {
      const items = mobileNavRef.current.querySelectorAll("a");
      const ctx = gsap.context(() => {
        gsap.from(items, {
          y: 12,
          opacity: 0,
          duration: MOTION.durationFast,
          stagger: 0.04,
          ease: MOTION.easeOut,
          clearProps: "transform,opacity",
        });
      }, mobileNavRef);

      return () => {
        ctx.revert();
        window.removeEventListener("keydown", onKey);
        desktop.removeEventListener("change", onChange);
      };
    }

    return () => {
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onChange);
    };
  }, [open]);

  return (
    <header
      className={`site-header fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-300 ${
        scrolled || open
          ? "border-b border-[var(--line-soft)] bg-[var(--background)]/92 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="container-page flex h-15 items-center justify-between">
        <a
          href="#home"
          className="-ml-2 flex h-11 items-center gap-2.5 px-2 font-mono text-base font-bold tracking-tight text-[var(--foreground)]"
        >
          <span>
            SY<span className="text-[var(--accent)]">.</span>
          </span>
          <span className="hidden text-[10px] font-normal tracking-[0.18em] text-[var(--subtle)] uppercase lg:inline">
            Statistics / ML
          </span>
          <span className="sr-only">Back to top</span>
        </a>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-7 text-sm text-[var(--muted)] md:flex"
        >
          {links.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? "location" : undefined}
                className={`group relative flex items-center py-2 transition-colors ${
                  isActive
                    ? "text-[var(--foreground)]"
                    : "text-[var(--muted)] hover:text-[var(--foreground)]"
                }`}
              >
                <span>{item.label}</span>
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0.5 h-[1.5px] origin-left bg-[var(--accent)] transition-transform duration-300 ${
                    isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-1.5">
          <ThemeToggle />
          <button
            ref={toggleBtnRef}
            type="button"
            className="-mr-2 inline-flex h-11 w-11 items-center justify-center rounded-full text-[var(--foreground)] transition-colors hover:bg-[var(--hover-surface)] md:hidden"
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
          ref={mobileNavRef}
          id="mobile-nav"
          aria-label="Mobile"
          className="container-page flex max-h-[calc(100dvh-3.75rem)] flex-col overflow-y-auto border-t border-[var(--line-soft)] py-3 md:hidden"
        >
          {links.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`flex min-h-12 items-center border-b border-[var(--line-soft)] text-base transition-colors last:border-b-0 ${
                  isActive
                    ? "text-[var(--accent)]"
                    : "text-[var(--foreground)] hover:text-[var(--accent)]"
                }`}
              >
                <span>{item.label}</span>
              </a>
            );
          })}
        </nav>
      )}
    </header>
  );
}
