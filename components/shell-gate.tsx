"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

/**
 * Hides the shared site header/footer on routes that render their own chrome.
 * The homepage (/) and the LOCATE case study (/work/locate) use the two-column
 * sidebar layout with their own navigation, so the global header and footer
 * are skipped there.
 */
export default function ShellGate({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  if (pathname === "/" || pathname === "/work/locate") return null;
  return <>{children}</>;
}
