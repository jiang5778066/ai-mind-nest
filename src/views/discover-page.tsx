import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { clsx } from "clsx";

import { Container, Pill, SectionTitle, SurfacePanel } from "@/components/ui";
import { AppLocale, localizePath } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

export function DiscoverPageView({ locale }: { locale: AppLocale }) {
  const copy = getDictionary(locale);

  return (
    <main className="marketing-main pb-24 pt-12">
      <Container size="wide">
        <section className="grid gap-8 border border-[var(--marketing-line)] px-6 py-8 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:px-12 lg:py-14">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[var(--marketing-accent-strong)]">
              {copy.discover.eyebrow}
            </p>
            <h1 className="mt-6 max-w-4xl font-display text-[3.4rem] leading-[0.9] text-[var(--marketing-ink)] sm:text-[5rem]">
              {copy.discover.title}
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-[var(--marketing-soft)] sm:text-lg">
              {copy.discover.description}
            </p>
            <div className="mt-8 flex flex-wrap gap-2">
              {copy.discover.categories.map((category, index) => (
                <Pill
                  key={category}
                  environment="marketing"
                  tone={index === 0 ? "accent" : "status"}
                >
                  {category}
                </Pill>
              ))}
            </div>
          </div>

          <SurfacePanel environment="marketing" tone="soft" className="self-start">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--marketing-muted)]">
              {copy.discover.whyTitle}
            </p>
            <div className="marketing-copy mt-6 text-sm leading-7 text-[var(--marketing-soft)]">
              {copy.discover.whyItems.map((item) => (
                <p key={item}>{item}</p>
              ))}
            </div>
          </SurfacePanel>
        </section>
      </Container>

      <Container className="mt-20">
        <SectionTitle
          environment="marketing"
          eyebrow={copy.nav.discover}
          title={copy.discover.sectionTitle}
          description={copy.discover.sectionDescription}
        />
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {copy.discover.cards.map((card, index) => {
            const content = (
              <div
                className={clsx(
                  "group flex h-full flex-col border p-6 transition-transform hover:-translate-y-1",
                  index % 2 === 0
                    ? "border-[var(--marketing-line)] bg-[rgba(255,255,255,0.03)]"
                    : "border-[rgba(224,187,124,0.2)] bg-[linear-gradient(180deg,rgba(54,38,51,0.45),rgba(19,16,14,0.92))]",
                )}
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--marketing-muted)]">
                  {card.tag}
                </p>
                <h2 className="mt-4 font-display text-[2rem] leading-[1] text-[var(--marketing-ink)]">
                  {card.title}
                </h2>
                <p className="mt-4 text-sm leading-7 text-[var(--marketing-soft)]">{card.description}</p>
                <div className="mt-auto pt-8 text-sm font-semibold text-[var(--marketing-accent-strong)]">
                  <span className="inline-flex items-center gap-2 border-b border-[rgba(224,187,124,0.3)] pb-1">
                    {card.comingSoon ? copy.discover.comingSoonLabel : copy.discover.openTheme}
                    {!card.comingSoon ? (
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    ) : null}
                  </span>
                </div>
              </div>
            );

            return card.href ? (
              <Link key={card.title} href={localizePath(locale, card.href)}>
                {content}
              </Link>
            ) : (
              <div key={card.title}>{content}</div>
            );
          })}
        </div>
      </Container>
    </main>
  );
}
