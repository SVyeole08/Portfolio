"use client";

import { useEffect, useRef } from "react";
import { FileText, GitBranch } from "lucide-react";
import type { Project } from "../data/portfolio";
import { gsap, prefersReducedMotion } from "../lib/gsap";

export function ProjectCard({
  project,
  index,
  total,
}: {
  project: Project;
  index: number;
  total: number;
}) {
  const cardRef = useRef<HTMLElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    const glow = glowRef.current;
    if (!card) return;

    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!finePointer || prefersReducedMotion()) return;

    const rotX = gsap.quickTo(card, "rotationX", { duration: 0.5, ease: "power3.out" });
    const rotY = gsap.quickTo(card, "rotationY", { duration: 0.5, ease: "power3.out" });

    gsap.set(card, { transformPerspective: 1200, transformOrigin: "center center" });

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const rect = card.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;
      const nx = px / rect.width - 0.5;
      const ny = py / rect.height - 0.5;
      rotY(nx * 2.0);
      rotX(-ny * 1.6);

      if (glow) {
        glow.style.background = `radial-gradient(420px circle at ${px.toFixed(0)}px ${py.toFixed(0)}px, var(--accent-soft), transparent 65%)`;
      }
    };

    const onLeave = () => {
      rotX(0);
      rotY(0);
    };

    card.addEventListener("pointermove", onMove, { passive: true });
    card.addEventListener("pointerleave", onLeave);

    return () => {
      card.removeEventListener("pointermove", onMove);
      card.removeEventListener("pointerleave", onLeave);
      gsap.set(card, { clearProps: "transform,transformPerspective,transformOrigin" });
    };
  }, []);

  return (
    <article
      ref={cardRef}
      data-project-item
      data-flip-id={project.slug}
      onMouseEnter={() => {
        window.dispatchEvent(
          new CustomEvent("cursor-preview-warm", { detail: project.demo }),
        );
      }}
      className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[10px] border border-[var(--line-soft)] bg-[var(--surface)] p-6 transition-colors duration-300 hover:border-[var(--accent-border)] sm:p-7"
    >
      {/* Subtle pointer-tracking spotlight */}
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      {/* Precision corner registration mark */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2.5 right-2.5 h-2.5 w-2.5 border-b border-r border-[var(--accent)]/40 transition-all duration-300 group-hover:h-3 group-hover:w-3 group-hover:border-[var(--accent)]"
      />

      {/* Top content */}
      <div className="relative z-10 flex-1">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <p className="eyebrow">{project.eyebrow}</p>
          <span className="rounded-[4px] border border-[var(--line-soft)] bg-[var(--background)] px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--muted)] transition-colors duration-200 group-hover:border-[var(--accent-border)] group-hover:text-[var(--accent)]">
            {String(index).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
        </div>

        <h3 className="mt-4 text-2xl font-semibold tracking-tight text-[var(--foreground)] transition-transform duration-300 ease-out group-hover:translate-x-0.5">
          {project.title}
        </h3>
        <p className="mt-2.5 text-sm leading-6 text-[var(--muted)]">
          {project.description}
        </p>

        <ul
          className="mt-5 flex flex-wrap gap-1.5"
          aria-label={`${project.title} technology stack`}
        >
          {project.stack.map((item) => (
            <li
              key={item}
              className="rounded-[4px] border border-[var(--line-soft)] bg-[var(--background)] px-2.5 py-1 font-mono text-[11px] text-[var(--muted)] transition-colors duration-200 group-hover:border-[var(--line)] group-hover:text-[var(--foreground)]"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>

      {/* Bottom action bar */}
      <div className="relative z-10 mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--line-soft)] pt-5">
        <a
          href={project.demo}
          target="_blank"
          rel="noreferrer"
          data-cursor-preview={project.demo}
          data-cursor-title={project.title}
          data-cursor-eyebrow={project.eyebrow}
          className="inline-flex min-h-10 items-center rounded-full bg-[var(--accent)] px-4.5 py-1.5 text-xs font-semibold text-[var(--accent-ink)] transition-[filter,transform] duration-200 hover:brightness-95 active:scale-[0.98]"
        >
          <span>Live Demo</span>
        </a>

        <div className="flex items-center gap-4 text-xs">
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            data-cursor-view
            data-cursor-label="CODE"
            className="link-underline inline-flex min-h-9 items-center gap-1.5 text-[var(--muted)] transition-colors hover:text-[var(--foreground)]"
          >
            <GitBranch size={14} aria-hidden="true" />
            <span>GitHub</span>
          </a>

          {project.docs && (
            <a
              href={project.docs}
              target="_blank"
              rel="noreferrer"
              data-cursor-view
              data-cursor-label="DOCS"
              className="link-underline inline-flex min-h-9 items-center gap-1.5 text-[var(--muted)] transition-colors hover:text-[var(--foreground)]"
            >
              <FileText size={14} aria-hidden="true" />
              <span>API Docs</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
