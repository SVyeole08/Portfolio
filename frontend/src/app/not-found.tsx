import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "404 : Page Not Found | Sarvadnya Yeole",
  description:
    "This page couldn't be found. Return to Sarvadnya Yeole's portfolio.",
};

export default function NotFound() {
  return (
    <main className="flex min-h-screen min-h-[100dvh] flex-col overflow-hidden bg-[var(--background)] text-[var(--foreground)]">
      {/* Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-0"
      >
        <div className="absolute inset-0 opacity-[0.035] [background-image:linear-gradient(rgba(255,255,255,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.5)_1px,transparent_1px)] [background-size:64px_64px]" />

        <div className="absolute left-1/2 top-1/2 h-[450px] w-[450px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF5B5B] opacity-[0.035] blur-[130px]" />
      </div>

      {/* Header */}
      <header className="relative z-10">
        <div className="container-page flex items-center justify-between py-5 sm:py-6">
          <a
            href="/"
            aria-label="Sarvadnya Yeole homepage"
            className="font-mono text-xl font-bold tracking-tight"
          >
            SY<span className="text-[var(--accent)]">.</span>
          </a>

          <span className="font-mono text-[10px] tracking-[0.15em] text-slate-500 sm:text-xs sm:tracking-[0.2em]">
            PERSONAL PORTFOLIO
          </span>
        </div>
      </header>

      {/* Main */}
      <section className="relative z-10 flex flex-1 items-center">
        <div className="container-page py-12 sm:py-20 lg:py-28">
          {/* Status */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-500">
            <span className="inline-flex items-center gap-2 text-[#FF5B5B]">
              <span className="h-2 w-2 rounded-full bg-[#FF5B5B] shadow-[0_0_12px_#FF5B5B]" />
              ERROR 404
            </span>

            <span
              className="hidden h-4 w-px bg-white/10 sm:block"
              aria-hidden="true"
            />

            <span className="inline-flex items-center font-mono text-xs tracking-wider">
              ROUTE NOT FOUND
            </span>
          </div>

          {/* Hero layout — matching homepage */}
          <div className="mt-8 grid items-center gap-10 sm:mt-10 md:grid-cols-[1fr_minmax(220px,280px)] lg:grid-cols-[1fr_340px] lg:gap-14">
            {/* Left content */}
            <div className="min-w-0">
              <h1 className="hero-title break-words text-balance font-semibold leading-[.98] tracking-[-.045em]">
                Well, this is an
                <br />
                unexpected
                <br />
                <span className="text-[#FF5B5B]">discovery.</span>
              </h1>

              <p className="mt-5 max-w-2xl text-pretty text-base leading-7 text-slate-400 sm:text-lg">
                Looks like you've wandered outside my dataset. The page you're
                looking for might have moved or never existed.
              </p>

              {/* Button */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="/"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-black transition hover:brightness-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
                >
                  <ArrowLeft size={15} aria-hidden="true" />
                  Back to homepage
                </a>
              </div>
            </div>

            {/* Right visual */}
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
          <div className="mt-12 border-t border-white/10 pt-5 sm:mt-16 lg:mt-20">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[10px] tracking-wider text-slate-500 sm:text-xs">
                <span>STATUS: 404</span>
                <span>TYPE: NOT_FOUND</span>
                <span className="text-[#FF5B5B]">HTTP</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="site-footer relative z-10 border-t border-white/[.08] py-7">
        <div className="container-page flex flex-col justify-between gap-2 text-xs text-slate-500 sm:flex-row">
          <span>© {new Date().getFullYear()} Sarvadnya Yeole</span>

          <span>Statistics × Data × AI</span>
        </div>
      </footer>
    </main>
  );
}
