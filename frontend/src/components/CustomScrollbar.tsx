
"use client";

import { useLenis } from "lenis/react";
import { useCallback, useEffect, useRef, useState } from "react";

const VIEWPORT_PADDING = 10;
const MIN_THUMB_HEIGHT = 44;
const HIDE_DELAY = 600;

export function CustomScrollbar() {
  const lenis = useLenis();
  const thumbRef = useRef<HTMLDivElement>(null);

  const metricsRef = useRef({ limit: 0, maxTravel: 0 });
  const dragRef = useRef({
    active: false,
    startY: 0,
    startScroll: 0,
  });

  const scrollTimerRef = useRef<number | null>(null);

  const [visible, setVisible] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const revealThumb = useCallback(() => {
    if (metricsRef.current.limit <= 0) return;

    setVisible(true);

    if (scrollTimerRef.current) {
      window.clearTimeout(scrollTimerRef.current);
    }

    scrollTimerRef.current = window.setTimeout(() => {
      if (!dragRef.current.active) {
        setVisible(false);
      }
    }, HIDE_DELAY);
  }, []);

  const syncThumb = useCallback(
    (scrollPos?: number) => {
      const thumb = thumbRef.current;
      if (!thumb) return;

      const vh = window.innerHeight;
      const scrollHeight = document.documentElement.scrollHeight;
      const limit = Math.max(0, scrollHeight - vh);

      if (limit <= 0) {
        metricsRef.current = { limit: 0, maxTravel: 0 };
        setVisible(false);
        return;
      }

      const trackHeight = Math.max(
        MIN_THUMB_HEIGHT,
        vh - VIEWPORT_PADDING * 2,
      );

      const thumbHeight = Math.max(
        MIN_THUMB_HEIGHT,
        (vh / scrollHeight) * trackHeight,
      );

      const maxTravel = Math.max(0, trackHeight - thumbHeight);

      const currentScroll =
        scrollPos ?? lenis?.scroll ?? window.scrollY;

      const progress = Math.min(1, Math.max(0, currentScroll / limit));
      const y = VIEWPORT_PADDING + progress * maxTravel;

      metricsRef.current = { limit, maxTravel };

      thumb.style.height = `${thumbHeight}px`;
      thumb.style.transform = `translate3d(0, ${y}px, 0)`;
    },
    [lenis],
  );

  useLenis(
    (instance) => {
      syncThumb(instance.scroll);
      revealThumb();
    },
    [syncThumb, revealThumb],
  );

  useEffect(() => {
    let frame = 0;

    const handleUserScroll = () => {
      syncThumb();
      revealThumb();
    };

    const scheduleSync = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => syncThumb());
    };

    syncThumb();

    const resizeObserver = new ResizeObserver(scheduleSync);
    resizeObserver.observe(document.documentElement);

    window.addEventListener("scroll", handleUserScroll, {
      passive: true,
    });
    window.addEventListener("wheel", handleUserScroll, {
      passive: true,
    });
    window.addEventListener("touchmove", handleUserScroll, {
      passive: true,
    });
    window.addEventListener("resize", scheduleSync, {
      passive: true,
    });

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();

      window.removeEventListener("scroll", handleUserScroll);
      window.removeEventListener("wheel", handleUserScroll);
      window.removeEventListener("touchmove", handleUserScroll);
      window.removeEventListener("resize", scheduleSync);

      if (scrollTimerRef.current) {
        window.clearTimeout(scrollTimerRef.current);
      }
    };
  }, [syncThumb, revealThumb]);

  const handlePointerDown = (
    e: React.PointerEvent<HTMLDivElement>,
  ) => {
    if (!lenis) return;

    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);

    if (scrollTimerRef.current) {
      window.clearTimeout(scrollTimerRef.current);
    }

    dragRef.current = {
      active: true,
      startY: e.clientY,
      startScroll: lenis.scroll,
    };

    setIsDragging(true);
    setVisible(true);
  };

  const handlePointerMove = (
    e: React.PointerEvent<HTMLDivElement>,
  ) => {
    if (!dragRef.current.active || !lenis) return;

    const { limit, maxTravel } = metricsRef.current;

    if (maxTravel <= 0 || limit <= 0) return;

    const deltaY = e.clientY - dragRef.current.startY;

    const nextScroll =
      dragRef.current.startScroll +
      (deltaY / maxTravel) * limit;

    lenis.scrollTo(
      Math.min(limit, Math.max(0, nextScroll)),
      { immediate: true },
    );
  };

  const handlePointerUp = (
    e: React.PointerEvent<HTMLDivElement>,
  ) => {
    if (!dragRef.current.active) return;

    dragRef.current.active = false;
    setIsDragging(false);

    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    revealThumb();
  };

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-y-0 right-1.5 z-40 hidden w-3 md:block"
    >
      <div
        ref={thumbRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className={`ml-auto rounded-full transition-[opacity,width,background-color,box-shadow] duration-200 ${
          isDragging
            ? "w-[7px] cursor-grabbing bg-[var(--accent)] shadow-[0_0_12px_rgba(184,243,107,0.35)]"
            : "w-[5px] cursor-grab bg-[var(--accent)]/45 hover:w-[7px] hover:bg-[var(--accent)] hover:shadow-[0_0_12px_rgba(184,243,107,0.3)]"
        } ${visible ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"}`}
      />
    </div>
  );
}
