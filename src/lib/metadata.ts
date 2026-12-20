import type { Metadata } from "next";

export function pageMetadata(title: string, description: string, path: string): Metadata {
  const shareTitle = `${title} | Hotel Manang Marsyangdi`;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: shareTitle,
      description,
      type: "website",
    },
  };
}
