import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { buildMetadata } from "@/lib/metadata";
import { PricingPageContent } from "@/views/pricing-page-content";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    return buildMetadata({
      title: "Pricing",
      description: "Free to start. Premium unlocks more support.",
    });
  }

  const copy = getDictionary(locale);

  return buildMetadata({
    title: copy.nav.pricing,
    description: copy.pricing.premiumDescription,
    path: `/${locale}/pricing`,
    locale,
  });
}

export default async function LocalizedPricingPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  return <PricingPageContent locale={isLocale(locale) ? locale : "en"} />;
}
