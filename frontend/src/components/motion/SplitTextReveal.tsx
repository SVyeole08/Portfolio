"use client";

import { useEffect, useRef } from "react";
import {
  ensureGsapRegistered,
  gsap,
  MOTION,
  prefersReducedMotion,
  waitForBootComplete,
} from "../../lib/gsap";

type SplitTextRevealProps = {
  text: string;
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  accentSuffix?: string;
  trigger?: "boot" | "scroll";
  delay?: number;
};

export function SplitTextReveal({
  text,
  as: Tag = "h2",
  className = "",
  accentSuffix,
  trigger = "scroll",
  delay = 0,
}: SplitTextRevealProps) {
  const rootRef = useRef<HTMLHeadingElement & HTMLParagraphElement>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el || prefersReducedMotion()) return;

    ensureGsapRegistered();
    const wordEls = el.querySelectorAll<HTMLElement>("[data-split-word]");
    if (!wordEls.length) return;

    let cancelBoot: (() => void) | null = null;
    const ctx = gsap.context(() => {
      if (trigger === "boot") {
        gsap.set(wordEls, { yPercent: 108, opacity: 0 });
        cancelBoot = waitForBootComplete(() => {
          gsap.to(wordEls, {
            yPercent: 0,
            opacity: 1,
            duration: MOTION.durationSlow,
            stagger: 0.065,
            delay,
            ease: MOTION.easeExpo,
            clearProps: "transform",
          });
        });
      } else {
        gsap.from(wordEls, {
          yPercent: 108,
          opacity: 0,
          duration: MOTION.durationBase,
          stagger: MOTION.staggerTight,
          delay,
          ease: MOTION.easeExpo,
          clearProps: "transform",
          scrollTrigger: {
            trigger: el,
            start: "top 94%",
            once: true,
          },
        });
      }
    }, rootRef);

    return () => {
      cancelBoot?.();
      ctx.revert();
    };
  }, [delay, text, trigger]);

  const words = text.split(" ");
  const fullLabel = accentSuffix ? `${text}${accentSuffix}` : text;

  return (
    <Tag ref={rootRef} className={className} aria-label={fullLabel}>
      {words.map((word, index) => {
        const isLast = index === words.length - 1;
        return (
          <span
            key={`${word}-${index}`}
            aria-hidden="true"
            className="inline-block overflow-hidden align-top"
          >
            <span data-split-word className="inline-block will-change-transform">
              {word}
              {isLast && accentSuffix ? (
                <span className="text-[var(--accent)]">{accentSuffix}</span>
              ) : null}
            </span>
            {!isLast ? "\u00A0" : null}
          </span>
        );
      })}
    </Tag>
  );
}

