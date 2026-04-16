import { getRequestLocale } from "@/i18n/server";
import { buildMetadata } from "@/lib/metadata";
import { SafetyPageContent } from "@/views/safety-page-content";

export const metadata = buildMetadata({
  title: "Safety and boundaries",
  description:
    "Understand what this product is designed for, and where users should seek immediate human help instead.",
  path: "/safety",
});

export default async function SafetyPage() {
  const locale = await getRequestLocale();

  return <SafetyPageContent locale={locale} />;
}
