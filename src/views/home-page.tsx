import { ArrowRight, ShieldCheck, Sparkles } from "lucide-react";

import { BlogCard } from "@/components/blog-card";
import { GuidedPreviewCard } from "@/components/guided-preview-card";
import { ThemeCard } from "@/components/theme-card";
import {
  ActionLink,
  Container,
  Pill,
  SectionTitle,
  SurfacePanel,
} from "@/components/ui";
import { AppLocale, localizePath } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import {
  getBlogPosts,
  getFreemiumFeatures,
  getPremiumFeatures,
  getThemeDefinitions,
} from "@/lib/content";

export function HomePageView({ locale }: { locale: AppLocale }) {
  const copy = getDictionary(locale);
  const themeDefinitions = getThemeDefinitions(locale);
  const blogPosts = getBlogPosts(locale);
  const freemiumFeatures = getFreemiumFeatures(locale);
  const premiumFeatures = getPremiumFeatures(locale);

  return (
    <main className="marketing-main overflow-hidden pb-28 pt-12">
      <Container size="wide">
        <section className="grid gap-10 border border-[var(--marketing-line)] px-6 py-8 sm:px-8 lg:grid-cols-[1.08fr_0.92fr] lg:px-12 lg:py-14">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[var(--marketing-accent-strong)]">
              {copy.home.eyebrow}
            </p>
            <h1 className="mt-6 max-w-5xl font-display text-[3.6rem] leading-[0.88] text-[var(--marketing-ink)] sm:text-[5.3rem] lg:text-[6.6rem]">
              {copy.home.title}
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-[var(--marketing-soft)] sm:text-lg">
              {copy.home.description}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ActionLink href={localizePath(locale, "/app")} environment="marketing">
                {copy.home.startCta}
              </ActionLink>
              <ActionLink
                href={localizePath(locale, "/discover")}
                variant="inline"
                environment="marketing"
              >
                {copy.home.exploreCta}
              </ActionLink>
            </div>
            <div className="mt-8 flex flex-wrap gap-2">
              {copy.home.pills.map((pill, index) => (
                <Pill
                  key={pill}
                  environment="marketing"
                  tone={index === 0 ? "accent" : "status"}
                >
                  {pill}
                </Pill>
              ))}
            </div>

            <div className="mt-12 grid gap-4 sm:grid-cols-2">
              <SurfacePanel environment="marketing" tone="default">
                <ShieldCheck className="h-5 w-5 text-[var(--marketing-accent-strong)]" />
                <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--marketing-muted)]">
                  {copy.home.privacyTitle}
                </p>
                <p className="mt-4 text-sm leading-7 text-[var(--marketing-soft)]">
                  {copy.home.privacyItems[0]}
                </p>
              </SurfacePanel>
              <SurfacePanel environment="marketing" tone="soft">
                <Sparkles className="h-5 w-5 text-[var(--marketing-accent-strong)]" />
                <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--marketing-muted)]">
                  {copy.home.journalTitle}
                </p>
                <p className="mt-4 text-sm leading-7 text-[var(--marketing-soft)]">
                  {copy.home.journalItems[0]}
                </p>
              </SurfacePanel>
            </div>
          </div>

          <GuidedPreviewCard locale={locale} />
        </section>
      </Container>

      <Container className="mt-24">
        <SectionTitle
          environment="marketing"
          eyebrow={copy.home.chooseTitle}
          title={copy.home.ritualTitle}
          description={copy.home.chooseDescription}
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {themeDefinitions.map((theme) => (
            <ThemeCard key={theme.slug} theme={theme} locale={locale} />
          ))}
        </div>
      </Container>

      <Container className="mt-24 grid gap-8 lg:grid-cols-[0.78fr_1.22fr]">
        <SectionTitle
          environment="marketing"
          eyebrow={copy.home.seoSectionTitle}
          title={copy.home.ritualTitle}
          description={copy.home.ritualDescription}
        />
        <div className="grid gap-4 md:grid-cols-3">
          {copy.home.ritualSteps.map((step, index) => (
            <SurfacePanel
              key={step.title}
              environment="marketing"
              tone={index === 1 ? "inverse" : "default"}
              className="h-full"
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--marketing-muted)]">
                0{index + 1}
              </p>
              <h3 className="mt-5 font-display text-[2rem] leading-[1] text-[var(--marketing-ink)]">
                {step.title}
              </h3>
              <p className="mt-4 text-sm leading-7 text-[var(--marketing-soft)]">{step.description}</p>
            </SurfacePanel>
          ))}
        </div>
      </Container>

      <Container className="mt-24 grid gap-6 lg:grid-cols-2">
        <SurfacePanel environment="marketing" tone="default">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--marketing-accent-strong)]">
            {copy.nav.safety}
          </p>
          <h2 className="mt-5 max-w-lg font-display text-[2.8rem] leading-[0.96] text-[var(--marketing-ink)]">
            {copy.home.privacyTitle}
          </h2>
          <div className="marketing-copy mt-6 text-sm leading-7 text-[var(--marketing-soft)]">
            {copy.home.privacyItems.map((item) => (
              <p key={item}>{item}</p>
            ))}
          </div>
        </SurfacePanel>

        <SurfacePanel environment="marketing" tone="soft">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--marketing-accent-strong)]">
            {copy.footer.journal}
          </p>
          <h2 className="mt-5 max-w-lg font-display text-[2.8rem] leading-[0.96] text-[var(--marketing-ink)]">
            {copy.home.journalTitle}
          </h2>
          <div className="marketing-copy mt-6 text-sm leading-7 text-[var(--marketing-soft)]">
            {copy.home.journalItems.map((item) => (
              <p key={item}>{item}</p>
            ))}
          </div>
        </SurfacePanel>
      </Container>

      <Container className="mt-24">
        <div className="grid gap-8 lg:grid-cols-[0.72fr_1.28fr]">
          <SectionTitle
            environment="marketing"
            eyebrow={copy.pricing.eyebrow}
            title={copy.home.pricingTitle}
            description={copy.home.pricingDescription}
            action={
              <ActionLink href={localizePath(locale, "/pricing")} environment="marketing">
                {copy.home.exploreCta}
              </ActionLink>
            }
          />
          <div className="grid gap-4 md:grid-cols-2">
            <SurfacePanel environment="marketing" tone="default">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--marketing-muted)]">
                {copy.pricing.freeTitle}
              </p>
              <p className="mt-5 font-display text-[3.2rem] leading-none text-[var(--marketing-ink)]">$0</p>
              <ul className="mt-6 space-y-3 text-sm leading-7 text-[var(--marketing-soft)]">
                {freemiumFeatures.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[var(--marketing-accent)]" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </SurfacePanel>
            <SurfacePanel environment="marketing" tone="inverse">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--marketing-accent-strong)]">
                {copy.pricing.premiumTitle}
              </p>
              <p className="mt-5 font-display text-[3.2rem] leading-none text-[var(--marketing-ink)]">
                $18
                <span className="ml-1 text-[1.2rem] text-[var(--marketing-soft)]">
                  {copy.pricing.monthlySuffix}
                </span>
              </p>
              <ul className="mt-6 space-y-3 text-sm leading-7 text-[var(--marketing-soft)]">
                {premiumFeatures.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[var(--marketing-accent-strong)]" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </SurfacePanel>
          </div>
        </div>
      </Container>

      <Container className="mt-24">
        <SectionTitle
          environment="marketing"
          eyebrow={copy.nav.blog}
          title={copy.home.seoSectionTitle}
          description={copy.home.seoSectionDescription}
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-[1.2fr_0.8fr_0.8fr]">
          {blogPosts.map((post, index) => (
            <BlogCard key={post.slug} post={post} locale={locale} featured={index === 0} />
          ))}
        </div>
        <div className="mt-8">
          <ActionLink href={localizePath(locale, "/blog")} variant="inline" environment="marketing">
            Explore all articles <ArrowRight className="ml-2 h-4 w-4" />
          </ActionLink>
        </div>
      </Container>
    </main>
  );
}
