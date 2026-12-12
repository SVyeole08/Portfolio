"use client";

import { useEffect, useRef, useState } from "react";
import { FileText, GitBranch } from "lucide-react";
import type { Project } from "../data/portfolio";
import { gsap, prefersReducedMotion } from "../lib/gsap";
import { ProjectShaderAccent } from "./webgl/ProjectShaderAccent";

export function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const cardRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(false);

  const variant = ((index - 1) % 3) as 0 | 1 | 2;

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!finePointer || prefersReducedMotion()) return;

    const rotX = gsap.quickTo(card, "rotationX", { duration: 0.5, ease: "power3.out" });
    const rotY = gsap.quickTo(card, "rotationY", { duration: 0.5, ease: "power3.out" });

    gsap.set(card, { transformPerspective: 1100, transformOrigin: "center center" });

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const rect = card.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      rotY(nx * 2.2);
      rotX(-ny * 1.8);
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
      onMouseEnter={() => {
        setActive(true);
        window.dispatchEvent(
          new CustomEvent("cursor-preview-warm", { detail: project.demo }),
        );
      }}
      onMouseLeave={() => setActive(false)}
      onFocusCapture={() => setActive(true)}
      onBlurCapture={() => setActive(false)}
      className="group relative grid gap-5 border-b border-[var(--line-soft)] py-8 transition-colors duration-300 hover:border-[var(--accent-border)] sm:py-9 md:grid-cols-[72px_1fr_auto] md:items-start md:gap-8"
    >
      {/* Index & procedural shader strip */}
      <div className="flex items-center justify-between gap-4 md:block">
        <span className="font-mono text-xs tracking-widest text-[var(--subtle)] transition-colors duration-300 group-hover:text-[var(--accent)]">
          {String(index).padStart(2, "0")}
        </span>
        <div className="h-7 w-24 overflow-hidden rounded-[4px] border border-[var(--line-soft)] md:mt-4 md:h-16 md:w-14">
          <ProjectShaderAccent variant={variant} active={active} />
        </div>
      </div>

      <div className="min-w-0">
        <p className="eyebrow">{project.eyebrow}</p>
        <h3 className="mt-2.5 text-2xl font-semibold tracking-tight text-[var(--foreground)] transition-transform duration-300 ease-out group-hover:translate-x-1 sm:text-[1.7rem]">
          {project.title}
        </h3>
        <p className="mt-2.5 max-w-2xl text-sm leading-6 text-[var(--muted)] sm:text-[0.95rem]">
          {project.description}
        </p>

        <ul className="mt-4 flex flex-wrap gap-2" aria-label={`${project.title} technology stack`}>
          {project.stack.map((item) => (
            <li
              key={item}
              className="rounded-[4px] border border-[var(--line-soft)] bg-[var(--surface)] px-2.5 py-1 font-mono text-[11px] text-[var(--muted)] transition-colors duration-200 group-hover:border-[var(--line)] group-hover:text-[var(--foreground)]"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-wrap items-center gap-2.5 text-sm md:flex-col md:items-end md:gap-2.5">
        <a
          href={project.demo}
          target="_blank"
          rel="noreferrer"
          data-cursor-preview={project.demo}
          data-cursor-title={project.title}
          data-cursor-eyebrow={project.eyebrow}
          className="inline-flex min-h-10 items-center rounded-full bg-[var(--accent)] px-4 py-1.5 text-xs font-semibold text-[var(--accent-ink)] transition-[filter,transform] duration-200 hover:brightness-95 active:scale-[0.98]"
        >
          <span>Live Demo</span>
        </a>

        <div className="flex items-center gap-3 pt-0.5 text-xs">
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
