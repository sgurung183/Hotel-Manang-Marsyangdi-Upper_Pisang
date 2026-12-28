import type { Metadata } from "next";

export function pageMetadata(title: string, description: string, path: string): Metadata {
  const shareTitle = `${title} | Hotel Manang Marshyangdi`;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: shareTitle,
      description,
      type: "website",
      images: [{ url: "/images/garden-prayer-flags-1280.webp", width: 1280, height: 960, alt: "Garden, prayer flags and snow-capped peaks at Hotel Manang Marshyangdi" }],
    },
  };
}
