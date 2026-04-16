import { notFound } from "next/navigation";

import { ThemeLanding } from "@/components/theme-landing";
import { isLocale } from "@/i18n/config";
import { getThemeDefinition } from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    return buildMetadata({
      title: "Night Anxiety",
      description: "Night anxiety support.",
    });
  }

  const theme = getThemeDefinition("night-anxiety", locale);

  return buildMetadata({
    title: theme?.seoTitle || "Night Anxiety",
    description: theme?.seoDescription || "",
    path: `/${locale}/night-anxiety`,
    keywords: theme?.keywords || [],
    locale,
  });
}

export default async function LocalizedNightAnxietyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const theme = getThemeDefinition("night-anxiety", locale);

  if (!theme) {
    notFound();
  }

  return <ThemeLanding theme={theme} locale={locale} />;
}
