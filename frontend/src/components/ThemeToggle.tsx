"use client";

import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";

type Theme = "light" | "dark";

type ViewTransitionLike = {
  ready: Promise<void>;
};

type DocumentWithViewTransition = Document & {
  startViewTransition?: (updateCallback: () => void) => ViewTransitionLike;
};

const THEME_STORAGE_KEY = "portfolio-theme";

function updateThemeColor(theme: Theme) {
  const themeColor = document.querySelector('meta[name="theme-color"]');
  themeColor?.setAttribute("content", theme === "light" ? "#f6f4ef" : "#09090b");
}

function HorizonDawnIcon({ active }: { active: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`pointer-events-none absolute h-[18px] w-[18px] transition-all duration-300 ease-out ${
        active
          ? "translate-y-0 scale-100 opacity-100"
          : "translate-y-1.5 scale-75 opacity-0"
      }`}
    >
      <path d="M12 5.5v2.25" />
      <path d="M6.5 15.5a5.5 5.5 0 0 1 11 0" />
      <path d="M3.25 15.5h17.5" />
      <path d="M7.5 18.75h9" />
    </svg>
  );
}

function EclipseOrbitIcon({ active }: { active: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`pointer-events-none absolute h-[18px] w-[18px] transition-all duration-300 ease-out ${
        active
          ? "rotate-0 scale-100 opacity-100"
          : "rotate-45 scale-75 opacity-0"
      }`}
    >
      <circle cx="10.5" cy="12.5" r="5.5" />
      <path d="M13.5 7.35a5.5 5.5 0 1 1 0 10.3" />
      <circle cx="18.25" cy="6.25" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("dark");
  const buttonRef = useRef<HTMLButtonElement>(null);
  const fallbackTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const savedTheme =
      document.documentElement.dataset.theme === "light" ? "light" : "dark";
    setTheme(savedTheme);
    updateThemeColor(savedTheme);

    return () => {
      if (fallbackTimerRef.current) {
        window.clearTimeout(fallbackTimerRef.current);
      }
    };
  }, []);

  function applyTheme(nextTheme: Theme) {
    document.documentElement.dataset.theme = nextTheme;
    document.documentElement.style.colorScheme = nextTheme;
    setTheme(nextTheme);
    updateThemeColor(nextTheme);
    window.dispatchEvent(new CustomEvent("portfolio-theme-change", { detail: nextTheme }));

    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    } catch (error) {
      console.warn("Could not save the theme preference.", error);
    }
  }

  function runFallbackTransition(nextTheme: Theme, reducedMotion: boolean) {
    if (!reducedMotion) {
      document.documentElement.classList.add("theme-transitioning");
      if (fallbackTimerRef.current) {
        window.clearTimeout(fallbackTimerRef.current);
      }
      fallbackTimerRef.current = window.setTimeout(() => {
        document.documentElement.classList.remove("theme-transitioning");
      }, 380);
    }
    applyTheme(nextTheme);
  }

  function toggleTheme() {
    const nextTheme: Theme =
      document.documentElement.dataset.theme === "light" ? "dark" : "light";

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
    const doc = document as DocumentWithViewTransition;

    // On mobile/coarse devices, skip View Transitions API (which can stall with fixed blur/WebGL)
    if (typeof doc.startViewTransition === "function" && !reducedMotion && !isCoarsePointer) {
      try {
        const rect = buttonRef.current?.getBoundingClientRect();
        const x = rect ? rect.left + rect.width / 2 : window.innerWidth / 2;
        const y = rect ? rect.top + rect.height / 2 : 28;
        const endRadius = Math.hypot(
          Math.max(x, window.innerWidth - x),
          Math.max(y, window.innerHeight - y),
        );

        const transition = doc.startViewTransition(() => {
          flushSync(() => {
            applyTheme(nextTheme);
          });
        });

        transition.ready
          .then(() => {
            document.documentElement.animate(
              {
                clipPath: [
                  `circle(0px at ${x}px ${y}px)`,
                  `circle(${endRadius}px at ${x}px ${y}px)`,
                ],
              },
              {
                duration: 560,
                easing: "cubic-bezier(0.22, 1, 0.36, 1)",
                pseudoElement: "::view-transition-new(root)",
              },
            );
          })
          .catch(() => {});
        return;
      } catch {
        runFallbackTransition(nextTheme, reducedMotion);
        return;
      }
    }

    runFallbackTransition(nextTheme, reducedMotion);
  }

  const nextTheme = theme === "dark" ? "light" : "dark";

  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${nextTheme} mode`}
      title={`Switch to ${nextTheme} mode`}
      className="relative z-10 inline-flex h-10 w-10 touch-manipulation items-center justify-center rounded-full border border-[var(--line)] text-[var(--muted)] transition-colors duration-200 hover:border-[var(--accent-border)] hover:bg-[var(--hover-surface)] hover:text-[var(--accent)]"
    >
      <HorizonDawnIcon active={theme === "dark"} />
      <EclipseOrbitIcon active={theme === "light"} />
    </button>
  );
}
