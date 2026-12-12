"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy, Mail } from "lucide-react";
import { siteConfig } from "../../data/portfolio";
import { MagneticButton } from "../motion/MagneticButton";
import { SectionReveal } from "../motion/SectionReveal";
import { SplitTextReveal } from "../motion/SplitTextReveal";

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      if (timerRef.current) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback: ignore if clipboard API unavailable
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container-page grid gap-6 md:grid-cols-[minmax(160px,240px)_1fr] md:gap-10 lg:gap-14">
        <SectionReveal>
          <p className="eyebrow">07 / Contact</p>
        </SectionReveal>

        <SectionReveal>
          <div className="border-t border-[var(--line)] pt-7">
            <SplitTextReveal
              as="h2"
              text="Have a suitable project or position?"
              className="max-w-2xl text-3xl font-semibold tracking-tight text-[var(--foreground)] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.08]"
            />

            <p className="mt-4 max-w-xl text-sm leading-6 text-[var(--muted)] sm:text-base">
              The quickest method of contact is via email, GitHub, LinkedIn, or X.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <MagneticButton>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-5 text-sm font-semibold text-[var(--accent-ink)] transition hover:brightness-95"
                >
                  <Mail size={15} aria-hidden="true" />
                  <span>Email</span>
                </a>
              </MagneticButton>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label={`Copy email address ${siteConfig.email}`}
                data-cursor-view
                data-cursor-label={copied ? "COPIED" : "COPY"}
                className="inline-flex h-11 items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 font-mono text-xs text-[var(--muted)] transition hover:border-[var(--accent-border)] hover:text-[var(--foreground)]"
              >
                {copied ? (
                  <>
                    <Check size={14} className="text-[var(--accent)]" aria-hidden="true" />
                    <span className="text-[var(--accent)]">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={13} aria-hidden="true" />
                    <span className="hidden sm:inline">{siteConfig.email}</span>
                    <span className="sm:hidden">Copy email</span>
                  </>
                )}
              </button>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <MagneticButton strength={0.18}>
                <a
                  href={siteConfig.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-[var(--line)] px-5 text-sm text-[var(--foreground)] transition hover:border-[var(--accent-border)] hover:bg-[var(--hover-surface)]"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="h-4 w-4 fill-current"
                  >
                    <path d="M12 .297a12 12 0 0 0-3.797 23.4c.6.111.82-.261.82-.577v-2.234c-3.338.726-4.043-1.416-4.043-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.108-.775.418-1.305.762-1.605-2.665-.3-5.467-1.333-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.536-1.524.117-3.176 0 0 1.008-.322 3.301 1.23a11.5 11.5 0 0 1 6.006 0c2.291-1.552 3.297-1.23 3.297-1.23.655 1.652.243 2.873.12 3.176.77.84 1.235 1.91 1.235 3.221 0 4.61-2.807 5.628-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.216.694.825.576A12.001 12.001 0 0 0 12 .297" />
                  </svg>
                  <span>GitHub</span>
                </a>
              </MagneticButton>

              <MagneticButton strength={0.18}>
                <a
                  href={siteConfig.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-[var(--line)] px-5 text-sm text-[var(--foreground)] transition hover:border-[var(--accent-border)] hover:bg-[var(--hover-surface)]"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="h-4 w-4 fill-current"
                  >
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.35V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                  <span>LinkedIn</span>
                </a>
              </MagneticButton>

              <MagneticButton strength={0.18}>
                <a
                  href={siteConfig.x}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-[var(--line)] px-5 text-sm text-[var(--foreground)] transition hover:border-[var(--accent-border)] hover:bg-[var(--hover-surface)]"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="h-4 w-4 fill-current"
                  >
                    <path d="M18.901 1.153h3.68l-8.04 9.19 9.46 12.504h-7.406l-5.8-7.584-6.64 7.584H.473l8.6-9.83L0 1.153h7.594l5.243 6.932zm-1.29 19.494h2.039L6.486 3.238H4.298z" />
                  </svg>
                  <span>Twitter/X</span>
                </a>
              </MagneticButton>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}

