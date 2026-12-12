"use client";

import { useLayoutEffect, type ReactNode } from "react";

declare global {
  interface Window {
    __portfolioHydrated?: boolean;
    __bootLoaderStarted?: boolean;
    __portfolioBootComplete?: boolean;
  }
}

interface TokenDecoderProps {
  children: ReactNode;
  text?: string;
  subtitle?: string;
  onlyOncePerSession?: boolean;
  onComplete?: () => void;
}

export function TokenDecoderLoader({ children, onComplete }: TokenDecoderProps) {
  useLayoutEffect(() => {
    window.__portfolioHydrated = true;
    window.dispatchEvent(new Event("portfolio-hydrated"));
    onComplete?.();
  }, [onComplete]);

  return children;
}
