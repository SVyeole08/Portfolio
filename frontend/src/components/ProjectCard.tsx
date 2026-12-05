import { ArrowUpRight, FileText, Github } from "lucide-react";
import type { Project } from "../data/portfolio";

const linkBase = "inline-flex min-h-11 items-center gap-1.5 transition-colors";

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <article className="grid gap-3 border-b border-white/[.08] py-7 sm:gap-5 md:grid-cols-[64px_1fr_auto] md:items-start md:gap-8">
      <span className="font-mono text-xs text-slate-600">{String(index).padStart(2, "0")}</span>
      <div className="min-w-0">
        <p className="eyebrow">{project.eyebrow}</p>
        <h3 className="mt-2 text-balance break-words text-xl font-semibold tracking-tight sm:text-2xl">{project.title}</h3>
        <p className="mt-2 max-w-2xl text-pretty text-sm leading-6 text-slate-400">{project.description}</p>
        <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-slate-500" aria-label="Tech stack">
          {project.stack.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
      <div className="flex flex-wrap gap-x-5 gap-y-0 text-sm md:justify-end md:gap-x-4">
        <a href={project.github} target="_blank" rel="noreferrer" className={`${linkBase} text-slate-400 hover:text-white`}>
          <Github size={15} aria-hidden="true" /> GitHub
        </a>
        {project.docs && (
          <a href={project.docs} target="_blank" rel="noreferrer" className={`${linkBase} text-slate-400 hover:text-white`}>
            <FileText size={15} aria-hidden="true" /> API Docs
          </a>
        )}
        <a href={project.demo} target="_blank" rel="noreferrer" className={`${linkBase} text-[var(--accent)] hover:brightness-110`}>
          Live <ArrowUpRight size={15} aria-hidden="true" />
          <span className="sr-only">{`demo of ${project.title} (opens in new tab)`}</span>
        </a>
      </div>
    </article>
  );
}
