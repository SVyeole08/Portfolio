"use client";

import { useEffect, useRef } from "react";

type CursorPosition = {
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  frame: number;
  initialized: boolean;
};

const HOVER_TARGETS =
  "a, button, input, textarea, select, summary, [role='button'], [data-cursor-hover]";
const VIEW_TARGETS = "[data-cursor-view]";

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;

    if (
      !cursor ||
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const position: CursorPosition = {
      x: 0,
      y: 0,
      targetX: 0,
      targetY: 0,
      frame: 0,
      initialized: false,
    };

    const updateHoverState = (target: EventTarget | null) => {
      const element = target instanceof Element ? target : null;
      const isView = Boolean(element?.closest(VIEW_TARGETS));
      const isHovering = isView || Boolean(element?.closest(HOVER_TARGETS));

      cursor.classList.toggle("is-hovering", isHovering);
      cursor.classList.toggle("is-view", isView);
    };

    const animate = () => {
      position.x += (position.targetX - position.x) * 0.18;
      position.y += (position.targetY - position.y) * 0.18;

      cursor.style.transform = `translate3d(${position.x}px, ${position.y}px, 0) translate(-50%, -50%)`;

      if (
        Math.abs(position.targetX - position.x) > 0.15 ||
        Math.abs(position.targetY - position.y) > 0.15
      ) {
        position.frame = window.requestAnimationFrame(animate);
      } else {
        position.frame = 0;
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;

      position.targetX = event.clientX;
      position.targetY = event.clientY;

      if (!position.initialized) {
        position.x = event.clientX;
        position.y = event.clientY;
        position.initialized = true;
      }

      cursor.classList.add("is-visible");
      updateHoverState(event.target);

      if (!position.frame) {
        position.frame = window.requestAnimationFrame(animate);
      }
    };

    const handlePointerOver = (event: PointerEvent) => {
      if (event.pointerType === "mouse") {
        updateHoverState(event.target);
      }
    };

    const handlePointerOut = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;

      if (event.relatedTarget === null) {
        position.initialized = false;

        if (position.frame) {
          window.cancelAnimationFrame(position.frame);
          position.frame = 0;
        }

        cursor.classList.remove(
          "is-visible",
          "is-hovering",
          "is-view",
          "is-pressed",
        );
        return;
      }

      updateHoverState(event.relatedTarget);
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (event.pointerType === "mouse" && event.button === 0) {
        cursor.classList.add("is-pressed");
      }
    };

    const handlePointerUp = () => {
      cursor.classList.remove("is-pressed");
    };

    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    document.addEventListener("pointerover", handlePointerOver);
    document.addEventListener("pointerout", handlePointerOut);
    window.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("pointerup", handlePointerUp);
    window.addEventListener("pointercancel", handlePointerUp);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerover", handlePointerOver);
      document.removeEventListener("pointerout", handlePointerOut);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("pointercancel", handlePointerUp);

      if (position.frame) {
        window.cancelAnimationFrame(position.frame);
      }
    };
  }, []);

  return (
    <div ref={cursorRef} className="custom-cursor" aria-hidden="true">
      <span className="custom-cursor__dot" />
      <span className="custom-cursor__ring" />
      <span className="custom-cursor__label">VIEW</span>
    </div>
  );
}
