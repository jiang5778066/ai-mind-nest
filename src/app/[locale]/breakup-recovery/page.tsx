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
      title: "Breakup Recovery",
      description: "Breakup recovery support.",
    });
  }

  const theme = getThemeDefinition("breakup-recovery", locale);

  return buildMetadata({
    title: theme?.seoTitle || "Breakup Recovery",
    description: theme?.seoDescription || "",
    path: `/${locale}/breakup-recovery`,
    keywords: theme?.keywords || [],
    locale,
  });
}

export default async function LocalizedBreakupRecoveryPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const theme = getThemeDefinition("breakup-recovery", locale);

  if (!theme) {
    notFound();
  }

  return <ThemeLanding theme={theme} locale={locale} />;
}
