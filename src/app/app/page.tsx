import { getRequestLocale } from "@/i18n/server";
import { buildMetadata } from "@/lib/metadata";
import { ThemeSlug } from "@/lib/types";
import { AppPageContent } from "@/views/app-page-content";

export const metadata = buildMetadata({
  title: "Guided check-in app",
  description:
    "Start a private emotional wellness check-in for night anxiety or breakup recovery.",
  path: "/app",
});

export default async function AppPage({
  searchParams,
}: {
  searchParams: Promise<{ theme?: ThemeSlug }>;
}) {
  const locale = await getRequestLocale();
  const params = await searchParams;

  return <AppPageContent searchParams={params} locale={locale} />;
}
