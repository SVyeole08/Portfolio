import { Suspense } from "react";
import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { BOOT_LOADER_CSS, BOOT_LOADER_SCRIPT } from "../components/bootLoader";
import { SmoothScroll } from "../components/SmoothScroll";
import { TokenDecoderLoader } from "../components/TokenDecoderLoader";
import { siteConfig } from "../data/portfolio";
import { getSiteUrl, getXHandle, siteSeo } from "../lib/seo";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700"],
  display: "swap",
});
const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
  preload: false,
});

const siteUrl = getSiteUrl();
const xHandle = getXHandle(siteConfig.x);

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: {
    default: siteSeo.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteSeo.description,
  applicationName: `${siteConfig.name} Portfolio`,
  authors: [{ name: siteConfig.name, url: siteConfig.github }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  category: "technology",
  referrer: "origin-when-cross-origin",
  keywords: siteSeo.keywords,
  alternates: {
    canonical: "/",
  },
  formatDetection: { telephone: false, email: false, address: false },
  openGraph: {
    type: "profile",
    firstName: "Sarvadnya",
    lastName: "Yeole",
    username: "SVyeole08",
    locale: "en_IN",
    url: "/",
    siteName: `${siteConfig.name} Portfolio`,
    title: siteSeo.title,
    description: siteSeo.description,
  },
  twitter: {
    card: "summary_large_image",
    title: siteSeo.title,
    description: siteSeo.description,
    ...(xHandle ? { creator: xHandle, site: xHandle } : {}),
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#09090b" },
    { media: "(prefers-color-scheme: light)", color: "#f6f4ef" },
  ],
};

const THEME_SCRIPT = `
(function () {
  try {
    var theme = localStorage.getItem("portfolio-theme");
    if (theme === "light" || theme === "dark") {
      document.documentElement.dataset.theme = theme;
      document.documentElement.style.colorScheme = theme;
    }
  } catch (error) {
    console.warn("Could not read the saved theme preference.", error);
  }
})();
`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className={`${inter.variable} ${display.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <style dangerouslySetInnerHTML={{ __html: BOOT_LOADER_CSS }} />
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <script dangerouslySetInnerHTML={{ __html: BOOT_LOADER_SCRIPT }} />
      </head>
      <body suppressHydrationWarning>
        <div
          id="boot-loader"
          role="status"
          aria-live="polite"
          aria-label="Loading portfolio"
          suppressHydrationWarning
        >
          <div className="boot-frame">
            <span className="boot-corner boot-corner--tl" aria-hidden="true" />
            <span className="boot-corner boot-corner--tr" aria-hidden="true" />
            <span className="boot-corner boot-corner--bl" aria-hidden="true" />
            <span className="boot-corner boot-corner--br" aria-hidden="true" />

            <div className="boot-header">
              <span>Portfolio</span>
              <span>N(μ, σ²)</span>
            </div>

            <svg
              className="boot-curve"
              viewBox="0 0 240 48"
              aria-hidden="true"
            >
              <line className="boot-curve-axis" x1="8" y1="42" x2="232" y2="42" />
              <path
                className="boot-curve-guide"
                d="M12 41 C 54 40, 76 8, 120 8 C 164 8, 186 40, 228 41"
              />
              <path
                id="boot-loader-curve"
                className="boot-curve-path"
                pathLength={100}
                d="M12 41 C 54 40, 76 8, 120 8 C 164 8, 186 40, 228 41"
                suppressHydrationWarning
              />
            </svg>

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
                <span id="boot-loader-status" suppressHydrationWarning>
                  Initializing
                </span>
                <span id="boot-loader-pct" suppressHydrationWarning>
                  06%
                </span>
              </div>
              <div className="boot-track">
                <div id="boot-loader-bar" suppressHydrationWarning />
              </div>
            </div>

            <div className="boot-meta">
              <span>SY / Portfolio</span>
              <span>
                <i /> Ready Check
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
