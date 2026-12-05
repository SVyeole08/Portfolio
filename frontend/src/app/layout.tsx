import { Suspense } from "react";
import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { BOOT_LOADER_CSS, BOOT_LOADER_SCRIPT } from "../components/bootLoader";
import { SmoothScroll } from "../components/SmoothScroll";
import { TokenDecoderLoader } from "../components/TokenDecoderLoader";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: "Sarvadnya Yeole",
  description: "Portfolio of Sarvadnya Yeole — statistics, data science, machine learning and software development.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0a0b0d",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" style={{ background: "#0a0b0d" }} suppressHydrationWarning>
      <head>
        <style dangerouslySetInnerHTML={{ __html: BOOT_LOADER_CSS }} />
        <script dangerouslySetInnerHTML={{ __html: BOOT_LOADER_SCRIPT }} />
      </head>
      <body className={`${inter.variable} ${mono.variable}`} style={{ background: "#0a0b0d" }} suppressHydrationWarning>
        <div id="boot-loader" role="status" aria-live="polite" aria-label="Loading portfolio" suppressHydrationWarning>
          <div className="boot-glow" />
          <div className="boot-panel">
            <p className="boot-kicker">Portfolio</p>
            <p className="boot-name">
              <span id="boot-loader-text" suppressHydrationWarning>
                ········· ·····
              </span>
              <span className="boot-caret">_</span>
            </p>
            <p className="boot-tags">
              Statistics <span>×</span> Data <span>×</span> AI
            </p>
            <div className="boot-progress">
              <div className="boot-progress-row">
                <span>Preparing experience</span>
                <span id="boot-loader-pct" suppressHydrationWarning>
                  00%
                </span>
              </div>
              <div className="boot-track">
                <div id="boot-loader-bar" suppressHydrationWarning />
              </div>
            </div>
            <div className="boot-meta">
              <span>SY / Portfolio</span>
              <span>
                <i /> Initializing
              </span>
            </div>
          </div>
        </div>
        <Suspense fallback={null}>
          <TokenDecoderLoader onlyOncePerSession={true}>
            <SmoothScroll>{children}</SmoothScroll>
          </TokenDecoderLoader>
        </Suspense>
      </body>
    </html>
  );
}
