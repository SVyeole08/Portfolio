"use client";

import { useEffect, useState } from "react";

export type CapabilityTier = "high" | "medium" | "low" | "reduced";

export type DeviceCapability = {
  tier: CapabilityTier;
  webglSupported: boolean;
  reducedMotion: boolean;
  isCoarsePointer: boolean;
  dpr: number;
};

const DEFAULT_CAPABILITY: DeviceCapability = {
  tier: "low",
  webglSupported: false,
  reducedMotion: false,
  isCoarsePointer: false,
  dpr: 1,
};

let cachedWebGLSupport: boolean | null = null;

export function detectWebGLSupport(): boolean {
  if (typeof window === "undefined") return false;
  if (cachedWebGLSupport !== null) return cachedWebGLSupport;

  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2", { failIfMajorPerformanceCaveat: true }) ||
      canvas.getContext("webgl", { failIfMajorPerformanceCaveat: true }) ||
      canvas.getContext("experimental-webgl");

    cachedWebGLSupport = Boolean(gl);
  } catch {
    cachedWebGLSupport = false;
  }

  return cachedWebGLSupport;
}

export function evaluateDeviceCapability(): DeviceCapability {
  if (typeof window === "undefined") return DEFAULT_CAPABILITY;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
  const webglSupported = detectWebGLSupport();

  if (reducedMotion) {
    return {
      tier: "reduced",
      webglSupported,
      reducedMotion: true,
      isCoarsePointer,
      dpr: 1,
    };
  }

  const nav = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean };
  };

  const cores = nav.hardwareConcurrency ?? 4;
  const memory = nav.deviceMemory ?? 8;
  const saveData = Boolean(nav.connection?.saveData);
  const rawDpr = window.devicePixelRatio || 1;

  if (!webglSupported || saveData || cores <= 2 || memory <= 2) {
    return {
      tier: "low",
      webglSupported,
      reducedMotion: false,
      isCoarsePointer,
      dpr: 1,
    };
  }

  if (isCoarsePointer || cores <= 4 || memory <= 4 || window.innerWidth < 768) {
    return {
      tier: "medium",
      webglSupported,
      reducedMotion: false,
      isCoarsePointer,
      dpr: Math.min(rawDpr, 1.35),
    };
  }

  return {
    tier: "high",
    webglSupported,
    reducedMotion: false,
    isCoarsePointer,
    dpr: Math.min(rawDpr, 1.75),
  };
}

export function useDeviceCapability(): DeviceCapability {
  const [capability, setCapability] = useState<DeviceCapability>(DEFAULT_CAPABILITY);

  useEffect(() => {
    const sync = () => setCapability(evaluateDeviceCapability());
    sync();

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointerQuery = window.matchMedia("(pointer: coarse)");

    motionQuery.addEventListener("change", sync);
    pointerQuery.addEventListener("change", sync);
    window.addEventListener("resize", sync, { passive: true });

    return () => {
      motionQuery.removeEventListener("change", sync);
      pointerQuery.removeEventListener("change", sync);
      window.removeEventListener("resize", sync);
    };
  }, []);

  return capability;
}

