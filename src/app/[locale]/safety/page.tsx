import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { buildMetadata } from "@/lib/metadata";
import { SafetyPageContent } from "@/views/safety-page-content";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    return buildMetadata({
      title: "Safety and boundaries",
      description: "Understand the product boundaries and crisis redirection.",
    });
  }

  const copy = getDictionary(locale);

  return buildMetadata({
    title: copy.safety.metaTitle,
    description: copy.safety.metaDescription,
    path: `/${locale}/safety`,
    locale,
  });
}

export default async function LocalizedSafetyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  return <SafetyPageContent locale={isLocale(locale) ? locale : "en"} />;
}
