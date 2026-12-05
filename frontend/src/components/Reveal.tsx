import type { ReactNode } from "react";

// CSS scroll-driven reveal (see `.reveal` in globals.css): zero JS, content stays visible
// where scroll timelines are unsupported or reduced motion is requested.
export function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`reveal ${className}`}>{children}</div>;
}
