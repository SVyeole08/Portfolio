
import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "404 — Page Not Found | Sarvadnya Yeole",
  description:
    "This page couldn't be found. Return to Sarvadnya Yeole's portfolio.",
};

export default function NotFound() {
  return (
    <main className="relative isolate flex min-h-screen flex-col overflow-hidden bg-[var(--background)] text-[var(--foreground)]">

      {/* Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute inset-0 opacity-[0.035] [background-image:linear-gradient(rgba(255,255,255,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.5)_1px,transparent_1px)] [background-size:64px_64px]" />

        <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF5B5B] opacity-[0.045] blur-[130px]" />
      </div>

      {/* Header */}
      <header className="container-page flex w-full items-center justify-between py-7">
        <a
          href="/"
          aria-label="Sarvadnya Yeole homepage"
          className="group flex items-center gap-1 font-mono text-xl font-bold tracking-tight"
        >
          SY<span className="text-[var(--accent)]">.</span>
        </a>

        <span className="font-mono text-[10px] tracking-[0.2em] text-slate-500 sm:text-xs">
          PERSONAL PORTFOLIO
        </span>
      </header>

      {/* Main content */}
      <section className="container-page flex flex-1 flex-col justify-center py-16">
        <div className="mx-auto w-full max-w-4xl">

          {/* Error status */}
          <div className="mb-10 flex items-center gap-3">
            <span className="font-mono text-xs tracking-[0.18em] text-[#FF5B5B]">
              ERROR 404
              <span className="mx-1 text-slate-600">/</span>
              ROUTE NOT FOUND
            </span>
          </div>

          {/* Main layout */}
          <div className="grid items-center gap-10 md:grid-cols-[1fr_auto]">

            {/* Text content */}
            <div>
              <h1 className="max-w-2xl text-5xl font-semibold leading-[1.12] tracking-[-0.055em] sm:text-6xl md:text-7xl">
                Well, this is an
                <br />
                unexpected
                <br />
                <span className="text-[#FF5B5B]">
                  discovery.
                </span>
              </h1>

              <p className="mt-7 max-w-md text-sm leading-7 text-slate-400 sm:text-base">
                Looks like you've wandered outside my dataset.
                The page you're looking for might have moved
                or never existed.
              </p>

              {/* Homepage button */}
              <a
                href="/"
                className="group mt-9 inline-flex min-h-12 items-center gap-3 rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-black transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgba(184,243,107,0.15)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
              >
                <ArrowLeft size={16} aria-hidden="true" />
                Back to homepage

                <ArrowUpRight
                  size={15}
                  aria-hidden="true"
                  className="ml-2 opacity-50 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            </div>

            {/* 404 typography */}
            <div
              aria-hidden="true"
              className="relative select-none py-4 md:py-0"
            >
              <span className="font-mono text-[clamp(7rem,20vw,13rem)] font-bold leading-none tracking-[-0.12em] text-[#FF5B5B]/[0.5]">
                404
              </span>

              <div className="absolute bottom-0 right-0 font-mono text-xs tracking-widest text-[#FF5B5B]">
                NOT FOUND.
              </div>
            </div>
          </div>

          {/* Technical details */}
          <div className="mt-20 border-t border-white/[0.08] pt-5">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[10px] tracking-wider text-slate-500 sm:text-xs">
                <span>STATUS: 404</span>
                <span>TYPE: NOT_FOUND</span>
                <span className="text-[#FF5B5B]">HTTP</span>
              </div>

              <span className="font-mono text-[10px] tracking-wider text-slate-600 sm:text-xs">
                STATISTICS × DATA × AI
              </span>
            </div>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="container-page flex w-full items-center justify-between border-t border-white/[0.06] py-5">
        <span className="text-xs text-slate-500">
          Sarvadnya Yeole
        </span>

        <span className="font-mono text-[10px] text-slate-600">
          © {new Date().getFullYear()}
        </span>
      </footer>

    </main>
  );
}
