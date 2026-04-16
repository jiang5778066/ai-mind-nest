import { notFound } from "next/navigation";

import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { buildMetadata } from "@/lib/metadata";
import { DiscoverPageView } from "@/views/discover-page";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    return buildMetadata({
      title: "Discover",
      description: "Discover wellness themes.",
    });
  }

  const copy = getDictionary(locale);

  return buildMetadata({
    title: copy.discover.title,
    description: copy.discover.description,
    path: `/${locale}/discover`,
    locale,
  });
}

export default async function LocalizedDiscoverPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  return <DiscoverPageView locale={locale} />;
}
