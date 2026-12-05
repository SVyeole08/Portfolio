"use client";

import Image from "next/image";
import { Download, Mail, MapPin } from "lucide-react";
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

export default function Home() {
  return (
    <main id="home">
      <Navbar />

      <section className="relative overflow-hidden pt-16">
        <div className="container-page py-14 sm:py-20 lg:py-28">
          <Reveal>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-500">
              <span className="inline-flex items-center gap-2 text-slate-300">
                {siteConfig.availability}
              </span>
              <span className="hidden h-4 w-px bg-white/10 sm:block" />
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={14} /> {siteConfig.location}
              </span>
            </div>

            <div className="mt-8 grid items-center gap-10 sm:mt-10 md:grid-cols-[1fr_240px] lg:grid-cols-[1fr_340px] lg:gap-14">
              <div className="min-w-0">
                <p className="eyebrow">Statistics · Data · AI/ML</p>
                <h1 className="mt-4 text-[clamp(2.5rem,12vw,3.75rem)] font-semibold leading-[.98] tracking-[-.045em] lg:text-[4.5rem]">
                  {siteConfig.name}
                  <span className="text-[var(--accent)]">.</span>
                </h1>
                <p className="mt-5 max-w-2xl text-lg leading-7 text-slate-300 sm:text-2xl sm:leading-8">
                  {siteConfig.role}
                </p>
                <p className="mt-4 max-w-2xl text-base leading-7 text-slate-500 sm:text-lg">
                  {siteConfig.intro}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href="#projects"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full sm:flex-none bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-black transition hover:brightness-95"
                  >
                    View projects
                  </a>
                  <a
                    href={siteConfig.resumePath}
                    download="Sarvadnya_Yeole_Resume.pdf"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full sm:flex-none border border-white/10 px-5 py-2.5 text-sm font-medium text-slate-200 transition hover:border-white/20 hover:bg-white/[.03]"
                  >
                    <Download size={15} /> Resume
                  </a>
                </div>
              </div>

              <div className="order-first mx-auto w-full max-w-[220px] sm:max-w-[260px] md:order-none md:mx-0 md:max-w-none">
                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/10 bg-[var(--surface)] shadow-2xl shadow-black/40">
                  <Image
                    src={siteConfig.profileImage}
                    alt={siteConfig.name}
                    fill
                    priority
                    sizes="(max-width: 640px) 220px, (max-width: 1024px) 260px, 340px"
                    className="object-cover object-[center_52%]"
                  />
                  <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/10" />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="about" className="section">
        <div className="container-page grid gap-8 md:grid-cols-[240px_1fr] md:gap-14">
          <Reveal>
            <p className="eyebrow">01 / About</p>
          </Reveal>
          <Reveal
            delay={0.06}
            className="max-w-3xl space-y-4 text-[1.05rem] leading-7 text-slate-400"
          >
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

      <section className="section">
        <div className="container-page grid gap-8 md:grid-cols-[240px_1fr] md:gap-14">
          <Reveal>
            <p className="eyebrow">02 / Education</p>
          </Reveal>
          <Reveal delay={0.06}>
            <div className="border-y border-white/10 py-5">
              {education.map((item) => (
                <div
                  key={item.title}
                  className="grid gap-2 sm:grid-cols-[1fr_auto] sm:items-start"
                >
                  <div>
                    <h2 className="text-xl font-semibold">{item.title}</h2>
                    <p className="mt-1 text-sm text-slate-500">
                      {item.institution}
                    </p>
                    <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-400">
                      {item.description}
                    </p>
                  </div>
                  <span className="font-mono text-xs text-slate-600">
                    {item.period}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section id="skills" className="section">
        <div className="container-page grid gap-8 md:grid-cols-[240px_1fr] md:gap-14">
          <Reveal>
            <p className="eyebrow">03 / Skills</p>
          </Reveal>
          <div className="divide-y divide-white/[.08] border-y border-white/[.08]">
            {skills.map((group, i) => (
              <Reveal
                key={group.category}
                delay={i * 0.04}
                className="grid gap-3 py-5 sm:grid-cols-[210px_1fr] sm:gap-8"
              >
                <h3 className="font-medium text-slate-200">{group.category}</h3>
                <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-500">
                  {group.items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="section">
        <div className="container-page">
          <Reveal className="grid gap-4 md:grid-cols-[240px_1fr] md:gap-14">
            <p className="eyebrow">04 / Projects</p>
            <div>
              <h2 className="text-3xl font-semibold tracking-tight">
                Selected work.
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
                Projects where data, modeling, implementation, and deployment
                meet.
              </p>
            </div>
          </Reveal>
          <div className="mt-10 border-t border-white/10">
            {projects
              .filter((p) => p.featured)
              .map((p, i) => (
                <Reveal key={p.slug} delay={i * 0.06}>
                  <ProjectCard project={p} index={i + 1} />
                </Reveal>
              ))}
          </div>
        </div>
      </section>

      <section id="github" className="section">
        <div className="container-page">
          <Reveal className="grid gap-4 md:grid-cols-[240px_1fr] md:gap-14">
            <p className="eyebrow">05 / GitHub</p>
            <div>
              <h2 className="text-3xl font-semibold tracking-tight">
                Code in public.
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
                Live contribution activity from GitHub.
              </p>
            </div>
          </Reveal>
          <div className="mt-9">
            <GitHubHeatmap />
          </div>
        </div>
      </section>

      <section id="learning" className="section">
        <div className="container-page grid gap-8 md:grid-cols-[240px_1fr] md:gap-14">
          <Reveal>
            <p className="eyebrow">06 / Learning now</p>
          </Reveal>
          <div className="divide-y divide-white/[.08] border-y border-white/[.08]">
            {learningNow.map((item, i) => (
              <Reveal
                key={item.label}
                delay={i * 0.04}
                className="grid gap-1 py-4 sm:grid-cols-[170px_1fr] sm:gap-8"
              >
                <span className="font-medium text-slate-200">{item.label}</span>
                <span className="text-sm leading-6 text-slate-500">
                  {item.detail}
                </span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="section">
        <div className="container-page grid gap-8 md:grid-cols-[240px_1fr] md:gap-14">
          <Reveal>
            <p className="eyebrow">07 / Contact</p>
          </Reveal>
          <Reveal delay={0.06}>
            <div className="border-t border-white/10 pt-6">
              <h2 className="max-w-2xl text-2xl font-semibold tracking-tight sm:text-4xl">
                Have an opportunity or project worth discussing?
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-6 text-slate-500">
                The fastest way to reach me is by email or LinkedIn.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-black sm:flex-none"
                >
                  <Mail size={15} /> Email me
                </a>
                <a
                  href={siteConfig.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex flex-1 items-center justify-center rounded-full border sm:flex-none border-white/10 px-5 py-2.5 text-sm text-slate-200 hover:bg-white/[.03]"
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <footer className="border-t border-white/[.08] py-7">
        <div className="container-page flex flex-col justify-between gap-2 text-xs text-slate-600 sm:flex-row">
          <span>
            © {new Date().getFullYear()} {siteConfig.name}
          </span>
          <span>Statistics × Data × AI</span>
        </div>
      </footer>
    </main>
  );
}
