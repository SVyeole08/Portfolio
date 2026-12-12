"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

const API = (process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000").replace(/\/+$/, "");
const USERNAME = "SVyeole08";
const MONTH_NAMES = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

type Day = { date: string; count: number; level: number };
type ContributionResponse = {
  total: number;
  days: Day[];
  source: "github" | "error";
  message?: string;
};

function getLevel(count: number) {
  if (count <= 0) return 0;
  if (count < 2) return 1;
  if (count < 4) return 2;
  if (count < 7) return 3;
  return 4;
}

function normalizeWeeks(days: Day[]) {
  if (!days.length) return [] as Day[][];
  const byDate = new Map(days.map((day) => [day.date, day]));
  const first = new Date(`${days[0].date}T00:00:00Z`);
  const last = new Date(`${days[days.length - 1].date}T00:00:00Z`);
  const start = new Date(first);
  start.setUTCDate(first.getUTCDate() - first.getUTCDay());
  const end = new Date(last);
  end.setUTCDate(last.getUTCDate() + (6 - last.getUTCDay()));

  const result: Day[][] = [];
  for (
    const cursor = new Date(start);
    cursor <= end;
    cursor.setUTCDate(cursor.getUTCDate() + 7)
  ) {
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

function formatReadableDate(iso: string): string {
  const parsed = new Date(`${iso}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return iso;
  return parsed.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

function computeRealSummary(days: Day[]) {
  let activeDays = 0;
  let peakCount = 0;
  let peakDate = "";

  for (const day of days) {
    if (day.count > 0) activeDays += 1;
    if (day.count > peakCount) {
      peakCount = day.count;
      peakDate = day.date;
    }
  }

  let currentStreak = 0;
  for (let i = days.length - 1; i >= 0; i--) {
    if (days[i].count > 0) {
      currentStreak += 1;
    } else if (i === days.length - 1) {
      // Allow today to have 0 commits while preserving an ongoing streak up to yesterday
      continue;
    } else {
      break;
    }
  }

  return { activeDays, peakCount, peakDate, currentStreak };
}

export function GitHubHeatmap() {
  const [data, setData] = useState<ContributionResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [hoveredDay, setHoveredDay] = useState<Day | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    fetch(`${API}/api/github/contributions?username=${USERNAME}`, {
      signal: controller.signal,
      cache: "no-store",
    })
      .then(async (response) => {
        if (!response.ok) {
          const payload = await response.json().catch(() => null);
          const detail =
            payload && typeof payload.detail === "string"
              ? payload.detail
              : `API returned ${response.status}`;
          throw new Error(detail);
        }
        return response.json();
      })
      .then((result: ContributionResponse) => setData(result))
      .catch((error) => {
        if (error.name !== "AbortError") {
          const message =
            error instanceof Error &&
            error.message &&
            error.message !== "Failed to fetch"
              ? error.message
              : "Could not reach the backend API.";
          setData({ total: 0, days: [], source: "error", message });
        }
      })
      .finally(() => setLoading(false));
    return () => controller.abort();
  }, []);

  const weeks = useMemo(() => normalizeWeeks(data?.days || []), [data?.days]);

  const monthMarkers = useMemo(() => {
    let lastMonth = -1;
    return weeks.map((week, idx) => {
      const firstDay = week[0];
      if (!firstDay) return "";
      const month = Number(firstDay.date.slice(5, 7)) - 1;
      if (month !== lastMonth && (idx > 0 || Number(firstDay.date.slice(8, 10)) <= 7)) {
        lastMonth = month;
        return MONTH_NAMES[month] ?? "";
      }
      return "";
    });
  }, [weeks]);

  const summary = useMemo(() => computeRealSummary(data?.days || []), [data?.days]);

  // On narrow screens the grid overflows; start at the most recent weeks.
  const scrollToLatest = useCallback((node: HTMLDivElement | null) => {
    if (node) node.scrollLeft = node.scrollWidth;
  }, []);

  if (loading) {
    return (
      <div className="surface-panel p-6 sm:p-7">
        <div className="flex items-center justify-between gap-4 border-b border-[var(--line-soft)] pb-4">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--muted)] github-loading">
            Loading GitHub contribution activity…
          </p>
          <span className="h-2 w-2 rounded-full bg-[var(--accent)] github-loading" />
        </div>
        <div className="mt-5 grid grid-cols-12 gap-1.5 opacity-30">
          {Array.from({ length: 36 }).map((_, i) => (
            <span
              key={i}
              className="h-3 rounded-[2px] bg-[var(--heat-0)] github-loading"
            />
          ))}
        </div>
      </div>
    );
  }

  if (!data || data.source === "error" || !data.days.length) {
    return (
      <div className="surface-panel p-6 sm:p-7">
        <p className="text-sm font-medium text-[var(--foreground)]">
          GitHub activity is unavailable right now.
        </p>
        <p className="mt-2 max-w-2xl text-xs leading-5 text-[var(--muted)]">
          {data?.message ||
            "Configure GITHUB_TOKEN in backend/.env and restart FastAPI."}
        </p>
      </div>
    );
  }

  return (
    <div className="surface-panel p-5 sm:p-7">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--line-soft)] pb-5">
        <div className="flex flex-wrap items-baseline gap-x-8 gap-y-3">
          <div>
            <p className="font-display text-3xl font-semibold tracking-tight text-[var(--foreground)]">
              {data.total.toLocaleString()}
            </p>
            <p className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--subtle)]">
              Contributions (12 mo)
            </p>
          </div>
          <div className="hidden h-7 w-px bg-[var(--line-soft)] sm:block" aria-hidden="true" />
          <div>
            <p className="font-mono text-lg font-medium text-[var(--foreground)]">
              {summary.activeDays}
            </p>
            <p className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--subtle)]">
              Active days
            </p>
          </div>
          {summary.peakCount > 0 && (
            <div>
              <p className="font-mono text-lg font-medium text-[var(--foreground)]">
                {summary.peakCount}
              </p>
              <p className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--subtle)]">
                Best day
              </p>
            </div>
          )}
          {summary.currentStreak > 0 && (
            <div>
              <p className="font-mono text-lg font-medium text-[var(--accent)]">
                {summary.currentStreak}d
              </p>
              <p className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--subtle)]">
                Current streak
              </p>
            </div>
          )}
        </div>

        <a
          href="https://github.com/SVyeole08"
          target="_blank"
          rel="noreferrer"
          aria-label="Visit SVyeole08 on GitHub"
          className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] px-3.5 py-1.5 font-mono text-xs text-[var(--muted)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent)]"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="h-4 w-4 fill-current"
          >
            <path d="M12 .297a12 12 0 0 0-3.797 23.4c.6.111.82-.261.82-.577v-2.234c-3.338.726-4.043-1.416-4.043-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.108-.775.418-1.305.762-1.605-2.665-.3-5.467-1.333-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.536-1.524.117-3.176 0 0 1.008-.322 3.301 1.23a11.5 11.5 0 0 1 6.006 0c2.291-1.552 3.297-1.23 3.297-1.23.655 1.652.243 2.873.12 3.176.77.84 1.235 1.91 1.235 3.221 0 4.61-2.807 5.628-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.216.694.825.576A12.001 12.001 0 0 0 12 .297" />
          </svg>
          <span>@{USERNAME}</span>
        </a>
      </div>

      <div
        ref={scrollToLatest}
        tabIndex={0}
        role="region"
        aria-label="GitHub contribution calendar, scroll horizontally for earlier weeks"
        className="theme-scroll mt-5 overflow-x-auto pb-2"
        onMouseLeave={() => setHoveredDay(null)}
      >
        <div className="w-max">
          {/* Month axis labels */}
          <div className="mb-1.5 flex gap-1.5">
            {monthMarkers.map((label, idx) => (
              <span
                key={idx}
                className="w-[14px] shrink-0 font-mono text-[10px] text-[var(--subtle)] max-[720px]:w-[11px]"
              >
                {label}
              </span>
            ))}
          </div>

          <div className="flex gap-1.5">
            {weeks.map((week, wi) => (
              <div key={wi} className="flex flex-col gap-1.5">
                {week.map((day) => (
                  <button
                    key={day.date}
                    type="button"
                    onMouseEnter={() => setHoveredDay(day)}
                    onFocus={() => setHoveredDay(day)}
                    onBlur={() => setHoveredDay(null)}
                    className="heat-cell heat-cell-interactive cursor-pointer p-0"
                    data-level={getLevel(day.count)}
                    aria-label={`${day.count} contribution${day.count === 1 ? "" : "s"} on ${formatReadableDate(day.date)}`}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--line-soft)] pt-3.5 text-[11px] text-[var(--subtle)]">
        <div className="min-h-4 font-mono text-[11px]" aria-live="polite">
          {hoveredDay ? (
            <span className="text-[var(--foreground)]">
              <span className="text-[var(--accent)]">{hoveredDay.count}</span>{" "}
              contribution{hoveredDay.count === 1 ? "" : "s"} ·{" "}
              {formatReadableDate(hoveredDay.date)}
            </span>
          ) : (
            <span>Hover or focus any cell to inspect daily activity</span>
          )}
        </div>

        <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider">
          <span>Less</span>
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <i className="heat-cell" />
            <i className="heat-cell" data-level="1" />
            <i className="heat-cell" data-level="2" />
            <i className="heat-cell" data-level="3" />
            <i className="heat-cell" data-level="4" />
          </div>
          <span>More</span>
        </div>
      </div>
    </div>
  );
}
