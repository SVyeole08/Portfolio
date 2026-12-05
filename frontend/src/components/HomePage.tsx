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
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-black transition hover:brightness-95"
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
              My goal is to combine statistical thinking with practical
              engineering and machine learning.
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
              <h2 className="text-balance text-2xl font-semibold tracking-tight sm:text-3xl">
                Selected work.
              </h2>
              <p className="mt-2 max-w-2xl text-pretty text-sm leading-6 text-slate-400">
                Projects where data, modeling, implementation, and deployment
                meet.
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
              <h2 className="max-w-2xl text-balance text-2xl font-semibold tracking-tight min-[400px]:text-3xl sm:text-4xl">
                Have an opportunity or project worth discussing?
              </h2>
              <p className="mt-3 max-w-xl text-pretty text-sm leading-6 text-slate-400">
                The fastest way to reach me is by email or LinkedIn.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--foreground)] px-5 py-2.5 text-sm font-semibold text-black"
                >
                  <Mail size={15} aria-hidden="true" /> Email me
                </a>
                <a
                  href={siteConfig.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center rounded-full border border-white/10 px-5 py-2.5 text-sm text-slate-200 hover:bg-white/[.03]"
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <footer className="site-footer border-t border-white/[.08] py-7">
        <div className="container-page flex flex-col justify-between gap-2 text-xs text-slate-500 sm:flex-row">
          <span>
            © {new Date().getFullYear()} {siteConfig.name}
          </span>
          <span>Statistics × Data × AI</span>
        </div>
      </footer>
    </main>
  );
}
