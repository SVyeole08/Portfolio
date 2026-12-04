"use client";

import React, { useEffect, useState } from "react";

interface TokenDecoderProps {
  children: React.ReactNode;
  text?: string;
  subtitle?: string;
  onlyOncePerSession?: boolean;
  onComplete?: () => void;
}

type LoadingMode = "checking" | "decoder" | "skeleton";

const DURATION = 2000;
const FADE_START = 1950;
const SESSION_KEY = "ai_loader_shown";
const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*<>[]{}";

function HomeSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading portfolio content"
      className="fixed inset-0 z-[100] min-h-[100svh] overflow-y-auto bg-[var(--background)] text-[var(--foreground)]"
    ></div>
  );
}

export function TokenDecoderLoader({
  children,
  text = "SARVADNYA YEOLE",
  subtitle = "PORTFOLIO",
  onlyOncePerSession = true,
  onComplete,
}: TokenDecoderProps) {
  const [isComplete, setIsComplete] = useState(false);
  const [isFading, setIsFading] = useState(false);
  const [displayText, setDisplayText] = useState("");
  const [progress, setProgress] = useState(0);
  const [loadingMode, setLoadingMode] = useState<LoadingMode>("checking");

  useEffect(() => {
    let decodeInterval: number | undefined;
    let progressInterval: number | undefined;
    let fadeTimer: number | undefined;
    let completeTimer: number | undefined;

    const complete = () => {
      setIsComplete(true);
      onComplete?.();
    };

    setLoadingMode("decoder");

    let iteration = 0;
    decodeInterval = window.setInterval(() => {
      setDisplayText(
        text
          .split("")
          .map((character, index) => {
            if (character === " ") return " ";
            if (index < iteration) return text[index];
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
          .join(""),
      );
      iteration = Math.min(iteration + 0.5, text.length);
    }, 45);

    progressInterval = window.setInterval(() => {
      setProgress((current) => Math.min(current + 1, 100));
    }, DURATION / 100);

    fadeTimer = window.setTimeout(() => setIsFading(true), FADE_START);
    completeTimer = window.setTimeout(() => {
      if (decodeInterval !== undefined) window.clearInterval(decodeInterval);
      if (progressInterval !== undefined)
        window.clearInterval(progressInterval);

      setProgress(100);
      complete();
    }, DURATION);

    return () => {
      if (decodeInterval !== undefined) window.clearInterval(decodeInterval);
      if (progressInterval !== undefined)
        window.clearInterval(progressInterval);
      if (fadeTimer !== undefined) window.clearTimeout(fadeTimer);
      if (completeTimer !== undefined) window.clearTimeout(completeTimer);
    };
  }, [text, onlyOncePerSession, onComplete]);

  if (isComplete) return <>{children}</>;

  if (loadingMode === "checking") {
    return (
      <div
        aria-hidden="true"
        className="fixed inset-0 z-[100] min-h-[100svh] bg-[var(--background)]"
      />
    );
  }

  if (loadingMode === "skeleton") return <HomeSkeleton />;

  return (
    <div
      aria-label="Loading portfolio"
      aria-live="polite"
      role="status"
      className={`fixed inset-0 z-[100] flex min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-[var(--background)] px-5 text-[var(--foreground)] transition-opacity duration-[350ms] ${
        isFading ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--accent)]/[0.045] blur-[100px]" />

      <div className="relative flex w-full max-w-[440px] flex-col items-center">
        <div className="mb-8 flex items-center gap-2.5">
          <span className="font-mono text-[10px] font-medium uppercase tracking-[0.28em] text-[var(--muted)]">
            {subtitle}
          </span>
        </div>

        <div className="min-h-[48px] text-center font-mono text-2xl font-semibold tracking-[0.12em] text-[var(--accent)] sm:text-3xl">
          {displayText ||
            text
              .split("")
              .map((c) => (c === " " ? " " : "·"))
              .join("")}
          <span className="ml-1 inline-block animate-pulse text-[var(--foreground)]">
            _
          </span>
        </div>

        <p className="mt-3 text-[10px] uppercase tracking-[0.2em] text-[var(--subtle)]">
          Statistics <span className="px-1.5 text-[var(--accent)]">×</span> Data{" "}
          <span className="px-1.5 text-[var(--accent)]">×</span> AI
        </p>

        <div className="mt-12 w-full">
          <div className="mb-2.5 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em]">
            <span className="text-[var(--muted)]">Preparing experience</span>
            <span className="tabular-nums text-[var(--accent)]">
              {String(Math.round(progress)).padStart(2, "0")}%
            </span>
          </div>
          <div className="h-[2px] w-full overflow-hidden bg-white/[0.09]">
            <div
              className="h-full bg-[var(--accent)] shadow-[0_0_12px_rgba(184,243,107,0.45)] transition-[width] duration-100 ease-linear"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="mt-5 flex w-full items-center justify-between font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--subtle)]">
          <span>SY / Portfolio</span>
          <span className="flex items-center gap-2">
            <span className="h-1 w-1 animate-pulse rounded-full bg-[var(--accent)]" />
            Initializing
          </span>
        </div>
      </div>
    </div>
  );
}
