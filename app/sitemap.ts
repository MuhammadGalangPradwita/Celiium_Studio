import type { MetadataRoute } from "next";
import { SITE, absoluteUrl } from "@/lib/site";

/** Hanya memuat route yang benar-benar ada. */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    {
      url: SITE.url,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: absoluteUrl("/portfolio"),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
