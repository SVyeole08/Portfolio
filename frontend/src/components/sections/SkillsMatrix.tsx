"use client";

import { useState } from "react";
import { skills } from "../../data/portfolio";
import { SectionReveal } from "../motion/SectionReveal";
import { SplitTextReveal } from "../motion/SplitTextReveal";

export function SkillsMatrix() {
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);

  return (
    <section id="skills" className="section">
      <div className="container-page grid gap-6 md:grid-cols-[minmax(160px,240px)_1fr] md:gap-10 lg:gap-14">
        <SectionReveal>
          <p className="eyebrow">02 / Skills</p>
          <SplitTextReveal
            as="h2"
            text="Technical stack"
            className="mt-3 text-2xl font-semibold tracking-tight text-[var(--foreground)] sm:text-3xl"
          />
          <p className="mt-2.5 max-w-[210px] text-xs leading-5 text-[var(--subtle)]">
            Foundations in statistical inference paired with ML modeling and backend engineering.
          </p>
        </SectionReveal>

        <SectionReveal
          staggerSelector="[data-skill-row]"
          duration={0.42}
          stagger={0.03}
          y={12}
          start="top 96%"
          className="divide-y divide-[var(--line-soft)] border-y border-[var(--line-soft)]"
        >
          {skills.map((group, idx) => {
            const isDimmed =
              hoveredCategory !== null && hoveredCategory !== group.category;
            const isHighlighted = hoveredCategory === group.category;

            return (
              <div
                key={group.category}
                data-skill-row
                onMouseEnter={() => setHoveredCategory(group.category)}
                onMouseLeave={() => setHoveredCategory(null)}
              >
                <div
                  className={`grid gap-3 py-5 transition-opacity duration-200 sm:grid-cols-[36px_minmax(150px,210px)_1fr] sm:items-baseline sm:gap-6 ${
                    isDimmed ? "opacity-45" : "opacity-100"
                  }`}
                >
                  <span
                    className={`hidden font-mono text-[11px] transition-colors sm:inline ${
                      isHighlighted ? "text-[var(--accent)]" : "text-[var(--subtle)]"
                    }`}
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </span>

                  <h3 className="font-display text-[1.02rem] font-medium text-[var(--foreground)]">
                    {group.category}
                  </h3>

                  <ul className="flex flex-wrap gap-2 text-xs text-[var(--muted)]">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className={`rounded-[4px] border px-2.5 py-1 transition-colors duration-200 ${
                          isHighlighted
                            ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--foreground)]"
                            : "border-[var(--line-soft)] bg-[var(--surface)] text-[var(--muted)]"
                        }`}
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </SectionReveal>
      </div>
    </section>
  );
}
