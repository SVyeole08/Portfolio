import Image from "next/image";
import { Mail, MapPin } from "lucide-react";
import { Navbar } from "./Navbar";
import { Reveal } from "./Reveal";
import { ProjectCard } from "./ProjectCard";
import { GitHubHeatmap } from "./GitHubHeatmap";
import {
  about,
  education,
  learningNow,
  projects,
  siteConfig,
  skills,
} from "../data/portfolio";
import { ResumePreview } from "./ResumePreview";

const sectionGrid = "container-page grid gap-6 md:grid-cols-[minmax(160px,240px)_1fr] md:gap-10 lg:gap-14";

export default function Home() {
  return (
    <main id="home">
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-[var(--accent)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-black"
      >
        Skip to content
      </a>
      <Navbar />

      <section className="hero relative overflow-hidden">
        <div className="container-page py-12 sm:py-20 lg:py-28">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-500">
            <span className="inline-flex items-center gap-2 text-slate-300">
              {siteConfig.availability}
            </span>
            <span className="hidden h-4 w-px bg-white/10 sm:block" aria-hidden="true" />
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={14} aria-hidden="true" /> {siteConfig.location}
            </span>
          </div>

          <div className="mt-8 grid items-center gap-10 sm:mt-10 md:grid-cols-[1fr_minmax(220px,280px)] lg:grid-cols-[1fr_340px] lg:gap-14">
            <div className="min-w-0">
              <p className="eyebrow">Statistics · Data · AI/ML</p>
              <h1 className="hero-title mt-4 text-balance break-words font-semibold leading-[.98] tracking-[-.045em]">
                {siteConfig.name}
                <span className="text-[var(--accent)]">.</span>
              </h1>
              <p className="mt-5 max-w-2xl text-pretty text-lg leading-7 text-slate-300 sm:text-xl sm:leading-8 lg:text-2xl">
                {siteConfig.role}
              </p>
              <p className="mt-4 max-w-2xl text-pretty text-base leading-7 text-slate-400 sm:text-lg">
                {siteConfig.intro}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="hero-project-link inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-black transition hover:brightness-95"
                >
                  View projects
                </a>
                <ResumePreview
                  resumePath={siteConfig.resumePath}
                  fileName="Sarvadnya_Yeole_Resume.pdf"
                />
              </div>
            </div>

            <div className="mx-auto w-full max-w-[240px] min-[400px]:max-w-[280px] md:mx-0 md:max-w-none">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/10 bg-[var(--surface)] shadow-2xl shadow-black/40">
                <Image
                  src={siteConfig.profileImage}
                  alt={`Portrait of ${siteConfig.name}`}
                  fill
                  priority
                  fetchPriority="high"
                  sizes="(max-width: 399px) 240px, (max-width: 1023px) 280px, 340px"
                  className="object-cover object-[center_52%]"
                />
                <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/10" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="section">
        <div className={sectionGrid}>
          <Reveal>
            <h2 className="eyebrow">01 / About</h2>
          </Reveal>
          <Reveal className="flex max-w-3xl flex-col gap-4 text-pretty text-base leading-7 text-slate-400 sm:text-[1.05rem]">
            {about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <p className="text-slate-200">
              I aim to merge my statistical understanding with engineering and
              ML expertise.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section" aria-labelledby="education-heading">
        <div className={sectionGrid}>
          <Reveal>
            <h2 id="education-heading" className="eyebrow">02 / Education</h2>
          </Reveal>
          <Reveal>
            <div className="border-y border-white/10 py-5">
              {education.map((item) => (
                <div
                  key={item.title}
                  className="grid gap-2 sm:grid-cols-[1fr_auto] sm:items-start sm:gap-6"
                >
                  <div className="min-w-0">
                    <h3 className="text-balance text-lg font-semibold sm:text-xl">{item.title}</h3>
                    <p className="mt-1 text-sm text-slate-500">
                      {item.institution}
                    </p>
                    <p className="mt-4 max-w-2xl text-pretty text-sm leading-6 text-slate-400">
                      {item.description}
                    </p>
                  </div>
                  <span className="order-first font-mono text-xs text-slate-500 sm:order-none">
                    {item.period}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section id="skills" className="section">
        <div className={sectionGrid}>
          <Reveal>
            <h2 className="eyebrow">03 / Skills</h2>
          </Reveal>
          <div className="divide-y divide-white/[.08] border-y border-white/[.08]">
            {skills.map((group) => (
              <Reveal
                key={group.category}
                className="grid gap-3 py-5 sm:grid-cols-[minmax(140px,210px)_1fr] sm:gap-8"
              >
                <h3 className="font-medium text-slate-200">{group.category}</h3>
                <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-400">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="section">
        <div className="container-page">
          <Reveal className="grid gap-4 md:grid-cols-[minmax(160px,240px)_1fr] md:gap-10 lg:gap-14">
            <p className="eyebrow">04 / Projects</p>
            <div>
              <h2 className="text-3xl font-semibold tracking-tight">
                Notable projects.
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
                Projects that incorporate data, modelling, development and
                deployment.
              </p>
            </div>
          </Reveal>
          <div className="mt-8 border-t border-white/10 sm:mt-10">
            {projects
              .filter((p) => p.featured)
              .map((p, i) => (
                <Reveal key={p.slug}>
                  <ProjectCard project={p} index={i + 1} />
                </Reveal>
              ))}
          </div>
        </div>
      </section>

      <section id="github" className="section">
        <div className="container-page">
          <Reveal className="grid gap-4 md:grid-cols-[minmax(160px,240px)_1fr] md:gap-10 lg:gap-14">
            <p className="eyebrow">05 / GitHub</p>
            <div>
              <h2 className="text-balance text-2xl font-semibold tracking-tight sm:text-3xl">
                Code in public.
              </h2>
              <p className="mt-2 max-w-2xl text-pretty text-sm leading-6 text-slate-400">
                Live contribution activity from GitHub.
              </p>
            </div>
          </Reveal>
          <div className="mt-8 sm:mt-9">
            <GitHubHeatmap />
          </div>
        </div>
      </section>

      <section id="learning" className="section">
        <div className={sectionGrid}>
          <Reveal>
            <h2 className="eyebrow">06 / Learning now</h2>
          </Reveal>
          <div className="divide-y divide-white/[.08] border-y border-white/[.08]">
            {learningNow.map((item) => (
              <Reveal
                key={item.label}
                className="grid gap-1 py-4 sm:grid-cols-[minmax(120px,170px)_1fr] sm:gap-8"
              >
                <span className="font-medium text-slate-200">{item.label}</span>
                <span className="text-pretty text-sm leading-6 text-slate-400">
                  {item.detail}
                </span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="section">
        <div className={sectionGrid}>
          <Reveal>
            <p className="eyebrow">07 / Contact</p>
          </Reveal>
          <Reveal>
            <div className="border-t border-white/10 pt-6">
              <h2 className="max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">
                Have a suitable project or position?
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-6 text-slate-500">
                The quickest method of contact is via email, GitHub, LinkedIn,
                or X.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--foreground)] text-sm font-semibold text-black sm:w-auto sm:gap-2 sm:px-5"
                >
                  <Mail size={15} aria-hidden="true" />
                  <span className="sr-only sm:not-sr-only">Email</span>
                </a>
                <a
                  href={siteConfig.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-sm text-slate-200 hover:bg-white/[.03] sm:w-auto sm:gap-2 sm:px-5"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="h-4 w-4 fill-current"
                  >
                    <path d="M12 .297a12 12 0 0 0-3.797 23.4c.6.111.82-.261.82-.577v-2.234c-3.338.726-4.043-1.416-4.043-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.108-.775.418-1.305.762-1.605-2.665-.3-5.467-1.333-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.536-1.524.117-3.176 0 0 1.008-.322 3.301 1.23a11.5 11.5 0 0 1 6.006 0c2.291-1.552 3.297-1.23 3.297-1.23.655 1.652.243 2.873.12 3.176.77.84 1.235 1.91 1.235 3.221 0 4.61-2.807 5.628-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.216.694.825.576A12.001 12.001 0 0 0 12 .297" />
                  </svg>
                  <span className="sr-only sm:not-sr-only">GitHub</span>
                </a>
                <a
                  href={siteConfig.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-sm text-slate-200 hover:bg-white/[.03] sm:w-auto sm:gap-2 sm:px-5"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="h-4 w-4 fill-current"
                  >
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.35V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                  <span className="sr-only sm:not-sr-only">LinkedIn</span>
                </a>
                <a
                  href={siteConfig.x}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-sm text-slate-200 hover:bg-white/[.03] sm:w-auto sm:gap-2 sm:px-5"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="h-4 w-4 fill-current"
                  >
                    <path d="M18.901 1.153h3.68l-8.04 9.19 9.46 12.504h-7.406l-5.8-7.584-6.64 7.584H.473l8.6-9.83L0 1.153h7.594l5.243 6.932zm-1.29 19.494h2.039L6.486 3.238H4.298z" />
                  </svg>
                  <span className="sr-only sm:not-sr-only">Twitter/X</span>
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <footer className="site-footer border-t border-white/[.08] py-7">
        <div className="container-page flex items-center justify-between gap-2 text-[10px] text-slate-500 sm:text-xs">
          <span className="whitespace-nowrap">
            © {new Date().getFullYear()} {siteConfig.name}
          </span>
          <span className="whitespace-nowrap">Statistics × Data × AI</span>
        </div>
      </footer>
    </main>
  );
}
