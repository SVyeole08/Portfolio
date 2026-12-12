"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "../../lib/gsap";

type ShaderPortraitProps = {
  src: string;
  alt: string;
};

export function ShaderPortrait({ src, alt }: ShaderPortraitProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const sheenRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const frame = frameRef.current;
    const media = mediaRef.current;
    const sheen = sheenRef.current;

    if (
      !frame ||
      !media ||
      !sheen ||
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches ||
      prefersReducedMotion()
    ) {
      return;
    }

    const mediaX = gsap.quickTo(media, "x", { duration: 0.65, ease: "power3.out" });
    const mediaY = gsap.quickTo(media, "y", { duration: 0.65, ease: "power3.out" });
    const mediaScaleX = gsap.quickTo(media, "scaleX", { duration: 0.75, ease: "power3.out" });
    const mediaScaleY = gsap.quickTo(media, "scaleY", { duration: 0.75, ease: "power3.out" });
    const sheenOpacity = gsap.quickTo(sheen, "opacity", { duration: 0.45, ease: "power2.out" });

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const rect = frame.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;

      const nx = (e.clientX - rect.left) / rect.width;
      const ny = (e.clientY - rect.top) / rect.height;

      // Subtle micro-parallax (±3.5px) without distorting the portrait
      mediaX((0.5 - nx) * 7);
      mediaY((0.5 - ny) * 7);
      mediaScaleX(1.022);
      mediaScaleY(1.022);

      sheen.style.background = `radial-gradient(240px circle at ${(nx * 100).toFixed(1)}% ${(ny * 100).toFixed(1)}%, rgba(255, 255, 255, 0.085), transparent 70%)`;
      sheenOpacity(1);
    };

    const onLeave = () => {
      mediaX(0);
      mediaY(0);
      mediaScaleX(1);
      mediaScaleY(1);
      sheenOpacity(0);
    };

    frame.addEventListener("pointermove", onMove, { passive: true });
    frame.addEventListener("pointerleave", onLeave);

    return () => {
      frame.removeEventListener("pointermove", onMove);
      frame.removeEventListener("pointerleave", onLeave);
      gsap.set(media, { clearProps: "x,y,scaleX,scaleY" });
      gsap.set(sheen, { clearProps: "opacity" });
    };
  }, []);

  return (
    <div
      ref={frameRef}
      className="group relative aspect-[4/5] overflow-hidden rounded-[10px] border border-[var(--line)] bg-[var(--surface)] shadow-[var(--shadow-glow)] transition-colors duration-300 hover:border-[var(--accent-border)]"
    >
      <div
        ref={mediaRef}
        className="relative h-full w-full will-change-transform"
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority
          fetchPriority="high"
          sizes="(max-width: 399px) 240px, (max-width: 1023px) 280px, 340px"
          className="object-cover object-[center_52%]"
        />
      </div>

      {/* Subtle studio light sheen on hover */}
      <div
        ref={sheenRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0"
      />

      {/* Subtle vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_58%,rgba(0,0,0,0.22)_100%)]"
      />

      {/* Precision corner registration ticks */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-2.5 top-2.5 h-3 w-3 border-l border-t border-[var(--accent)]/50 transition-all duration-300 group-hover:h-3.5 group-hover:w-3.5 group-hover:border-[var(--accent)]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2.5 right-2.5 h-3 w-3 border-b border-r border-[var(--accent)]/50 transition-all duration-300 group-hover:h-3.5 group-hover:w-3.5 group-hover:border-[var(--accent)]"
      />
      <div className="pointer-events-none absolute inset-0 rounded-[10px] ring-1 ring-inset ring-white/5" />
    </div>
  );
}
