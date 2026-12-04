import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { SmoothScroll } from "../components/SmoothScroll";
import { TokenDecoderLoader } from "../components/TokenDecoderLoader";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: "Sarvadnya Yeole",
  description: "Portfolio of Sarvadnya Yeole — statistics, data science, machine learning and software development.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${mono.variable}`} suppressHydrationWarning>
        <TokenDecoderLoader onlyOncePerSession={true}>
          <SmoothScroll>{children}</SmoothScroll>
        </TokenDecoderLoader>
      </body>
    </html>
  );
}
