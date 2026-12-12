"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import type { CapabilityTier } from "../../lib/performance";
import {
  densityCurveFragmentShader,
  densityCurveVertexShader,
  regressionPointsFragmentShader,
  regressionPointsVertexShader,
} from "../../shaders/statisticsField";

type HeroStatisticsCanvasProps = {
  tier: CapabilityTier;
  dpr: number;
};

function readThemePalette() {
  const isLight = document.documentElement.dataset.theme === "light";
  return {
    isLight,
    base: new THREE.Color(isLight ? "#606e62" : "#596370"),
    accent: new THREE.Color(isLight ? "#3f700a" : "#b8f36b"),
  };
}

// Deterministic pseudo-random helper for reproducible Box-Muller Gaussian samples
function hash01(seed: number) {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

function gaussianSample(seed: number) {
  const u1 = Math.max(0.0001, hash01(seed));
  const u2 = hash01(seed + 19.37);
  return Math.sqrt(-2.0 * Math.log(u1)) * Math.cos(2.0 * Math.PI * u2);
}

export function HeroStatisticsCanvas({ tier, dpr }: HeroStatisticsCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || tier === "low" || tier === "reduced") return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: tier === "high",
        alpha: true,
        powerPreference: "high-performance",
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
    container.appendChild(glCanvas);

    renderer.setPixelRatio(Math.min(dpr, tier === "high" ? 1.75 : 1.3));
    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 40);
    camera.position.set(-0.3, 1.95, 6.4);
    camera.lookAt(0.45, 0.35, -0.3);

    const palette = readThemePalette();

    // 1. Family of Normal / Posterior Probability Density Ridgelines
    const curveCount = tier === "high" ? 20 : 12;
    const segmentsPerCurve = tier === "high" ? 104 : 68;
    const totalLineVerts = curveCount * segmentsPerCurve * 2;

    const linePositions = new Float32Array(totalLineVerts * 3);
    const curveIndices = new Float32Array(totalLineVerts);
    const curveMus = new Float32Array(totalLineVerts);
    const curveSigmas = new Float32Array(totalLineVerts);

    let vCursor = 0;
    const xMin = -6.4;
    const xMax = 6.4;
    const zMin = -3.4;
    const zMax = 1.4;

    for (let c = 0; c < curveCount; c++) {
      const t = curveCount > 1 ? c / (curveCount - 1) : 0.5;
      const z = zMin + t * (zMax - zMin);
      const baseY = -0.35 + (1 - t) * 0.28;
      // Progression from wider prior spread to tighter posterior distribution
      const mu = -0.9 + t * 2.1 + Math.sin(t * Math.PI * 1.4) * 0.45;
      const sigma = 1.55 - t * 0.72;

      for (let s = 0; s < segmentsPerCurve; s++) {
        const x0 = xMin + (s / segmentsPerCurve) * (xMax - xMin);
        const x1 = xMin + ((s + 1) / segmentsPerCurve) * (xMax - xMin);

        linePositions[vCursor * 3] = x0;
        linePositions[vCursor * 3 + 1] = baseY;
        linePositions[vCursor * 3 + 2] = z;
        curveIndices[vCursor] = t;
        curveMus[vCursor] = mu;
        curveSigmas[vCursor] = sigma;
        vCursor++;

        linePositions[vCursor * 3] = x1;
        linePositions[vCursor * 3 + 1] = baseY;
        linePositions[vCursor * 3 + 2] = z;
        curveIndices[vCursor] = t;
        curveMus[vCursor] = mu;
        curveSigmas[vCursor] = sigma;
        vCursor++;
      }
    }

    const curvesGeo = new THREE.BufferGeometry();
    curvesGeo.setAttribute("position", new THREE.BufferAttribute(linePositions, 3));
    curvesGeo.setAttribute("aCurveIndex", new THREE.BufferAttribute(curveIndices, 1));
    curvesGeo.setAttribute("aMu", new THREE.BufferAttribute(curveMus, 1));
    curvesGeo.setAttribute("aSigma", new THREE.BufferAttribute(curveSigmas, 1));

    const curveUniforms = {
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uHover: { value: 0 },
      uScroll: { value: 0 },
      uBaseColor: { value: palette.base.clone() },
      uAccentColor: { value: palette.accent.clone() },
      uTheme: { value: palette.isLight ? 1.0 : 0.0 },
      uOpacity: { value: 0.0 },
    };

    const curvesMat = new THREE.ShaderMaterial({
      vertexShader: densityCurveVertexShader,
      fragmentShader: densityCurveFragmentShader,
      uniforms: curveUniforms,
      transparent: true,
      depthWrite: false,
    });

    const curvesMesh = new THREE.LineSegments(curvesGeo, curvesMat);
    scene.add(curvesMesh);

    // 2. Correlated Regression Scatter Cloud (Box-Muller Gaussian residuals)
    const sampleCount = tier === "high" ? 200 : 100;
    const samplePositions = new Float32Array(sampleCount * 3);
    const sampleResiduals = new Float32Array(sampleCount);
    const samplePhases = new Float32Array(sampleCount);

    for (let i = 0; i < sampleCount; i++) {
      const u = (i / sampleCount) * 2 - 1;
      const x = u * 5.2 + (hash01(i + 3.1) - 0.5) * 0.45;
      const trendY = 0.22 * x + 0.18 * Math.sin(x * 0.55) + 0.15;
      const eps = gaussianSample(i * 2.7 + 1.0) * 0.48;
      const z = (hash01(i * 4.3 + 9.2) - 0.5) * 3.8 - 0.6;

      samplePositions[i * 3] = x;
      samplePositions[i * 3 + 1] = trendY + eps;
      samplePositions[i * 3 + 2] = z;
      sampleResiduals[i] = Math.min(1.0, Math.abs(eps) / 1.15);
      samplePhases[i] = (i * 0.67) % (Math.PI * 2);
    }

    const pointsGeo = new THREE.BufferGeometry();
    pointsGeo.setAttribute("position", new THREE.BufferAttribute(samplePositions, 3));
    pointsGeo.setAttribute("aResidual", new THREE.BufferAttribute(sampleResiduals, 1));
    pointsGeo.setAttribute("aPhase", new THREE.BufferAttribute(samplePhases, 1));

    const pointsUniforms = {
      uTime: { value: 0 },
      uPixelRatio: { value: renderer.getPixelRatio() },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uHover: { value: 0 },
      uScroll: { value: 0 },
      uBaseColor: { value: palette.base.clone() },
      uAccentColor: { value: palette.accent.clone() },
      uOpacity: { value: 0.0 },
    };

    const pointsMat = new THREE.ShaderMaterial({
      vertexShader: regressionPointsVertexShader,
      fragmentShader: regressionPointsFragmentShader,
      uniforms: pointsUniforms,
      transparent: true,
      depthWrite: false,
    });

    const pointsMesh = new THREE.Points(pointsGeo, pointsMat);
    scene.add(pointsMesh);

    // 3. Fitted Regression Trend Curve & Confidence Rail (±1σ)
    const trendSegments = 72;
    const trendPositions = new Float32Array(trendSegments * 2 * 3 * 3);
    let tCursor = 0;
    const offsets = [0, 0.58, -0.58];
    for (const offset of offsets) {
      for (let s = 0; s < trendSegments; s++) {
        const x0 = -5.4 + (s / trendSegments) * 10.8;
        const x1 = -5.4 + ((s + 1) / trendSegments) * 10.8;
        const y0 = 0.22 * x0 + 0.18 * Math.sin(x0 * 0.55) + 0.15 + offset;
        const y1 = 0.22 * x1 + 0.18 * Math.sin(x1 * 0.55) + 0.15 + offset;

        trendPositions[tCursor++] = x0;
        trendPositions[tCursor++] = y0;
        trendPositions[tCursor++] = -0.3;

        trendPositions[tCursor++] = x1;
        trendPositions[tCursor++] = y1;
        trendPositions[tCursor++] = -0.3;
      }
    }

    const trendGeo = new THREE.BufferGeometry();
    trendGeo.setAttribute("position", new THREE.BufferAttribute(trendPositions, 3));
    const trendMat = new THREE.LineBasicMaterial({
      color: palette.accent.clone(),
      transparent: true,
      opacity: palette.isLight ? 0.2 : 0.16,
      depthWrite: false,
    });
    const trendLine = new THREE.LineSegments(trendGeo, trendMat);
    scene.add(trendLine);

    const resize = () => {
      if (!renderer || !container) return;
      const rect = container.getBoundingClientRect();
      const width = Math.max(1, Math.floor(rect.width));
      const height = Math.max(1, Math.floor(rect.height));
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };

    resize();

    const targetMouse = new THREE.Vector2(0, 0);
    const currentMouse = new THREE.Vector2(0, 0);
    let targetHover = 0;
    let currentHover = 0;
    let inView = true;
    let tabVisible = !document.hidden;
    let contextLost = false;
    let rafId = 0;
    let lastTime = performance.now();
    let elapsed = 0;

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      if (nx >= -1.1 && nx <= 1.1 && ny >= -1.1 && ny <= 1.1) {
        targetMouse.set(nx, ny);
        targetHover = 1;
      } else {
        targetHover = 0;
      }
    };

    const handlePointerLeave = () => {
      targetHover = 0;
    };

    const handleScroll = () => {
      const progress = Math.min(1, Math.max(0, window.scrollY / Math.max(window.innerHeight, 1)));
      curveUniforms.uScroll.value = progress;
      pointsUniforms.uScroll.value = progress;
      trendLine.position.y = -progress * 0.35;
    };

    const syncTheme = () => {
      const next = readThemePalette();
      curveUniforms.uBaseColor.value.copy(next.base);
      curveUniforms.uAccentColor.value.copy(next.accent);
      curveUniforms.uTheme.value = next.isLight ? 1.0 : 0.0;
      pointsUniforms.uBaseColor.value.copy(next.base);
      pointsUniforms.uAccentColor.value.copy(next.accent);
      trendMat.color.copy(next.accent);
      trendMat.opacity = next.isLight ? 0.2 : 0.16;
      if (renderer && inView && !contextLost) {
        renderer.render(scene, camera);
      }
    };

    const renderFrame = (now: number) => {
      rafId = 0;
      if (!inView || !tabVisible || contextLost || !renderer) return;

      const delta = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      elapsed += delta;

      currentMouse.lerp(targetMouse, 0.065);
      currentHover += (targetHover - currentHover) * 0.06;

      if (curveUniforms.uOpacity.value < 1) {
        const nextOpacity = Math.min(1, curveUniforms.uOpacity.value + delta * 1.1);
        curveUniforms.uOpacity.value = nextOpacity;
        pointsUniforms.uOpacity.value = nextOpacity;
      }

      curveUniforms.uTime.value = elapsed;
      curveUniforms.uMouse.value.copy(currentMouse);
      curveUniforms.uHover.value = currentHover;

      pointsUniforms.uTime.value = elapsed;
      pointsUniforms.uMouse.value.copy(currentMouse);
      pointsUniforms.uHover.value = currentHover;

      camera.position.x = -0.3 + currentMouse.x * 0.28 * currentHover;
      camera.position.y = 1.95 + currentMouse.y * 0.14 * currentHover;
      camera.lookAt(0.45, 0.35, -0.3);

      renderer.render(scene, camera);
      rafId = window.requestAnimationFrame(renderFrame);
    };

    const startLoop = () => {
      if (!rafId && inView && tabVisible && !contextLost) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    const stopLoop = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        inView = Boolean(entry?.isIntersecting);
        if (inView) startLoop();
        else stopLoop();
      },
      { threshold: 0.02 },
    );
    io.observe(container);

    const ro = new ResizeObserver(resize);
    ro.observe(container);

    const themeObserver = new MutationObserver(syncTheme);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    const onVisibilityChange = () => {
      tabVisible = !document.hidden;
      if (tabVisible) startLoop();
      else stopLoop();
    };

    const onContextLost = (e: Event) => {
      e.preventDefault();
      contextLost = true;
      stopLoop();
      setFailed(true);
    };

    const onContextRestored = () => {
      contextLost = false;
      setFailed(false);
      startLoop();
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("pointerleave", handlePointerLeave);
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("portfolio-theme-change", syncTheme);
    document.addEventListener("visibilitychange", onVisibilityChange);
    glCanvas.addEventListener("webglcontextlost", onContextLost);
    glCanvas.addEventListener("webglcontextrestored", onContextRestored);

    startLoop();

    return () => {
      stopLoop();
      io.disconnect();
      ro.disconnect();
      themeObserver.disconnect();
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerleave", handlePointerLeave);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("portfolio-theme-change", syncTheme);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      glCanvas.removeEventListener("webglcontextlost", onContextLost);
      glCanvas.removeEventListener("webglcontextrestored", onContextRestored);

      curvesGeo.dispose();
      curvesMat.dispose();
      pointsGeo.dispose();
      pointsMat.dispose();
      trendGeo.dispose();
      trendMat.dispose();
      renderer?.dispose();
      if (glCanvas.parentNode === container) {
        container.removeChild(glCanvas);
      }
    };
  }, [tier, dpr]);

  if (failed || tier === "low" || tier === "reduced") {
    return null;
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 opacity-95"
    />
  );
}

