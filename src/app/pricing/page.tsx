import { getRequestLocale } from "@/i18n/server";
import { buildMetadata } from "@/lib/metadata";
import { PricingPageContent } from "@/views/pricing-page-content";

export const metadata = buildMetadata({
  title: "Pricing",
  description:
    "Free to start. Premium unlocks deeper guided sessions, full history, and weekly recaps.",
  path: "/pricing",
});

export default async function PricingPage() {
  const locale = await getRequestLocale();

  return <PricingPageContent locale={locale} />;
}
