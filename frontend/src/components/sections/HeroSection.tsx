"use client";

import { useEffect, useRef } from "react";
import { ArrowDown, MapPin } from "lucide-react";
import { siteConfig } from "../../data/portfolio";
import {
  ensureGsapRegistered,
  gsap,
  MOTION,
  prefersReducedMotion,
  waitForBootComplete,
} from "../../lib/gsap";
import { MagneticButton } from "../motion/MagneticButton";
import { SplitTextReveal } from "../motion/SplitTextReveal";
import { ResumePreview } from "../ResumePreview";
import { HeroBackground } from "../webgl/HeroBackground";
import { ShaderPortrait } from "../webgl/ShaderPortrait";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    ensureGsapRegistered();
    const fadeEls = section.querySelectorAll<HTMLElement>("[data-hero-reveal]");
    const portraitEl = section.querySelector<HTMLElement>("[data-hero-portrait]");
    const portraitParallaxEl = section.querySelector<HTMLElement>(
      "[data-hero-portrait-parallax]",
    );

    let cancelBoot: (() => void) | null = null;

    const ctx = gsap.context(() => {
      gsap.set(fadeEls, { y: 18, opacity: 0 });
      if (portraitEl) {
        gsap.set(portraitEl, { y: 24, opacity: 0, scale: 1.03, filter: "blur(6px)" });
      }

      if (portraitParallaxEl) {
        gsap.to(portraitParallaxEl, {
          yPercent: 20,
          scale: 0.86,
          opacity: 0,
          filter: "blur(10px)",
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom 18%",
            scrub: 0.35,
            invalidateOnRefresh: true,
          },
        });
      }

      cancelBoot = waitForBootComplete(() => {
        const tl = gsap.timeline({ defaults: { ease: MOTION.easeExpo } });
        tl.to(fadeEls, {
          y: 0,
          opacity: 1,
          duration: MOTION.durationBase,
          stagger: 0.07,
          clearProps: "transform,opacity",
        });

        if (portraitEl) {
          tl.to(
            portraitEl,
            {
              y: 0,
              opacity: 1,
              scale: 1,
              filter: "blur(0px)",
              duration: MOTION.durationSlow,
              clearProps: "transform,opacity,filter",
            },
            0.1,
          );
        }
      });
    }, sectionRef);

    return () => {
      cancelBoot?.();
      ctx.revert();
    };
  }, []);

  return (
    <section className="hero relative flex min-h-[min(92svh,880px)] items-center overflow-hidden">
      <HeroBackground />

      <div className="container-page relative z-10 py-14 sm:py-20 lg:py-24">
        <div
          data-hero-reveal
          className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-[var(--muted)]"
        >
          <span className="inline-flex items-center gap-2.5 text-[var(--foreground)]">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
            />
            {siteConfig.availability}
          </span>
          <span
            className="hidden h-3.5 w-px bg-[var(--line)] sm:block"
            aria-hidden="true"
          />
          <span className="inline-flex items-center gap-1.5 text-[var(--subtle)]">
            <MapPin size={13} aria-hidden="true" /> {siteConfig.location}
          </span>
        </div>

        <div className="mt-8 grid items-center gap-10 sm:mt-11 md:grid-cols-[1fr_minmax(230px,280px)] lg:grid-cols-[1fr_340px] lg:gap-16">
          <div className="min-w-0">
            <p data-hero-reveal className="eyebrow">
              Statistics · Data · AI/ML
            </p>

            <SplitTextReveal
              as="h1"
              trigger="boot"
              delay={0.04}
              text={siteConfig.name}
              accentSuffix="."
              className="hero-title mt-4 text-balance break-words font-semibold text-[var(--foreground)]"
            />

            <p
              data-hero-reveal
              className="mt-5 max-w-2xl text-pretty font-display text-lg leading-7 text-[var(--foreground)]/90 sm:text-xl sm:leading-8 lg:text-[1.4rem]"
            >
              {siteConfig.role}
            </p>

            <p
              data-hero-reveal
              className="mt-3.5 max-w-xl text-pretty text-base leading-7 text-[var(--muted)] sm:text-[1.05rem]"
            >
              {siteConfig.intro}
            </p>

            <div
              data-hero-reveal
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <MagneticButton>
                <a
                  href="#projects"
                  className="hero-project-link inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-2.5 text-sm font-semibold text-[var(--accent-ink)] transition-[filter,transform] duration-200 hover:brightness-95 active:scale-[0.98]"
                >
                  View projects
                </a>
              </MagneticButton>

              <MagneticButton strength={0.18}>
                <ResumePreview
                  resumePath={siteConfig.resumePath}
                  fileName="Sarvadnya_Yeole_Resume.pdf"
                />
              </MagneticButton>
            </div>
          </div>

          <div
            data-hero-portrait
            className="mx-auto w-full max-w-[240px] min-[400px]:max-w-[280px] md:mx-0 md:max-w-none"
          >
            <div
              data-hero-portrait-parallax
              className="will-change-[transform,opacity,filter]"
            >
              <ShaderPortrait
                src={siteConfig.profileImage}
                alt={`Portrait of ${siteConfig.name}`}
              />
              <div className="mt-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--subtle)]">
                <span>B.Sc. Statistics</span>
                <span>KBCNMU · 2026–2029</span>
              </div>
            </div>
          </div>
        </div>

        <div
          data-hero-reveal
          className="mt-12 hidden items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--subtle)] sm:flex"
        >
          <a
            href="#about"
            className="inline-flex items-center gap-2 transition-colors hover:text-[var(--accent)]"
          >
            <ArrowDown size={13} aria-hidden="true" />
            <span>Scroll to explore</span>
          </a>
        </div>
      </div>
    </section>
  );
}

