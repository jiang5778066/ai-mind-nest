import { AlertTriangle, ShieldCheck } from "lucide-react";

import { ActionLink, Container, SectionTitle, SurfacePanel } from "@/components/ui";
import { AppLocale, localizePath } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

export async function SafetyPageContent({ locale }: { locale: AppLocale }) {
  const copy = getDictionary(locale);

  return (
    <main className="marketing-main pb-24 pt-12">
      <Container>
        <SectionTitle
          environment="marketing"
          eyebrow={copy.safety.eyebrow}
          title={copy.safety.title}
          description="Clear scope is part of the product experience. The goal is emotional support with honest limits, not clinical imitation."
          scale="hero"
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <SurfacePanel environment="marketing" tone="default">
            <div className="flex items-center gap-3">
              <ShieldCheck className="h-5 w-5 text-[var(--marketing-accent-strong)]" />
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--marketing-accent-strong)]">
                Trust boundary
              </p>
            </div>
            <div className="marketing-copy mt-6 text-sm leading-7 text-[var(--marketing-soft)]">
              {copy.safety.boundaries.map((boundary) => (
                <p key={boundary}>{boundary}</p>
              ))}
            </div>
            <div className="mt-8">
              <ActionLink href={localizePath(locale, "/app")} environment="marketing">
                {copy.safety.returnCta}
              </ActionLink>
            </div>
          </SurfacePanel>

          <SurfacePanel environment="marketing" tone="danger">
            <div className="flex items-center gap-3">
              <AlertTriangle className="h-5 w-5 text-[var(--marketing-danger)]" />
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--marketing-danger)]">
                Immediate danger
              </p>
            </div>
            <h2 className="mt-5 font-display text-[2.7rem] leading-[0.98] text-[var(--marketing-ink)]">
              {copy.safety.dangerTitle}
            </h2>
            <div className="marketing-copy mt-6 text-sm leading-7 text-[var(--marketing-soft)]">
              {copy.safety.resources.map((resource) => (
                <p key={resource}>{resource}</p>
              ))}
            </div>
          </SurfacePanel>
        </div>
      </Container>
    </main>
  );
}
