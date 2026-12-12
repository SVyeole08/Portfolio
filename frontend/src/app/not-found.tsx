import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { ThemeToggle } from "../components/ThemeToggle";

export const metadata: Metadata = {
  title: "404 : Page Not Found | Sarvadnya Yeole",
  description:
    "This page couldn't be found. Return to Sarvadnya Yeole's portfolio.",
};

export default function NotFound() {
  return (
    <main className="flex min-h-screen min-h-[100dvh] flex-col overflow-hidden bg-[var(--background)] text-[var(--foreground)]">
      <header className="relative z-10 border-b border-[var(--line-soft)]">
        <div className="container-page flex items-center justify-between py-5 sm:py-6">
          <a
            href="/"
            aria-label="Sarvadnya Yeole homepage"
            className="font-mono text-xl font-bold tracking-tight"
          >
            SY<span className="text-[var(--accent)]">.</span>
          </a>

          <div className="flex items-center gap-4">
            <span className="font-mono text-[10px] tracking-[0.15em] text-[var(--subtle)] sm:text-xs sm:tracking-[0.2em]">
              PERSONAL PORTFOLIO
            </span>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <section className="relative z-10 flex flex-1 items-center">
        <div className="container-page py-12 sm:py-20 lg:py-28">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-[var(--subtle)]">
            <span className="inline-flex items-center gap-2 text-[#FF5B5B]">
              <span className="h-2 w-2 rounded-full bg-[#FF5B5B]" />
              ERROR 404
            </span>

            <span
              className="hidden h-4 w-px bg-[var(--line)] sm:block"
              aria-hidden="true"
            />

            <span className="inline-flex items-center tracking-wider">
              ROUTE NOT FOUND
            </span>
          </div>

          <div className="mt-8 grid items-center gap-10 sm:mt-10 md:grid-cols-[1fr_minmax(220px,280px)] lg:grid-cols-[1fr_340px] lg:gap-14">
            <div className="min-w-0">
              <h1 className="hero-title break-words text-balance font-semibold">
                Well, this is an
                <br />
                unexpected
                <br />
                <span className="text-[#FF5B5B]">discovery.</span>
              </h1>

              <p className="mt-5 max-w-2xl text-pretty text-base leading-7 text-[var(--muted)] sm:text-lg">
                Looks like you&apos;ve wandered outside my dataset. The page
                you&apos;re looking for might have moved or never existed.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="/"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-ink)] transition hover:brightness-95"
                >
                  <ArrowLeft size={15} aria-hidden="true" />
                  Back to homepage
                </a>
              </div>
            </div>

            <div
              aria-hidden="true"
              className="relative select-none py-4 md:py-0"
            >
              <span className="font-mono text-[clamp(7rem,20vw,13rem)] font-bold leading-none tracking-[-0.12em] text-[#FF5B5B]/50">
                404
              </span>

              <div className="absolute bottom-0 right-0 font-mono text-xs tracking-widest text-[#FF5B5B]">
                NOT FOUND.
              </div>
            </div>
          </div>

          <div className="mt-12 border-t border-[var(--line)] pt-5 sm:mt-16 lg:mt-20">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[10px] tracking-wider text-[var(--subtle)] sm:text-xs">
                <span>STATUS: 404</span>
                <span>TYPE: NOT_FOUND</span>
                <span className="text-[#FF5B5B]">HTTP</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="site-footer relative z-10 border-t border-[var(--line-soft)] py-7">
        <div className="container-page flex flex-col justify-between gap-2 font-mono text-xs text-[var(--subtle)] sm:flex-row">
          <span>© {new Date().getFullYear()} Sarvadnya Yeole</span>
          <span>Statistics × Data × AI</span>
        </div>
      </footer>
    </main>
  );
}
