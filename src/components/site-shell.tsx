"use client";

import { usePathname } from "next/navigation";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { WhatsAppButton } from "@/components/whatsapp-button";

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const variant = pathname === "/" ? "overlay" : "solid";

  return (
    <>
      <a className="skip-link" href="#content">
        Skip to content
      </a>
      <SiteHeader variant={variant} />
      {children}
      <SiteFooter />
      <WhatsAppButton className="floating-whatsapp" label="WhatsApp contact" />
    </>
  );
}
