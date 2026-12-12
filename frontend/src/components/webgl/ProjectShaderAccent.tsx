"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { useDeviceCapability } from "../../lib/performance";
import {
  projectFieldFragmentShader,
  projectFieldVertexShader,
} from "../../shaders/projectField";

type ProjectShaderAccentProps = {
  variant: 0 | 1 | 2;
  active: boolean;
};

function readFieldPalette() {
  const isLight = document.documentElement.dataset.theme === "light";
  return {
    surface: new THREE.Color(isLight ? "#f6f7f3" : "#0d0f13"),
    line: new THREE.Color(isLight ? "#9aa59b" : "#2f3642"),
    accent: new THREE.Color(isLight ? "#3f700a" : "#b8f36b"),
  };
}

export function ProjectShaderAccent({ variant, active }: ProjectShaderAccentProps) {
  const capability = useDeviceCapability();
  const hostRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef(active);
  const ensureLoopRef = useRef<(() => void) | null>(null);
  const [failed, setFailed] = useState(false);

  activeRef.current = active;

  const useWebGL =
    !failed &&
    capability.webglSupported &&
    !capability.reducedMotion &&
    (capability.tier === "high" || capability.tier === "medium");

  useEffect(() => {
    if (active) ensureLoopRef.current?.();
  }, [active]);

  useEffect(() => {
    const host = hostRef.current;
    if (!useWebGL || !host) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: false,
        antialias: false,
        powerPreference: "default",
      });
    } catch {
      setFailed(true);
      return;
    }

    const glCanvas = renderer.domElement;
    glCanvas.style.width = "100%";
    glCanvas.style.height = "100%";
    glCanvas.style.display = "block";
    glCanvas.setAttribute("aria-hidden", "true");
    host.appendChild(glCanvas);

    renderer.setPixelRatio(Math.min(capability.dpr, 1.5));

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const palette = readFieldPalette();

    const uniforms = {
      uTime: { value: variant * 1.4 },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uHover: { value: 0 },
      uVariant: { value: variant },
      uSurfaceColor: { value: palette.surface },
      uLineColor: { value: palette.line },
      uAccentColor: { value: palette.accent },
    };

    const geo = new THREE.PlaneGeometry(2, 2);
    const mat = new THREE.ShaderMaterial({
      vertexShader: projectFieldVertexShader,
      fragmentShader: projectFieldFragmentShader,
      uniforms,
      depthWrite: false,
    });
    scene.add(new THREE.Mesh(geo, mat));

    let disposed = false;
    let inView = false;
    let rafId = 0;
    let lastTime = performance.now();
    const targetMouse = new THREE.Vector2(0.5, 0.5);

    const syncSize = () => {
      if (!renderer || !host) return;
      const rect = host.getBoundingClientRect();
      renderer.setSize(
        Math.max(1, Math.floor(rect.width)),
        Math.max(1, Math.floor(rect.height)),
        false,
      );
      if (!rafId) renderer.render(scene, camera);
    };

    const tick = (now: number) => {
      rafId = 0;
      if (disposed || !renderer || !inView) return;

      const delta = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      const targetHover = activeRef.current ? 1 : 0;
      uniforms.uHover.value += (targetHover - uniforms.uHover.value) * 0.1;
      uniforms.uMouse.value.lerp(targetMouse, 0.12);
      if (activeRef.current || uniforms.uHover.value > 0.01) {
        uniforms.uTime.value += delta;
      }

      renderer.render(scene, camera);

      if (activeRef.current || uniforms.uHover.value > 0.008) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const ensureLoop = () => {
      if (!rafId && inView && !disposed) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(tick);
      }
    };
    ensureLoopRef.current = ensureLoop;

    const io = new IntersectionObserver(
      ([entry]) => {
        inView = Boolean(entry?.isIntersecting);
        if (inView) {
          renderer?.render(scene, camera);
          if (activeRef.current) ensureLoop();
        } else if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { threshold: 0.05 },
    );
    io.observe(host);

    const ro = new ResizeObserver(syncSize);
    ro.observe(host);

    const syncTheme = () => {
      const next = readFieldPalette();
      uniforms.uSurfaceColor.value.copy(next.surface);
      uniforms.uLineColor.value.copy(next.line);
      uniforms.uAccentColor.value.copy(next.accent);
      renderer?.render(scene, camera);
    };

    const themeObserver = new MutationObserver(syncTheme);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    window.addEventListener("portfolio-theme-change", syncTheme);

    const onPointerMove = (e: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      targetMouse.set(
        Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width)),
        Math.min(1, Math.max(0, 1 - (e.clientY - rect.top) / rect.height)),
      );
      ensureLoop();
    };

    const onContextLost = (e: Event) => {
      e.preventDefault();
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      setFailed(true);
    };

    syncSize();
    host.addEventListener("pointermove", onPointerMove, { passive: true });
    glCanvas.addEventListener("webglcontextlost", onContextLost);

    return () => {
      disposed = true;
      ensureLoopRef.current = null;
      if (rafId) window.cancelAnimationFrame(rafId);
      io.disconnect();
      ro.disconnect();
      themeObserver.disconnect();
      window.removeEventListener("portfolio-theme-change", syncTheme);
      host.removeEventListener("pointermove", onPointerMove);
      glCanvas.removeEventListener("webglcontextlost", onContextLost);
      geo.dispose();
      mat.dispose();
      renderer?.dispose();
      if (glCanvas.parentNode === host) host.removeChild(glCanvas);
    };
  }, [useWebGL, variant, capability.dpr]);

  if (!useWebGL) {
    return (
      <div
        aria-hidden="true"
        className="h-full w-full bg-[linear-gradient(120deg,var(--surface)_0%,var(--surface-elevated)_55%,var(--accent-soft)_100%)] opacity-80"
      />
    );
  }

  return <div ref={hostRef} aria-hidden="true" className="h-full w-full" />;
}

