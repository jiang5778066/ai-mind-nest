import { MoonStar, NotebookPen, ShieldCheck } from "lucide-react";
import { clsx } from "clsx";

import {
  ActionLink,
  Container,
  Pill,
  SectionTitle,
  SurfacePanel,
} from "@/components/ui";
import { AppLocale, localizePath } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { ThemeDefinition } from "@/lib/types";

const iconList = [MoonStar, NotebookPen, ShieldCheck];

export function ThemeLanding({
  theme,
  locale = "en",
}: {
  theme: ThemeDefinition;
  locale?: AppLocale;
}) {
  const copy = getDictionary(locale);

  return (
    <main className="marketing-main overflow-hidden pb-24 pt-12">
      <Container size="wide">
        <section className="grid gap-8 border border-[var(--marketing-line)] px-6 py-8 sm:px-8 lg:grid-cols-[1.08fr_0.92fr] lg:px-12 lg:py-14">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[var(--marketing-accent-strong)]">
              {theme.eyebrow}
            </p>
            <h1 className="mt-6 max-w-4xl font-display text-[3.4rem] leading-[0.9] text-[var(--marketing-ink)] sm:text-[5rem] lg:text-[5.8rem]">
              {theme.hero}
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-[var(--marketing-soft)] sm:text-lg">
              {theme.summary}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ActionLink
                href={`${localizePath(locale, "/app")}?theme=${theme.slug}`}
                environment="marketing"
              >
                {theme.ctaLabel}
              </ActionLink>
              <ActionLink
                href={localizePath(locale, "/safety")}
                variant="inline"
                environment="marketing"
              >
                {copy.themeLanding.safetyCta}
              </ActionLink>
            </div>
            <div className="mt-8 flex flex-wrap gap-2">
              {theme.keywords.map((keyword, index) => (
                <Pill
                  key={keyword}
                  environment="marketing"
                  tone={index === 0 ? "accent" : "status"}
                >
                  {keyword}
                </Pill>
              ))}
            </div>
          </div>

          <SurfacePanel environment="marketing" tone="soft" className="relative self-start overflow-hidden">
            <div
              className={clsx(
                "absolute inset-x-0 top-0 h-20",
                theme.accent === "night"
                  ? "bg-[linear-gradient(180deg,rgba(81,56,88,0.4),rgba(81,56,88,0))]"
                  : "bg-[linear-gradient(180deg,rgba(108,39,52,0.4),rgba(108,39,52,0))]",
              )}
            />
            <div className="relative">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--marketing-muted)]">
                {copy.themeLanding.ritualLabel}
              </p>
              <div className="mt-6 space-y-4">
                {theme.steps.map((step, index) => {
                  const Icon = iconList[index];

                  return (
                    <div
                      key={step}
                      className="border border-[var(--marketing-line)] bg-[rgba(255,255,255,0.03)] p-4"
                    >
                      <div className="flex items-center gap-3">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[rgba(224,187,124,0.1)] text-[var(--marketing-accent-strong)]">
                          <Icon className="h-4 w-4" />
                        </span>
                        <p className="text-sm font-semibold text-[var(--marketing-ink)]">{step}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </SurfacePanel>
        </section>
      </Container>

      <Container className="mt-20 grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <SectionTitle
          environment="marketing"
          eyebrow={theme.name}
          title={copy.themeLanding.benefitTitle}
          description={copy.themeLanding.benefitDescription}
        />
        <div className="grid gap-4 md:grid-cols-3">
          {copy.themeLanding.benefitItems.map((item, index) => (
            <SurfacePanel
              key={item}
              environment="marketing"
              tone={index === 1 ? "inverse" : "default"}
              className="min-h-48 text-sm leading-7 text-[var(--marketing-soft)]"
            >
              {item}
            </SurfacePanel>
          ))}
        </div>
      </Container>
    </main>
  );
}
