import { ArrowUp } from "lucide-react";
import {
  about,
  education,
  learningNow,
  projects,
  siteConfig,
} from "../data/portfolio";
import { GitHubHeatmap } from "./GitHubHeatmap";
import { SectionReveal } from "./motion/SectionReveal";
import { SplitTextReveal } from "./motion/SplitTextReveal";
import { Navbar } from "./Navbar";
import { ProjectCard } from "./ProjectCard";
import { ContactSection } from "./sections/ContactSection";
import { HeroSection } from "./sections/HeroSection";
import { SkillsMatrix } from "./sections/SkillsMatrix";

const sectionGrid =
  "container-page grid gap-6 md:grid-cols-[minmax(160px,240px)_1fr] md:gap-10 lg:gap-14";

export default function HomePage() {
  const featuredProjects = projects.filter((p) => p.featured);

  return (
    <main id="home">
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-[var(--accent)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--accent-ink)]"
      >
        Skip to content
      </a>

      <Navbar />
      <HeroSection />

      <section id="about" className="section">
        <div className={sectionGrid}>
          <SectionReveal>
            <h2 className="eyebrow">01 / About</h2>
          </SectionReveal>

          <SectionReveal
            staggerSelector="[data-about-item]"
            className="flex max-w-3xl flex-col gap-5 text-pretty text-base leading-7 text-[var(--muted)] sm:text-[1.06rem] sm:leading-8"
          >
            {about.paragraphs.map((p) => (
              <p key={p} data-about-item>
                {p}
              </p>
            ))}
            <p
              data-about-item
              className="border-l-2 border-[var(--accent)] pl-4 font-display text-lg font-medium text-[var(--foreground)] sm:text-xl"
            >
              I aim to merge my statistical understanding with engineering and
              ML expertise.
            </p>
          </SectionReveal>
        </div>
      </section>

      <SkillsMatrix />

      <section id="projects" className="section">
        <div className="container-page">
          <SectionReveal className="grid gap-4 md:grid-cols-[minmax(160px,240px)_1fr] md:gap-10 lg:gap-14">
            <p className="eyebrow">03 / Projects</p>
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
          </SectionReveal>

          <SectionReveal
            staggerSelector="[data-project-item]"
            className="mt-8 border-t border-[var(--line)] sm:mt-10"
          >
            {featuredProjects.map((p, i) => (
              <div key={p.slug} data-project-item>
                <ProjectCard project={p} index={i + 1} />
              </div>
            ))}
          </SectionReveal>
        </div>
      </section>

      <section id="github" className="section">
        <div className="container-page">
          <SectionReveal className="grid gap-4 md:grid-cols-[minmax(160px,240px)_1fr] md:gap-10 lg:gap-14">
            <p className="eyebrow">04 / GitHub</p>
            <div>
              <SplitTextReveal
                as="h2"
                text="Code in public."
                className="text-balance text-2xl font-semibold tracking-tight text-[var(--foreground)] sm:text-3xl"
              />
              <p className="mt-2 max-w-2xl text-pretty text-sm leading-6 text-[var(--muted)]">
                Live contribution activity from GitHub.
              </p>
            </div>
          </SectionReveal>

          <SectionReveal className="mt-8 sm:mt-9">
            <GitHubHeatmap />
          </SectionReveal>
        </div>
      </section>

      <section id="learning" className="section">
        <div className={sectionGrid}>
          <SectionReveal>
            <h2 className="eyebrow">05 / Learning now</h2>
          </SectionReveal>

          <SectionReveal
            staggerSelector="[data-learning-row]"
            className="divide-y divide-[var(--line-soft)] border-y border-[var(--line-soft)]"
          >
            {learningNow.map((item) => (
              <div
                key={item.label}
                data-learning-row
                className="group grid gap-1.5 py-4 transition-colors duration-200 hover:bg-[var(--hover-surface)] sm:grid-cols-[minmax(130px,180px)_1fr] sm:items-center sm:gap-8 sm:px-2"
              >
                <span className="flex items-center gap-2.5 font-display font-medium text-[var(--foreground)]">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-[var(--subtle)] transition-colors group-hover:bg-[var(--accent)]"
                  />
                  {item.label}
                </span>
                <span className="text-pretty text-sm leading-6 text-[var(--muted)]">
                  {item.detail}
                </span>
              </div>
            ))}
          </SectionReveal>
        </div>
      </section>

      <section id="education" className="section" aria-labelledby="education-heading">
        <div className={sectionGrid}>
          <SectionReveal>
            <h2 id="education-heading" className="eyebrow">
              06 / Education
            </h2>
          </SectionReveal>

          <SectionReveal>
            <div className="border-y border-[var(--line-soft)] py-6">
              {education.map((item) => (
                <div
                  key={item.title}
                  className="grid gap-2 sm:grid-cols-[1fr_auto] sm:items-start sm:gap-6"
                >
                  <div className="min-w-0">
                    <h3 className="text-balance text-xl font-semibold text-[var(--foreground)] sm:text-2xl">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-[var(--foreground)]/90 sm:text-base">
                      {item.institution}
                    </p>
                    <p className="mt-1.5 max-w-2xl text-pretty text-sm italic leading-6 text-[var(--muted)]">
                      {item.affiliation}
                    </p>
                  </div>
                  <span className="order-first inline-flex w-fit rounded-[4px] border border-[var(--line-soft)] bg-[var(--surface)] px-2.5 py-1 font-mono text-xs text-[var(--accent)] sm:order-none">
                    {item.period}
                  </span>
                </div>
              ))}
            </div>
          </SectionReveal>
        </div>
      </section>

      <ContactSection />

      <footer className="site-footer border-t border-[var(--line-soft)] py-7">
        <div className="container-page flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] text-[var(--subtle)]">
          <span className="whitespace-nowrap">
            © {new Date().getFullYear()} {siteConfig.name}
          </span>
          <span className="whitespace-nowrap">Statistics × Data × AI</span>
          <a
            href="#home"
            className="inline-flex items-center gap-1.5 text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
          >
            <span>Back to top</span>
            <ArrowUp size={12} aria-hidden="true" />
          </a>
        </div>
      </footer>
    </main>
  );
}
