import type { Metadata } from "next";

import { locales } from "@/i18n/config";
import { siteDescription, siteName } from "@/lib/content";

const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

export function buildMetadata({
  title,
  description,
  path = "",
  keywords = [],
  locale,
}: {
  title: string;
  description: string;
  path?: string;
  keywords?: string[];
  locale?: "en" | "zh" | "es";
}): Metadata {
  const fullTitle = title.includes(siteName) ? title : `${title} | ${siteName}`;
  const languages =
    locale && path
      ? Object.fromEntries(locales.map((item) => [item, path.replace(`/${locale}`, `/${item}`)]))
      : undefined;

  return {
    title: fullTitle,
    description,
    keywords,
    metadataBase: new URL(baseUrl),
    alternates: {
      canonical: path,
      languages,
    },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
  };
}

export const defaultMetadata = buildMetadata({
  title: siteName,
  description: siteDescription,
  keywords: [
    "emotional wellness",
    "guided reflection",
    "night anxiety help",
    "breakup recovery support",
  ],
});
