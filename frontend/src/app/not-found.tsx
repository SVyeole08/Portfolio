import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="relative flex min-h-dvh flex-col overflow-hidden bg-[var(--background)]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_42%,rgba(184,243,107,0.09),transparent_52%)]"
      />

      <header className="relative z-10 border-b border-white/[.07]">
        <div className="container-page flex h-14 items-center justify-between">
          <Link
            href="/"
            className="-ml-2 flex h-11 items-center rounded-full px-2 font-mono text-base font-bold tracking-tight"
            aria-label="Sarvadnya Yeole home"
          >
            SY<span className="text-[var(--accent)]">.</span>
          </Link>
          <span className="font-mono text-xs text-slate-500">
            <span className="text-[var(--accent)]">/</span> page not found
          </span>
        </div>
      </header>

      <section
        className="relative z-10 flex flex-1 items-center py-16"
        aria-labelledby="not-found-title"
      >
        <div className="container-page">
          <div className="mx-auto max-w-3xl text-center">
            <p className="eyebrow">Error 404 · Lost in the data</p>

            <div className="relative mx-auto mt-6 w-fit">
              <span
                aria-hidden="true"
                className="select-none font-mono text-[clamp(8rem,35vw,19rem)] font-bold leading-[.78] tracking-[-.1em] text-white/[.035]"
              >
                404
              </span>
              <span
                aria-hidden="true"
                className="absolute inset-0 flex items-center justify-center font-mono text-[clamp(8rem,35vw,19rem)] font-bold leading-[.78] tracking-[-.1em] text-[var(--accent)]"
              >
                404
              </span>
            </div>

            <h1
              id="not-found-title"
              className="mt-10 text-balance text-3xl font-semibold tracking-tight sm:text-5xl"
            >
              This page is off the map.
            </h1>
            <p className="mx-auto mt-4 max-w-lg text-pretty text-sm leading-6 text-slate-400 sm:text-base sm:leading-7">
              The link may be outdated, or the page may have moved. Let&apos;s
              get you back to something familiar.
            </p>

            <Link
              href="/"
              className="mt-8 inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-black transition hover:brightness-95 focus-visible:outline-offset-4"
            >
              <ArrowLeft size={16} aria-hidden="true" />
              Back to homepage
            </Link>

            <p className="mt-12 font-mono text-xs text-slate-600">
              <span className="text-[var(--accent)]">SY</span>
              <span className="mx-2 text-slate-700">/</span>
              Statistics × Data × AI
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
