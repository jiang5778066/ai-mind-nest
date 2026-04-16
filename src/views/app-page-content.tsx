import { Container, Pill } from "@/components/ui";
import { SessionExperience } from "@/components/session-experience";
import { AppLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getCurrentUser } from "@/lib/supabase/server";
import { ThemeSlug } from "@/lib/types";

export async function AppPageContent({
  searchParams,
  locale,
}: {
  searchParams: { theme?: ThemeSlug };
  locale: AppLocale;
}) {
  const initialTheme =
    searchParams.theme === "breakup-recovery" ? "breakup-recovery" : "night-anxiety";
  const copy = getDictionary(locale);
  const user = await getCurrentUser();

  return (
    <main className="product-main pb-24 pt-6">
      <Container size="wide">
        <section className="overflow-hidden rounded-[24px] border border-[var(--product-line)] bg-[rgba(255,250,243,0.9)] shadow-[var(--product-shadow)]">
          <div className="border-b border-[rgba(224,187,124,0.16)] bg-[linear-gradient(180deg,rgba(20,16,14,0.96),rgba(20,16,14,0.82))] px-6 py-4 text-[var(--marketing-ink)] sm:px-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--marketing-accent-strong)]">
                {copy.app.eyebrow}
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <Pill environment="marketing" tone="accent">
                  {copy.app.beginPrivately}
                </Pill>
                <Pill environment="marketing" tone="status">
                  {copy.app.yourSession}
                </Pill>
              </div>
            </div>
          </div>

          <div className="bg-[linear-gradient(180deg,rgba(255,250,243,0.94),rgba(255,250,243,0.84))] px-6 py-7 sm:px-8 sm:py-8">
            <h1 className="max-w-3xl font-display text-[2.6rem] leading-[0.96] text-[var(--product-ink)] sm:text-[3.8rem]">
              {copy.app.title}
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-8 text-[var(--product-soft)]">
              {copy.app.flowDescription}
            </p>
          </div>
        </section>

        <div className="mt-8">
          <SessionExperience
            initialTheme={initialTheme}
            isAuthenticated={Boolean(user)}
            locale={locale}
          />
        </div>
      </Container>
    </main>
  );
}
