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
};

export function SectionReveal({
  children,
  className = "",
  staggerSelector,
  delay = 0,
  y = 22,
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
        duration: MOTION.durationBase,
        delay,
        stagger: staggerSelector ? MOTION.staggerBase : 0,
        ease: MOTION.easeOut,
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: el,
          start: "top 86%",
          once: true,
        },
      });
    }, ref);

    return () => ctx.revert();
  }, [delay, staggerSelector, y]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

