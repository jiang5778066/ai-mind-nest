import { Container } from "@/components/ui";
import { JournalHistory } from "@/components/journal-history";
import { AppLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getJournalEntriesForCurrentUser } from "@/lib/journal";
import { getCurrentUser } from "@/lib/supabase/server";

export async function JournalPageContent({ locale }: { locale: AppLocale }) {
  const copy = getDictionary(locale);
  const user = await getCurrentUser();
  const entries = user ? await getJournalEntriesForCurrentUser() : [];

  return (
    <main className="product-main pb-24 pt-12">
      <Container size="wide">
        <section className="border border-[var(--product-line)] bg-[rgba(255,250,243,0.86)] px-6 py-8 sm:px-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--product-accent-strong)]">
            {copy.journal.eyebrow}
          </p>
          <h1 className="mt-6 max-w-3xl font-display text-[2.8rem] leading-[0.96] text-[var(--product-ink)] sm:text-[4rem]">
            {copy.journal.overviewTitle}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-8 text-[var(--product-soft)]">
            {user ? copy.journal.authDescription : copy.journal.anonDescription}
          </p>
        </section>

        <div className="mt-8">
          <JournalHistory initialEntries={entries} isAuthenticated={Boolean(user)} locale={locale} />
        </div>
      </Container>
    </main>
  );
}
