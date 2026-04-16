import { ShieldCheck, Sparkles } from "lucide-react";

import { AuthForm } from "@/components/auth-form";
import { Container, SurfacePanel } from "@/components/ui";
import { AppLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

export async function AuthPageContent({ locale }: { locale: AppLocale }) {
  const copy = getDictionary(locale);

  return (
    <main className="product-main pb-24 pt-12">
      <Container size="wide">
        <section className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="border border-[var(--marketing-line)] bg-[rgba(12,10,9,0.92)] px-6 py-8 text-[var(--marketing-ink)] sm:px-8 lg:px-10">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[var(--marketing-accent-strong)]">
              {copy.auth.eyebrow}
            </p>
            <h1 className="mt-6 max-w-xl font-display text-[3.1rem] leading-[0.92] sm:text-[4.5rem]">
              {copy.auth.title}
            </h1>
            <p className="mt-6 max-w-lg text-base leading-8 text-[var(--marketing-soft)]">
              {copy.auth.description}
            </p>
            <div className="mt-8 space-y-4">
              {[copy.home.privacyItems[0], copy.home.journalItems[0]].map((item, index) => (
                <div
                  key={item}
                  className="border border-[var(--marketing-line)] bg-[rgba(255,255,255,0.03)] p-4"
                >
                  <div className="flex items-start gap-3">
                    {index === 0 ? (
                      <ShieldCheck className="mt-1 h-4 w-4 text-[var(--marketing-accent-strong)]" />
                    ) : (
                      <Sparkles className="mt-1 h-4 w-4 text-[var(--marketing-accent-strong)]" />
                    )}
                    <p className="text-sm leading-7 text-[var(--marketing-soft)]">{item}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <SurfacePanel environment="product" tone="default" className="self-start">
            <AuthForm locale={locale} />
          </SurfacePanel>
        </section>
      </Container>
    </main>
  );
}
