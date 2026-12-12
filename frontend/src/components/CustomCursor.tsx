"use client";

import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "../lib/gsap";

const INTERACTIVE_TARGETS =
  "a, button, input, textarea, select, summary, [role='button'], [data-cursor-hover]";
const VIEW_TARGETS = "[data-cursor-view]";
const TEXT_TARGETS = "p, h1, h2, h3, h4, blockquote, code";
const EMBED_TARGETS = "object, iframe, embed, video";

export function CustomCursor() {
  const coreRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const pulseRef = useRef<HTMLSpanElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const core = coreRef.current;
    const ring = ringRef.current;
    const pulse = pulseRef.current;
    const badge = badgeRef.current;
    const labelEl = labelRef.current;

    if (
      !core ||
      !ring ||
      !badge ||
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches ||
      prefersReducedMotion()
    ) {
      return;
    }

    gsap.set([core, ring, badge], { xPercent: -50, yPercent: -50 });

    // Dual-layer physics: instant core for click accuracy, smooth trailing ring & badge
    const coreX = gsap.quickTo(core, "x", { duration: 0.055, ease: "power3.out" });
    const coreY = gsap.quickTo(core, "y", { duration: 0.055, ease: "power3.out" });

    const ringX = gsap.quickTo(ring, "x", { duration: 0.24, ease: "power3.out" });
    const ringY = gsap.quickTo(ring, "y", { duration: 0.24, ease: "power3.out" });
    const ringScaleX = gsap.quickTo(ring, "scaleX", { duration: 0.22, ease: "power2.out" });
    const ringScaleY = gsap.quickTo(ring, "scaleY", { duration: 0.22, ease: "power2.out" });
    const ringRot = gsap.quickTo(ring, "rotation", { duration: 0.18, ease: "power2.out" });

    const badgeX = gsap.quickTo(badge, "x", { duration: 0.18, ease: "power3.out" });
    const badgeY = gsap.quickTo(badge, "y", { duration: 0.18, ease: "power3.out" });

    let initialized = false;
    let lastX = 0;
    let lastY = 0;
    let lastMoveTime = performance.now();
    let idleTimer = 0;
    let isViewActive = false;
    let isHoverActive = false;

    const setCursorClasses = (
      mode: "visible" | "hidden",
      opts?: {
        hovering?: boolean;
        view?: boolean;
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
        if (opts?.text !== undefined) el.classList.toggle("is-text", opts.text);
        if (opts?.pressed !== undefined) el.classList.toggle("is-pressed", opts.pressed);
      }
    };

    const resetRingVelocity = () => {
      ringScaleX(1);
      ringScaleY(1);
      ringRot(0);
    };

    const updateHoverState = (target: EventTarget | null) => {
      const element = target instanceof Element ? target : null;

      if (!element || element.closest(EMBED_TARGETS)) {
        isViewActive = false;
        isHoverActive = false;
        setCursorClasses("hidden", { hovering: false, view: false, text: false });
        return;
      }

      const viewTarget = element.closest<HTMLElement>(VIEW_TARGETS);
      const interactiveTarget = element.closest<HTMLElement>(INTERACTIVE_TARGETS);
      const isView = Boolean(viewTarget);
      const isHovering = isView || Boolean(interactiveTarget);
      const isText = !isHovering && Boolean(element.closest(TEXT_TARGETS));

      isViewActive = isView;
      isHoverActive = isHovering;

      if (isView && labelEl) {
        const customLabel = viewTarget?.getAttribute("data-cursor-label");
        labelEl.textContent = customLabel || "VIEW";
      }

      setCursorClasses("visible", {
        hovering: isHovering,
        view: isView,
        text: isText,
      });

      if (isHovering || isView) {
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

        // Subtle velocity-driven squeeze on trailing reticle when moving freely
        const now = performance.now();
        const dt = Math.max(8, now - lastMoveTime);
        const dx = x - lastX;
        const dy = y - lastY;
        const dist = Math.hypot(dx, dy);

        if (!isViewActive && !isHoverActive && dist > 1.5) {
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
        isHoverActive = false;
        setCursorClasses("hidden", {
          hovering: false,
          view: false,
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

      if (pulse && !isViewActive) {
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
      setCursorClasses("hidden", {
        hovering: false,
        view: false,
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
    </>
  );
}
