"use client";

import { useEffect, useRef, type ReactNode } from "react";
import {
  ensureGsapRegistered,
  gsap,
  MOTION,
  prefersReducedMotion,
} from "../../lib/gsap";

type SectionRevealProps = {
  children: ReactNode;
  className?: string;
  staggerSelector?: string;
  delay?: number;
  y?: number;
  duration?: number;
  stagger?: number;
  start?: string;
};

export function SectionReveal({
  children,
  className = "",
  staggerSelector,
  delay = 0,
  y = 16,
  duration = 0.52,
  stagger = 0.045,
  start = "top 94%",
}: SectionRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      const targets = staggerSelector
        ? el.querySelectorAll<HTMLElement>(staggerSelector)
        : [el];

      if (!targets.length) return;

      gsap.from(targets, {
        y,
        opacity: 0,
        duration,
        delay,
        stagger: staggerSelector ? stagger : 0,
        ease: MOTION.easeOut,
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: el,
          start,
          once: true,
        },
      });
    }, ref);

    return () => ctx.revert();
  }, [delay, duration, stagger, staggerSelector, start, y]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
