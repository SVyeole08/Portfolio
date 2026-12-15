"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { projects } from "../../data/portfolio";
import {
  ensureGsapRegistered,
  gsap,
  MOTION,
  prefersReducedMotion,
} from "../../lib/gsap";
import { SectionReveal } from "../motion/SectionReveal";
import { SplitTextReveal } from "../motion/SplitTextReveal";
import { ProjectCard } from "../ProjectCard";

type FilterKey = "All" | "Machine Learning" | "Backend";

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: "All", label: "All" },
  { key: "Machine Learning", label: "Machine Learning" },
  { key: "Backend", label: "Backend" },
];

export function ProjectsSection() {
  // activeTab drives immediate pill feedback; renderedFilter drives grid swap after exit tween
  const [activeTab, setActiveTab] = useState<FilterKey>("All");
  const [renderedFilter, setRenderedFilter] = useState<FilterKey>("All");

  const filterGroupRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const exitTweenRef = useRef<gsap.core.Tween | null>(null);
  const enterCtxRef = useRef<gsap.Context | null>(null);
  const didMountPillRef = useRef(false);
  const isTransitioningRef = useRef(false);

  const featuredProjects = useMemo(
    () => projects.filter((p) => p.featured),
    [],
  );

  const visibleProjects = useMemo(() => {
    if (renderedFilter === "All") return featuredProjects;
    return featuredProjects.filter((p) =>
      p.eyebrow.toLowerCase().includes(renderedFilter.toLowerCase()),
    );
  }, [featuredProjects, renderedFilter]);

  const countFor = (key: FilterKey) => {
    if (key === "All") return featuredProjects.length;
    return featuredProjects.filter((p) =>
      p.eyebrow.toLowerCase().includes(key.toLowerCase()),
    ).length;
  };

  const handleFilterChange = (nextKey: FilterKey) => {
    if (nextKey === activeTab) return;
    setActiveTab(nextKey);

    const grid = gridRef.current;
    if (!grid || prefersReducedMotion()) {
      setRenderedFilter(nextKey);
      return;
    }

    ensureGsapRegistered();
    exitTweenRef.current?.kill();
    enterCtxRef.current?.revert();

    const cards = grid.querySelectorAll<HTMLElement>("[data-project-item]");
    if (!cards.length) {
      setRenderedFilter(nextKey);
      return;
    }

    // If user clicks back to the still-mounted filter mid-exit, restore smoothly
    if (nextKey === renderedFilter) {
      isTransitioningRef.current = false;
      grid.style.minHeight = "";
      gsap.to(cards, {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.28,
        stagger: 0.03,
        ease: MOTION.easeOut,
        clearProps: "transform,opacity",
      });
      return;
    }

    // Lock current height so section below never snaps abruptly during swap
    grid.style.minHeight = `${grid.offsetHeight}px`;
    isTransitioningRef.current = true;

    exitTweenRef.current = gsap.to(cards, {
      opacity: 0,
      y: -8,
      scale: 0.985,
      duration: 0.16,
      stagger: 0.02,
      ease: "power2.in",
      onComplete: () => {
        setRenderedFilter(nextKey);
      },
    });
  };

  // Cleanup active tweens on unmount
  useEffect(() => {
    return () => {
      exitTweenRef.current?.kill();
      enterCtxRef.current?.revert();
    };
  }, []);

  // Animate sliding active pill inside filter bar immediately on activeTab change
  useEffect(() => {
    const group = filterGroupRef.current;
    const pill = pillRef.current;
    if (!group || !pill) return;

    const syncPill = (immediate: boolean) => {
      const activeBtn = group.querySelector<HTMLButtonElement>(
        `button[data-filter-key="${activeTab}"]`,
      );
      if (!activeBtn) return;

      const x = activeBtn.offsetLeft;
      const y = activeBtn.offsetTop;
      const width = activeBtn.offsetWidth;
      const height = activeBtn.offsetHeight;

      if (immediate || prefersReducedMotion()) {
        gsap.set(pill, { x, y, width, height, opacity: 1 });
      } else {
        gsap.to(pill, {
          x,
          y,
          width,
          height,
          opacity: 1,
          duration: 0.36,
          ease: MOTION.easeExpo,
        });
      }
    };

    syncPill(!didMountPillRef.current);
    didMountPillRef.current = true;

    const ro = new ResizeObserver(() => syncPill(true));
    ro.observe(group);
    return () => ro.disconnect();
  }, [activeTab]);

  // Smooth staggered entrance + height settle after renderedFilter updates
  useLayoutEffect(() => {
    const grid = gridRef.current;
    if (!grid || !isTransitioningRef.current) return;
    isTransitioningRef.current = false;

    if (prefersReducedMotion()) {
      grid.style.minHeight = "";
      return;
    }

    ensureGsapRegistered();
    enterCtxRef.current?.revert();

    const prevHeight = parseFloat(grid.style.minHeight || "0");
    grid.style.minHeight = "";
    const nextHeight = grid.offsetHeight;

    const ctx = gsap.context(() => {
      if (prevHeight > 0 && Math.abs(prevHeight - nextHeight) > 2) {
        gsap.fromTo(
          grid,
          { height: prevHeight, overflow: "hidden" },
          {
            height: nextHeight,
            duration: 0.42,
            ease: MOTION.easeOut,
            clearProps: "height,overflow",
          },
        );
      }

      const cards = grid.querySelectorAll<HTMLElement>("[data-project-item]");
      if (cards.length) {
        gsap.fromTo(
          cards,
          { opacity: 0, y: 18, scale: 0.985 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.44,
            stagger: 0.06,
            ease: MOTION.easeExpo,
            clearProps: "transform,opacity",
          },
        );
      }
    }, gridRef);

    enterCtxRef.current = ctx;
  }, [renderedFilter]);

  return (
    <section id="projects" className="section">
      <div className="container-page">
        <SectionReveal className="grid gap-6 md:grid-cols-[minmax(160px,240px)_1fr] md:gap-10 lg:gap-14">
          <div>
            <p className="eyebrow">03 / Projects</p>
            <p className="mt-3 hidden font-mono text-[11px] text-[var(--subtle)] md:block">
              Hover Live Demo for instant preview.
            </p>
          </div>

          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <SplitTextReveal
                as="h2"
                text="Notable projects."
                className="text-3xl font-semibold tracking-tight text-[var(--foreground)] sm:text-4xl"
              />
              <p className="mt-2.5 max-w-2xl text-sm leading-6 text-[var(--muted)]">
                Projects that incorporate data, modelling, development and
                deployment.
              </p>
            </div>

            {/* Domain filter controls with sliding active indicator */}
            <div
              ref={filterGroupRef}
              role="group"
              aria-label="Filter projects by domain"
              className="relative flex shrink-0 flex-wrap items-center gap-1 self-start rounded-full border border-[var(--line-soft)] bg-[var(--surface)] p-1 sm:flex-nowrap lg:self-end"
            >
              <span
                ref={pillRef}
                aria-hidden="true"
                className="pointer-events-none absolute left-0 top-0 rounded-full bg-[var(--accent)] opacity-0 will-change-transform"
              />
              {FILTERS.map((item) => {
                const isSelected = activeTab === item.key;
                const count = countFor(item.key);
                return (
                  <button
                    key={item.key}
                    type="button"
                    data-filter-key={item.key}
                    aria-pressed={isSelected}
                    onClick={() => handleFilterChange(item.key)}
                    className={`relative z-10 inline-flex h-8 touch-manipulation items-center gap-1.5 rounded-full px-3.5 font-mono text-[11px] transition-colors duration-200 ${
                      isSelected
                        ? "font-semibold text-[var(--accent-ink)]"
                        : "text-[var(--muted)] hover:text-[var(--foreground)]"
                    }`}
                  >
                    <span>{item.label}</span>
                    <span
                      className={`text-[10px] ${
                        isSelected ? "opacity-80" : "text-[var(--subtle)]"
                      }`}
                    >
                      {String(count).padStart(2, "0")}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </SectionReveal>

        <SectionReveal staggerSelector="[data-project-item]" className="mt-8 sm:mt-10">
          <div
            ref={gridRef}
            className={`grid gap-5 ${
              visibleProjects.length === 1
                ? "max-w-xl grid-cols-1"
                : visibleProjects.length === 2
                  ? "md:grid-cols-2"
                  : "md:grid-cols-2 lg:grid-cols-3"
            }`}
          >
            {visibleProjects.map((project, idx) => (
              <ProjectCard
                key={project.slug}
                project={project}
                index={idx + 1}
                total={visibleProjects.length}
              />
            ))}
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
