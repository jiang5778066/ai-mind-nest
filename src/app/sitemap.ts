import type { MetadataRoute } from "next";

import { locales, localizePath } from "@/i18n/config";
import { blogPosts, getThemeDefinitions } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

  const pages = [
    "",
    "/app",
    "/journal",
    "/pricing",
    "/safety",
    "/blog",
    "/discover",
    ...getThemeDefinitions("en").map((theme) => `/${theme.slug}`),
    ...blogPosts.map((post) => `/blog/${post.slug}`),
  ];

  const localizedPages = locales.flatMap((locale) =>
    pages.map((path) => localizePath(locale, path || "/")),
  );

  return [...pages, ...localizedPages].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
  }));
}
