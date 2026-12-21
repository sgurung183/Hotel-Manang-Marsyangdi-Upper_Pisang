import type { MetadataRoute } from "next";
import { publicPaths, siteOrigin } from "@/content/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = siteOrigin();

  return publicPaths.map((path) => ({
    url: new URL(path, origin).toString(),
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: path === "/" ? 1 : 0.7,
  }));
}
