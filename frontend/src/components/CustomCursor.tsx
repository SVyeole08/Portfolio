"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, prefersReducedMotion } from "../lib/gsap";

const INTERACTIVE_TARGETS =
  "a, button, input, textarea, select, summary, [role='button'], [data-cursor-hover]";
const VIEW_TARGETS = "[data-cursor-view]";
const PREVIEW_TARGETS = "[data-cursor-preview]";
const TEXT_TARGETS = "p, h1, h2, h3, h4, blockquote, code";
const EMBED_TARGETS = "object, iframe, embed, video";

const PREVIEW_WIDTH = 280;
const PREVIEW_HEIGHT = 208;
const VIEWPORT_PAD = 16;

type CursorPreview = {
  url: string;
  title: string;
  eyebrow: string;
};

function getHostname(url: string): string {
  try {
    return new URL(url).hostname;
  } catch {
    return url;
  }
}

function getClampedPreviewPosition(x: number, y: number) {
  const vw = window.innerWidth;
  const vh = window.innerHeight;

  const preferLeft = x + PREVIEW_WIDTH + 28 > vw;
  const rawX = preferLeft ? x - PREVIEW_WIDTH - 20 : x + 20;
  const clampedX = Math.max(VIEWPORT_PAD, Math.min(vw - PREVIEW_WIDTH - VIEWPORT_PAD, rawX));

  const preferAbove = y - PREVIEW_HEIGHT - 22 > VIEWPORT_PAD;
  const rawY = preferAbove ? y - PREVIEW_HEIGHT - 18 : y + 22;
  const clampedY = Math.max(VIEWPORT_PAD, Math.min(vh - PREVIEW_HEIGHT - VIEWPORT_PAD, rawY));

  return { x: clampedX, y: clampedY };
}

export function CustomCursor() {
  const coreRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const pulseRef = useRef<HTMLSpanElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);

  const [preview, setPreview] = useState<CursorPreview | null>(null);
  const [cachedUrls, setCachedUrls] = useState<string[]>([]);
  const [loadedMap, setLoadedMap] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const core = coreRef.current;
    const ring = ringRef.current;
    const pulse = pulseRef.current;
    const badge = badgeRef.current;
    const labelEl = labelRef.current;
    const previewEl = previewRef.current;

    if (
      !core ||
      !ring ||
      !badge ||
      !previewEl ||
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches ||
      prefersReducedMotion()
    ) {
      return;
    }

    const warmUrl = (url: string | null | undefined) => {
      if (!url) return;
      setCachedUrls((prev) => (prev.includes(url) ? prev : [...prev, url]));
    };

    // Preload project demo iframes lazily once #projects nears viewport
    const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
    let io: IntersectionObserver | null = null;
    if (!nav.connection?.saveData) {
      const projectsSection = document.getElementById("projects");
      const preloadAll = () => {
        const targets = document.querySelectorAll<HTMLElement>(PREVIEW_TARGETS);
        targets.forEach((el) => warmUrl(el.getAttribute("data-cursor-preview")));
      };

      if (projectsSection) {
        io = new IntersectionObserver(
          ([entry]) => {
            if (entry?.isIntersecting) {
              preloadAll();
              io?.disconnect();
            }
          },
          { rootMargin: "700px 0px" },
        );
        io.observe(projectsSection);
      }
    }

    const onWarmEvent = (event: Event) => {
      const detail = (event as CustomEvent<string>).detail;
      warmUrl(detail);
    };
    window.addEventListener("cursor-preview-warm", onWarmEvent);

    gsap.set([core, ring, badge], { xPercent: -50, yPercent: -50 });

    // Dual-layer physics: instant core for click accuracy, smooth trailing ring, badge & preview card
    const coreX = gsap.quickTo(core, "x", { duration: 0.055, ease: "power3.out" });
    const coreY = gsap.quickTo(core, "y", { duration: 0.055, ease: "power3.out" });

    const ringX = gsap.quickTo(ring, "x", { duration: 0.24, ease: "power3.out" });
    const ringY = gsap.quickTo(ring, "y", { duration: 0.24, ease: "power3.out" });
    const ringScaleX = gsap.quickTo(ring, "scaleX", { duration: 0.22, ease: "power2.out" });
    const ringScaleY = gsap.quickTo(ring, "scaleY", { duration: 0.22, ease: "power2.out" });
    const ringRot = gsap.quickTo(ring, "rotation", { duration: 0.18, ease: "power2.out" });

    const badgeX = gsap.quickTo(badge, "x", { duration: 0.18, ease: "power3.out" });
    const badgeY = gsap.quickTo(badge, "y", { duration: 0.18, ease: "power3.out" });

    const previewX = gsap.quickTo(previewEl, "x", { duration: 0.14, ease: "power3.out" });
    const previewY = gsap.quickTo(previewEl, "y", { duration: 0.14, ease: "power3.out" });

    let initialized = false;
    let lastX = 0;
    let lastY = 0;
    let lastMoveTime = performance.now();
    let idleTimer = 0;
    let isViewActive = false;
    let isPreviewActive = false;
    let isHoverActive = false;
    let activePreviewUrl: string | null = null;

    const setCursorClasses = (
      mode: "visible" | "hidden",
      opts?: {
        hovering?: boolean;
        view?: boolean;
        preview?: boolean;
        text?: boolean;
        pressed?: boolean;
      },
    ) => {
      const visible = mode === "visible";
      const all = [core, ring, badge];
      for (const el of all) {
        el.classList.toggle("is-visible", visible);
        if (opts?.hovering !== undefined) el.classList.toggle("is-hovering", opts.hovering);
        if (opts?.view !== undefined) el.classList.toggle("is-view", opts.view);
        if (opts?.preview !== undefined) el.classList.toggle("is-preview", opts.preview);
        if (opts?.text !== undefined) el.classList.toggle("is-text", opts.text);
        if (opts?.pressed !== undefined) el.classList.toggle("is-pressed", opts.pressed);
      }
    };

    const resetRingVelocity = () => {
      ringScaleX(1);
      ringScaleY(1);
      ringRot(0);
    };

    const syncPreviewState = (previewTarget: HTMLElement | null, x: number, y: number) => {
      const nextUrl = previewTarget?.getAttribute("data-cursor-preview") || null;

      if (nextUrl === activePreviewUrl) {
        if (nextUrl) {
          const pos = getClampedPreviewPosition(x, y);
          previewX(pos.x);
          previewY(pos.y);
        }
        return;
      }

      activePreviewUrl = nextUrl;

      if (nextUrl && previewTarget) {
        warmUrl(nextUrl);
        const pos = getClampedPreviewPosition(x, y);
        gsap.set(previewEl, { x: pos.x, y: pos.y });
        setPreview({
          url: nextUrl,
          title: previewTarget.getAttribute("data-cursor-title") || "Live Preview",
          eyebrow: previewTarget.getAttribute("data-cursor-eyebrow") || "Live Link",
        });
      } else {
        setPreview(null);
      }
    };

    const updateHoverState = (target: EventTarget | null) => {
      const element = target instanceof Element ? target : null;

      if (!element || element.closest(EMBED_TARGETS)) {
        isViewActive = false;
        isPreviewActive = false;
        isHoverActive = false;
        syncPreviewState(null, lastX, lastY);
        setCursorClasses("hidden", {
          hovering: false,
          view: false,
          preview: false,
          text: false,
        });
        return;
      }

      const previewTarget = element.closest<HTMLElement>(PREVIEW_TARGETS);
      const viewTarget = previewTarget ? null : element.closest<HTMLElement>(VIEW_TARGETS);
      const interactiveTarget = element.closest<HTMLElement>(INTERACTIVE_TARGETS);

      const isPreview = Boolean(previewTarget);
      const isView = Boolean(viewTarget);
      const isHovering = isPreview || isView || Boolean(interactiveTarget);
      const isText = !isHovering && Boolean(element.closest(TEXT_TARGETS));

      isPreviewActive = isPreview;
      isViewActive = isView;
      isHoverActive = isHovering;

      syncPreviewState(previewTarget, lastX, lastY);

      if (isView && labelEl) {
        const customLabel = viewTarget?.getAttribute("data-cursor-label");
        labelEl.textContent = customLabel || "VIEW";
      }

      setCursorClasses("visible", {
        hovering: isHovering,
        view: isView,
        preview: isPreview,
        text: isText,
      });

      if (isHovering || isView || isPreview) {
        resetRingVelocity();
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;

      const x = event.clientX;
      const y = event.clientY;

      if (!initialized) {
        gsap.set([core, ring, badge], { x, y });
        lastX = x;
        lastY = y;
        initialized = true;
      } else {
        coreX(x);
        coreY(y);
        ringX(x);
        ringY(y);
        badgeX(x);
        badgeY(y);

        if (isPreviewActive) {
          const pos = getClampedPreviewPosition(x, y);
          previewX(pos.x);
          previewY(pos.y);
        }

        // Subtle velocity-driven squeeze on trailing reticle when moving freely
        const now = performance.now();
        const dt = Math.max(8, now - lastMoveTime);
        const dx = x - lastX;
        const dy = y - lastY;
        const dist = Math.hypot(dx, dy);

        if (!isViewActive && !isPreviewActive && !isHoverActive && dist > 1.5) {
          const speed = Math.min(1, dist / (dt * 1.4));
          const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
          ringRot(angle);
          ringScaleX(1 + speed * 0.28);
          ringScaleY(1 - speed * 0.16);
        }

        lastX = x;
        lastY = y;
        lastMoveTime = now;

        window.clearTimeout(idleTimer);
        idleTimer = window.setTimeout(resetRingVelocity, 90);
      }

      updateHoverState(event.target);
    };

    const handlePointerOver = (event: PointerEvent) => {
      if (event.pointerType === "mouse") {
        updateHoverState(event.target);
      }
    };

    const handlePointerOut = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;

      if (event.relatedTarget === null) {
        initialized = false;
        isViewActive = false;
        isPreviewActive = false;
        isHoverActive = false;
        syncPreviewState(null, lastX, lastY);
        setCursorClasses("hidden", {
          hovering: false,
          view: false,
          preview: false,
          text: false,
          pressed: false,
        });
        return;
      }

      updateHoverState(event.relatedTarget);
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || event.button !== 0) return;

      core.classList.add("is-pressed");
      ring.classList.add("is-pressed");
      badge.classList.add("is-pressed");

      if (pulse && !isViewActive && !isPreviewActive) {
        gsap.killTweensOf(pulse);
        gsap.fromTo(
          pulse,
          { scale: 0.45, opacity: 0.75 },
          { scale: 2.1, opacity: 0, duration: 0.42, ease: "power2.out" },
        );
      }
    };

    const handlePointerUp = (event: PointerEvent) => {
      core.classList.remove("is-pressed");
      ring.classList.remove("is-pressed");
      badge.classList.remove("is-pressed");
      if (event.pointerType === "mouse") {
        window.requestAnimationFrame(() => updateHoverState(event.target));
      }
    };

    const handleWindowBlur = () => {
      initialized = false;
      isPreviewActive = false;
      syncPreviewState(null, lastX, lastY);
      setCursorClasses("hidden", {
        hovering: false,
        view: false,
        preview: false,
        text: false,
        pressed: false,
      });
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("pointerover", handlePointerOver);
    document.addEventListener("pointerout", handlePointerOut);
    window.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("pointerup", handlePointerUp);
    window.addEventListener("pointercancel", handlePointerUp);
    window.addEventListener("blur", handleWindowBlur);

    return () => {
      io?.disconnect();
      window.removeEventListener("cursor-preview-warm", onWarmEvent);
      window.clearTimeout(idleTimer);
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerover", handlePointerOver);
      document.removeEventListener("pointerout", handlePointerOut);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("pointercancel", handlePointerUp);
      window.removeEventListener("blur", handleWindowBlur);
    };
  }, []);

  const activeLoaded = preview ? Boolean(loadedMap[preview.url]) : false;

  return (
    <>
      {/* Trailing precision reticle */}
      <div
        ref={ringRef}
        className="custom-cursor custom-cursor--ring"
        aria-hidden="true"
      >
        <span className="custom-cursor__ring" />
        <span ref={pulseRef} className="custom-cursor__pulse" />
      </div>

      {/* Zero-lag inner pointer core */}
      <div
        ref={coreRef}
        className="custom-cursor custom-cursor--core"
        aria-hidden="true"
      >
        <span className="custom-cursor__dot" />
      </div>

      {/* Contextual pill badge for data-cursor-view targets */}
      <div
        ref={badgeRef}
        className="custom-cursor custom-cursor--badge"
        aria-hidden="true"
      >
        <span ref={labelRef} className="custom-cursor__label">
          VIEW
        </span>
      </div>

      {/* Floating live link preview card attached to cursor on Live Demo hover */}
      <div
        ref={previewRef}
        aria-hidden="true"
        className="custom-cursor-preview pointer-events-none fixed left-0 top-0 z-[101] w-[280px]"
      >
        <div
          className={`overflow-hidden rounded-[10px] border border-[var(--accent-border)] bg-[var(--surface)] shadow-[0_24px_60px_rgba(0,0,0,0.55)] transition-[opacity,transform] duration-100 ease-out ${
            preview ? "visible scale-100 opacity-100" : "invisible scale-95 opacity-0"
          }`}
        >
          <div className="flex items-center justify-between gap-2 border-b border-[var(--line-soft)] bg-[var(--surface-elevated)] px-3 py-2">
            <div className="flex min-w-0 items-center gap-2">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
              <span className="truncate font-mono text-[10px] text-[var(--muted)]">
                {preview ? getHostname(preview.url) : ""}
              </span>
            </div>
            <span className="shrink-0 font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
              Live
            </span>
          </div>

          <div className="relative h-[175px] w-[280px] overflow-hidden bg-[var(--background)]">
            {preview && (
              <div className="flex h-full flex-col justify-between p-3.5">
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--accent)]">
                    {preview.eyebrow}
                  </p>
                  <p className="mt-1 font-display text-sm font-semibold text-[var(--foreground)]">
                    {preview.title}
                  </p>
                </div>
                <p className="truncate font-mono text-[9.5px] text-[var(--subtle)]">
                  {activeLoaded ? preview.url : "Loading live preview…"}
                </p>
              </div>
            )}

            {/* Cached preloaded iframes stay mounted so repeat & post-scroll hovers appear instantaneously */}
            {cachedUrls.map((url) => {
              const isCurrent = preview?.url === url;
              const isReady = Boolean(loadedMap[url]);
              return (
                <iframe
                  key={url}
                  src={url}
                  title={`Live preview for ${url}`}
                  tabIndex={-1}
                  loading="eager"
                  referrerPolicy="no-referrer"
                  sandbox="allow-scripts allow-same-origin allow-forms"
                  onLoad={() =>
                    setLoadedMap((prev) =>
                      prev[url] ? prev : { ...prev, [url]: true },
                    )
                  }
                  style={{
                    width: 1120,
                    height: 700,
                    transform: "scale(0.25)",
                    transformOrigin: "top left",
                  }}
                  className={`pointer-events-none absolute left-0 top-0 border-0 bg-[var(--background)] ${
                    isCurrent && isReady
                      ? "visible z-10 opacity-100"
                      : "invisible z-0 opacity-0"
                  }`}
                />
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}
