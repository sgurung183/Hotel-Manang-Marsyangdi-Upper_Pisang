import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteShell } from "@/components/site-shell";
import { hotel, seo, siteOrigin } from "@/content/site";
import "./globals.css";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const sans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin()),
  title: {
    default: seo.home.title,
    template: `%s | ${hotel.name}`,
  },
  description: seo.home.description,
  openGraph: {
    siteName: hotel.name,
    title: hotel.name,
    description: "Your Himalayan home in Upper Pisang, Manang, Nepal.",
    type: "website",
    locale: "en_US",
    images: [{ url: "/images/garden-prayer-flags-1280.webp", width: 1280, height: 960, alt: "Garden, prayer flags and snow-capped peaks at Hotel Manang Marshyangdi" }],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${serif.variable} ${sans.variable} h-full antialiased`}>
      <body className="min-h-full">
        <SiteShell footer={<SiteFooter />}>{children}</SiteShell>
      </body>
    </html>
  );
}
