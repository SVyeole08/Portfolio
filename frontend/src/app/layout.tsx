import { Suspense } from "react";
import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { BOOT_LOADER_CSS, BOOT_LOADER_SCRIPT } from "../components/bootLoader";
import { SmoothScroll } from "../components/SmoothScroll";
import { TokenDecoderLoader } from "../components/TokenDecoderLoader";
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

const description =
  "Portfolio of Sarvadnya Yeole — statistics, data science, machine learning and software development.";

export const metadata: Metadata = {
  title: "Sarvadnya Yeole",
  description,
  applicationName: "Sarvadnya Yeole Portfolio",
  authors: [{ name: "Sarvadnya Yeole" }],
  keywords: [
    "Sarvadnya Yeole",
    "portfolio",
    "statistics",
    "data science",
    "machine learning",
    "software development",
  ],
  formatDetection: { telephone: false, email: false, address: false },
  openGraph: {
    type: "website",
    title: "Sarvadnya Yeole",
    description,
    images: [{ url: "/profile.jpg", alt: "Portrait of Sarvadnya Yeole" }],
  },
  twitter: {
    card: "summary",
    title: "Sarvadnya Yeole",
    description,
    images: ["/profile.jpg"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  colorScheme: "light dark",
  themeColor: "#07080a",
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
