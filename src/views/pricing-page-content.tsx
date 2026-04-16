import { Check } from "lucide-react";

import { CheckoutButton } from "@/components/checkout-button";
import { ActionLink, Container, SectionTitle, SurfacePanel } from "@/components/ui";
import { AppLocale, localizePath } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getStripeConfig } from "@/lib/env";
import { getFreemiumFeatures, getPremiumFeatures } from "@/lib/content";

export async function PricingPageContent({ locale }: { locale: AppLocale }) {
  const copy = getDictionary(locale);
  const freemiumFeatures = getFreemiumFeatures(locale);
  const premiumFeatures = getPremiumFeatures(locale);
  const stripeEnabled = getStripeConfig().enabled;

  return (
    <main className="marketing-main pb-24 pt-12">
      <Container>
        <SectionTitle
          environment="marketing"
          eyebrow={copy.pricing.eyebrow}
          title={copy.home.pricingTitle}
          description={copy.home.pricingDescription}
          scale="hero"
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[0.88fr_1.12fr]">
          <SurfacePanel environment="marketing" tone="default" className="h-full">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--marketing-muted)]">
              {copy.pricing.freeTitle}
            </p>
            <h2 className="mt-5 font-display text-[3.5rem] leading-none text-[var(--marketing-ink)]">$0</h2>
            <p className="mt-4 max-w-md text-base leading-8 text-[var(--marketing-soft)]">
              {copy.pricing.freeDescription}
            </p>
            <p className="mt-8 border-l border-[var(--marketing-line-strong)] pl-4 text-sm leading-7 text-[var(--marketing-soft)]">
              Free is meant to be enough for a first ritual. You should feel the product clearly
              before deciding whether a longer reflection practice belongs in your routine.
            </p>
            <div className="mt-8 space-y-4">
              {freemiumFeatures.map((feature) => (
                <div
                  key={feature}
                  className="flex items-start gap-3 text-sm leading-7 text-[var(--marketing-soft)]"
                >
                  <Check className="mt-1 h-4 w-4 text-[var(--marketing-accent-strong)]" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
            <div className="mt-8">
              <ActionLink href={localizePath(locale, "/app")} environment="marketing">
                {copy.pricing.startFree}
              </ActionLink>
            </div>
          </SurfacePanel>

          <SurfacePanel environment="marketing" tone="inverse" className="h-full">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--marketing-accent-strong)]">
              {copy.pricing.premiumTitle}
            </p>
            <h2 className="mt-5 font-display text-[3.5rem] leading-none text-[var(--marketing-ink)]">
              $18
              <span className="ml-1 text-[1.3rem] text-[var(--marketing-soft)]">
                {copy.pricing.monthlySuffix}
              </span>
            </h2>
            <p className="mt-4 max-w-lg text-base leading-8 text-[var(--marketing-soft)]">
              {copy.pricing.premiumDescription}
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="border border-[var(--marketing-line)] bg-[rgba(255,255,255,0.03)] p-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--marketing-muted)]">
                  Why upgrade
                </p>
                <p className="mt-3 text-sm leading-7 text-[var(--marketing-soft)]">
                  Premium is for people who want continuity: more saved history, richer prompts,
                  and a calmer ongoing practice instead of isolated check-ins.
                </p>
              </div>
              <div className="border border-[var(--marketing-line)] bg-[rgba(255,255,255,0.03)] p-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--marketing-muted)]">
                  Reassurance
                </p>
                <p className="mt-3 text-sm leading-7 text-[var(--marketing-soft)]">
                  The premium layer stays low-pressure. No growth-hack badges, no hard sell, just a
                  clearer rhythm if the product already helps.
                </p>
              </div>
            </div>
            <div className="mt-8 space-y-4">
              {premiumFeatures.map((feature) => (
                <div
                  key={feature}
                  className="flex items-start gap-3 text-sm leading-7 text-[var(--marketing-soft)]"
                >
                  <Check className="mt-1 h-4 w-4 text-[var(--marketing-accent-strong)]" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
            <div className="mt-8">
              <CheckoutButton enabled={stripeEnabled} />
            </div>
            <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--marketing-muted)]">
              {stripeEnabled ? copy.pricing.checkoutReady : copy.pricing.checkoutMissing}
            </p>
          </SurfacePanel>
        </div>
      </Container>
    </main>
  );
}
