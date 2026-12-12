"use client";

import dynamic from "next/dynamic";
import { useDeviceCapability } from "../../lib/performance";

const HeroStatisticsCanvas = dynamic(
  () => import("./HeroStatisticsCanvas").then((mod) => mod.HeroStatisticsCanvas),
  { ssr: false },
);

export function HeroBackground() {
  const capability = useDeviceCapability();
  const shouldLoadWebGL =
    capability.webglSupported &&
    !capability.reducedMotion &&
    (capability.tier === "high" || capability.tier === "medium");

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Lightweight Gaussian curve SVG fallback for low-tier / reduced-motion environments */}
      {!shouldLoadWebGL && (
        <svg
          viewBox="0 0 1200 500"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full opacity-[0.16]"
        >
          <path
            d="M0 410 C 260 408, 380 180, 620 180 C 860 180, 960 408, 1200 410"
            fill="none"
            stroke="var(--accent)"
            strokeWidth="1.25"
          />
          <path
            d="M0 430 C 240 428, 420 250, 700 250 C 920 250, 1020 428, 1200 430"
            fill="none"
            stroke="var(--line)"
            strokeWidth="1"
          />
        </svg>
      )}

      {shouldLoadWebGL && (
        <HeroStatisticsCanvas tier={capability.tier} dpr={capability.dpr} />
      )}

      <div
        className="absolute inset-x-0 bottom-0 h-36"
        style={{
          background: "linear-gradient(to bottom, transparent, var(--background))",
        }}
      />
    </div>
  );
}
