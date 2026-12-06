import { Reveal } from "./Reveal";

type SkillGroup = { category: string; items: string[] };

export function SkillsList({ groups }: { groups: SkillGroup[] }) {
  return (
    <div className="divide-y divide-white/[.08] border-y border-white/[.08]">
      {groups.map((group) => (
        <Reveal
          key={group.category}
          className="skill-row grid gap-3 py-5 sm:grid-cols-[minmax(150px,220px)_1fr] sm:gap-8"
        >
          <h3 className="flex items-center gap-2.5 self-start font-medium text-slate-200 sm:min-h-8">
            <span className="skill-marker" aria-hidden="true" />
            <span className="text-pretty">{group.category}</span>
            <span className="ml-auto font-mono text-[11px] text-slate-600 sm:ml-0">
              <span className="sr-only">, </span>
              {String(group.items.length).padStart(2, "0")}
              <span className="sr-only"> skills</span>
            </span>
          </h3>
          <ul className="flex flex-wrap gap-2">
            {group.items.map((item) => (
              <li key={item} className="skill-chip">
                {item}
              </li>
            ))}
          </ul>
        </Reveal>
      ))}
    </div>
  );
}
