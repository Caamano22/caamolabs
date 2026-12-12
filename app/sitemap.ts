import type { MetadataRoute } from "next";

const SITE_URL = "https://www.caamolabs.com";

// Fixed last-modified date so the sitemap prerenders statically. With
// Cache Components enabled, new Date() would make it dynamic instead.
const LAST_MODIFIED = "2026-12-11";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
