import { ArrowUpRight, FileText, GitBranch } from "lucide-react";
import type { Project } from "../data/portfolio";

export function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  return (
    <article className="grid gap-3 border-b border-white/[.08] py-7 sm:gap-5 md:grid-cols-[64px_1fr_auto] md:items-start md:gap-8">
      <span className="font-mono text-xs text-slate-600">
        {String(index).padStart(2, "0")}
      </span>

      <div className="min-w-0">
        <p className="eyebrow">{project.eyebrow}</p>
        <h3 className="mt-2 text-2xl font-semibold tracking-tight">
          {project.title}
        </h3>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
          {project.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-slate-600">
          {project.stack.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap gap-4 text-sm md:justify-end">
        <a
          href={project.github}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 text-slate-400 hover:text-white"
        >
          <GitBranch size={15} /> GitHub
        </a>

        {project.docs && (
          <a
            href={project.docs}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-slate-400 hover:text-white"
          >
            <FileText size={15} /> API Docs
          </a>
        )}

        <a
          href={project.demo}
          target="_blank"
          rel="noreferrer"
          data-cursor-view
          className="inline-flex items-center gap-1.5 text-[var(--accent)] hover:brightness-110"
        >
          Live <ArrowUpRight size={15} />
        </a>
      </div>
    </article>
  );
}
