import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { buildMetadata } from "@/lib/metadata";
import { JournalPageContent } from "@/views/journal-page-content";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    return buildMetadata({
      title: "Private journal history",
      description: "Review saved reflections.",
    });
  }

  const copy = getDictionary(locale);

  return buildMetadata({
    title: copy.journal.overviewTitle,
    description: copy.journal.authDescription,
    path: `/${locale}/journal`,
    locale,
  });
}

export default async function LocalizedJournalPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  return <JournalPageContent locale={isLocale(locale) ? locale : "en"} />;
}
