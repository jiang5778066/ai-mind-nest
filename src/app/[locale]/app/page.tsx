import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { buildMetadata } from "@/lib/metadata";
import { AppPageContent } from "@/views/app-page-content";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    return buildMetadata({
      title: "Guided check-in app",
      description: "Start a private emotional wellness check-in.",
    });
  }

  const copy = getDictionary(locale);

  return buildMetadata({
    title: copy.app.title,
    description: copy.app.flowDescription,
    path: `/${locale}/app`,
    locale,
  });
}

export default async function LocalizedAppPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ theme?: "night-anxiety" | "breakup-recovery" }>;
}) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    return <AppPageContent searchParams={await searchParams} locale="en" />;
  }

  return <AppPageContent searchParams={await searchParams} locale={locale} />;
}
