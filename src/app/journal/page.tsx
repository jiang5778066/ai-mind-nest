import { getRequestLocale } from "@/i18n/server";
import { buildMetadata } from "@/lib/metadata";
import { JournalPageContent } from "@/views/journal-page-content";

export const metadata = buildMetadata({
  title: "Private journal history",
  description:
    "Review saved emotional reflections, summaries, and gentle patterns from earlier sessions.",
  path: "/journal",
});

export default async function JournalPage() {
  const locale = await getRequestLocale();

  return <JournalPageContent locale={locale} />;
}
