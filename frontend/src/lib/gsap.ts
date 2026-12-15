"use client";

import gsap from "gsap";
import { Flip } from "gsap/Flip";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";

let registered = false;

export function ensureGsapRegistered() {
  if (typeof window === "undefined" || registered) return;
  gsap.registerPlugin(Flip, ScrollTrigger, ScrollToPlugin);
  ScrollTrigger.config({ ignoreMobileResize: true });
  registered = true;
}

export const MOTION = {
  easeOut: "power3.out",
  easeExpo: "expo.out",
  easeInOut: "power2.inOut",
  durationFast: 0.35,
  durationBase: 0.72,
  durationSlow: 1.05,
  staggerTight: 0.045,
  staggerBase: 0.08,
} as const;

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function waitForBootComplete(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};

  const win = window as Window & { __portfolioBootComplete?: boolean };
  const isStillLoading =
    document.documentElement.dataset.loading === "true" && !win.__portfolioBootComplete;

  if (!isStillLoading || prefersReducedMotion()) {
    callback();
    return () => {};
  }

  let done = false;
  const run = () => {
    if (done) return;
    done = true;
    callback();
  };

  window.addEventListener("portfolio-boot-complete", run, { once: true });
  const fallback = window.setTimeout(run, 2400);

  return () => {
    done = true;
    window.removeEventListener("portfolio-boot-complete", run);
    window.clearTimeout(fallback);
  };
}

export { Flip, gsap, ScrollTrigger };

