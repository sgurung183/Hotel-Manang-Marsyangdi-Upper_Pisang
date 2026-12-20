import type { MetadataRoute } from "next";
import { siteOrigin } from "@/content/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: new URL("/sitemap.xml", siteOrigin()).toString(),
  };
}
