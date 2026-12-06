"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

const API = (process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000").replace(/\/+$/, "");
const USERNAME = "SVyeole08";
type Day = { date: string; count: number; level: number };
type ContributionResponse = { total: number; days: Day[]; source: "github" | "error"; message?: string };

function getLevel(count: number) {
  if (count <= 0) return 0;
  if (count < 2) return 1;
  if (count < 4) return 2;
  if (count < 7) return 3;
  return 4;
}

function normalizeWeeks(days: Day[]) {
  if (!days.length) return [] as Day[][];
  const byDate = new Map(days.map(day => [day.date, day]));
  const first = new Date(`${days[0].date}T00:00:00Z`);
  const last = new Date(`${days[days.length - 1].date}T00:00:00Z`);
  const start = new Date(first);
  start.setUTCDate(first.getUTCDate() - first.getUTCDay());
  const end = new Date(last);
  end.setUTCDate(last.getUTCDate() + (6 - last.getUTCDay()));

  const result: Day[][] = [];
  for (const cursor = new Date(start); cursor <= end; cursor.setUTCDate(cursor.getUTCDate() + 7)) {
    const week: Day[] = [];
    for (let i = 0; i < 7; i++) {
      const d = new Date(cursor);
      d.setUTCDate(cursor.getUTCDate() + i);
      const iso = d.toISOString().slice(0, 10);
      const existing = byDate.get(iso);
      week.push(existing || { date: iso, count: 0, level: 0 });
    }
    result.push(week);
  }
  return result;
}

export function GitHubHeatmap() {
  const [data, setData] = useState<ContributionResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    fetch(`${API}/api/github/contributions?username=${USERNAME}`, { signal: controller.signal, cache: "no-store" })
      .then(async response => {
        if (!response.ok) {
          const payload = await response.json().catch(() => null);
          const detail = payload && typeof payload.detail === "string" ? payload.detail : `API returned ${response.status}`;
          throw new Error(detail);
        }
        return response.json();
      })
      .then((result: ContributionResponse) => setData(result))
      .catch(error => {
        if (error.name !== "AbortError") {
          const message = error instanceof Error && error.message && error.message !== "Failed to fetch"
            ? error.message
            : "Could not reach the backend API. Make sure FastAPI is running.";
          setData({ total: 0, days: [], source: "error", message });
        }
      })
      .finally(() => setLoading(false));
    return () => controller.abort();
  }, []);

  const weeks = useMemo(() => normalizeWeeks(data?.days || []), [data?.days]);

  // On narrow screens the grid overflows; start at the most recent weeks.
  const scrollToLatest = useCallback((node: HTMLDivElement | null) => {
    if (node) node.scrollLeft = node.scrollWidth;
  }, []);

  if (loading) {
    return <div className="border-y border-white/[.08] py-6"><p className="text-sm text-slate-500 github-loading">Loading GitHub contribution activity…</p></div>;
  }

  if (!data || data.source === "error" || !data.days.length) {
    return (
      <div className="border-y border-white/[.08] py-6">
        <p className="text-sm font-medium text-slate-300">GitHub activity is unavailable right now.</p>
        <p className="mt-2 max-w-2xl text-xs leading-5 text-slate-600">{data?.message || "Configure GITHUB_TOKEN in backend/.env and restart FastAPI."}</p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-white/[.08] pb-4">
        <div><p className="text-2xl font-semibold tracking-tight">{data.total.toLocaleString()}</p><p className="mt-1 text-xs text-slate-600">contributions in the last year</p></div>
        <a
          href="https://github.com/SVyeole08"
          target="_blank"
          rel="noreferrer"
          aria-label="Visit SVyeole08 on GitHub"
          className="inline-flex text-slate-400 hover:text-[var(--accent)]"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="h-5 w-5 fill-current"
          >
            <path d="M12 .297a12 12 0 0 0-3.797 23.4c.6.111.82-.261.82-.577v-2.234c-3.338.726-4.043-1.416-4.043-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.108-.775.418-1.305.762-1.605-2.665-.3-5.467-1.333-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.536-1.524.117-3.176 0 0 1.008-.322 3.301 1.23a11.5 11.5 0 0 1 6.006 0c2.291-1.552 3.297-1.23 3.297-1.23.655 1.652.243 2.873.12 3.176.77.84 1.235 1.91 1.235 3.221 0 4.61-2.807 5.628-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.216.694.825.576A12.001 12.001 0 0 0 12 .297" />
          </svg>
        </a>
      </div>

      <div
        ref={scrollToLatest}
        tabIndex={0}
        role="region"
        aria-label="GitHub contribution calendar, scroll horizontally for earlier weeks"
        className="theme-scroll mt-5 overflow-x-auto pb-1"
      >
        <div className="flex w-max gap-1.5">
          {weeks.map((week, wi) => (
            <div key={wi} className="flex flex-col gap-1.5">
              {week.map(day => (
                <div key={day.date} className="heat-cell" data-level={getLevel(day.count)} title={`${day.count} contribution${day.count === 1 ? "" : "s"} · ${day.date}`} aria-label={`${day.count} contributions on ${day.date}`} />
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between text-[11px] text-slate-600">
        <span>Less</span>
        <div className="flex items-center gap-1.5"><i className="heat-cell"/><i className="heat-cell" data-level="1"/><i className="heat-cell" data-level="2"/><i className="heat-cell" data-level="3"/><i className="heat-cell" data-level="4"/></div>
        <span>More</span>
      </div>
    </div>
  );
}
