"use client";

import { usePathname } from "next/navigation";
import { SiteHeader } from "@/components/site-header";

/** Client wrapper for the header. The footer is rendered on the server and passed in, so contact data stays out of the browser bundle. */
export function SiteShell({ children, footer }: { children: React.ReactNode; footer: React.ReactNode }) {
  const pathname = usePathname();
  const variant = pathname === "/" ? "overlay" : "solid";

  return (
    <>
      <a className="skip-link" href="#content">
        Skip to content
      </a>
      <SiteHeader variant={variant} />
      {children}
      {footer}
    </>
  );
}
