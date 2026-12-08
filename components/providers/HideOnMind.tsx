"use client";

import { usePathname } from "next/navigation";

/** The /mind experience brings its own chrome, so the site navbar/footer step aside there. */
export function HideOnMind({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (pathname === "/mind" || pathname?.startsWith("/mind/")) return null;
  return <>{children}</>;
}
