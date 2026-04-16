import { notFound } from "next/navigation";

import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { buildMetadata } from "@/lib/metadata";
import { HomePageView } from "@/views/home-page";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    return buildMetadata({
      title: "AI Mind Nest",
      description: "Emotional wellness and guided reflection.",
    });
  }

  const copy = getDictionary(locale);

  return buildMetadata({
    title: copy.home.seoTitle,
    description: copy.home.description,
    path: `/${locale}`,
    locale,
  });
}

export default async function LocalizedHomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  return <HomePageView locale={locale} />;
}
