"use client";

import "lenis/dist/lenis.css";
import { ReactLenis, useLenis } from "lenis/react";
import { useEffect, useRef, type ReactNode } from "react";
import { CustomScrollbar } from "./CustomScrollbar";

function ScrollController() {
  const lenis = useLenis();
  const didResetRef = useRef(false);

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    if (window.location.hash) {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    }
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (!lenis) return;

    const syncLoader = () => {
      if (document.documentElement.dataset.loading === "true") lenis.stop();
      else lenis.start();
    };
    syncLoader();

    const observer = new MutationObserver(syncLoader);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-loading"],
    });

    if (!didResetRef.current) {
      didResetRef.current = true;
      lenis.scrollTo(0, { immediate: true, force: true });
    }

    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!anchor) return;
      const hash = anchor.getAttribute("href");
      if (!hash || hash === "#") return;
      const section = document.querySelector<HTMLElement>(hash);
      if (!section) return;

      e.preventDefault();
      lenis.scrollTo(section, { offset: -64 });
    };

    document.addEventListener("click", handleAnchorClick);
    return () => {
      observer.disconnect();
      document.removeEventListener("click", handleAnchorClick);
    };
  }, [lenis]);

  return null;
}

export function SmoothScroll({ children }: { children: ReactNode }) {
  return (
    <ReactLenis
      root
      options={{
        lerp: 0.1,
        smoothWheel: true,
      }}
    >
      <ScrollController />
      <CustomScrollbar />
      {children}
    </ReactLenis>
  );
}
