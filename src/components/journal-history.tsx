"use client";

import { useMemo, useState } from "react";

import { SurfacePanel } from "@/components/ui";
import { AppLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { readJournalEntries } from "@/lib/storage";
import { JournalEntry } from "@/lib/types";

export function JournalHistory({
  initialEntries = [],
  isAuthenticated = false,
  locale = "en",
}: {
  initialEntries?: JournalEntry[];
  isAuthenticated?: boolean;
  locale?: AppLocale;
}) {
  const copy = getDictionary(locale);
  const themeLabelBySlug = {
    "night-anxiety": copy.nav.nightAnxiety,
    "breakup-recovery": copy.nav.breakupRecovery,
  } as const;
  const [entries] = useState<JournalEntry[]>(() =>
    isAuthenticated ? initialEntries : readJournalEntries(),
  );

  const averageIntensity = useMemo(() => {
    if (entries.length === 0) {
      return 0;
    }

    return Math.round(
      entries.reduce((sum, entry) => sum + entry.intensity, 0) / entries.length,
    );
  }, [entries]);

  return (
    <div className="grid gap-6 lg:grid-cols-[0.82fr_1.18fr]">
      <SurfacePanel environment="product" tone="soft" className="h-full">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--product-accent-strong)]">
          {copy.footer.journal}
        </p>
        <h2 className="mt-5 font-display text-[3rem] leading-[0.96] text-[var(--product-ink)]">
          {copy.journal.overviewTitle}
        </h2>
        <p className="mt-4 text-base leading-8 text-[var(--product-soft)]">
          {isAuthenticated ? copy.journal.authDescription : copy.journal.anonDescription}
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {[
            { label: copy.journal.savedEntries, value: String(entries.length).padStart(2, "0") },
            {
              label: copy.journal.averageIntensity,
              value: entries.length ? `${averageIntensity}/5` : copy.journal.noValue,
            },
            {
              label: copy.journal.primaryTheme,
              value: entries[0] ? themeLabelBySlug[entries[0].theme] : copy.journal.noValue,
            },
          ].map((item, index) => (
            <div
              key={item.label}
              className={
                index === 1
                  ? "rounded-[18px] border border-[rgba(165,122,61,0.2)] bg-[rgba(165,122,61,0.08)] p-4"
                  : "rounded-[18px] border border-[var(--product-line)] bg-[rgba(255,255,255,0.7)] p-4"
              }
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--product-muted)]">
                {item.label}
              </p>
              <p className="mt-3 font-display text-[2.2rem] leading-none text-[var(--product-ink)]">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </SurfacePanel>

      <SurfacePanel environment="product" tone="default" className="h-full">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--product-muted)]">
          {copy.journal.recentSessions}
        </p>
        <div className="mt-6 space-y-4">
          {entries.length === 0 ? (
            <div className="rounded-[18px] border border-dashed border-[var(--product-line-strong)] bg-[rgba(255,255,255,0.68)] p-6 text-sm leading-7 text-[var(--product-soft)]">
              {copy.journal.noEntries}
            </div>
          ) : (
            entries.map((entry, index) => (
              <article
                key={entry.id}
                className={
                  index === 0
                    ? "rounded-[18px] border border-[rgba(165,122,61,0.22)] bg-[rgba(165,122,61,0.08)] p-5"
                    : "rounded-[18px] border border-[var(--product-line)] bg-[rgba(255,255,255,0.72)] p-5"
                }
              >
                <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--product-muted)]">
                  <span>{themeLabelBySlug[entry.theme]}</span>
                  <span className="h-1 w-1 rounded-full bg-[var(--product-line-strong)]" />
                  <span>{new Date(entry.createdAt).toLocaleDateString()}</span>
                  <span className="h-1 w-1 rounded-full bg-[var(--product-line-strong)]" />
                  <span>
                    {copy.app.intensityLabel} {entry.intensity}/5
                  </span>
                </div>
                <h3 className="mt-4 font-display text-[2rem] leading-[1] text-[var(--product-ink)]">
                  {entry.feeling}
                </h3>
                <p className="mt-3 text-sm leading-7 text-[var(--product-soft)]">{entry.summary}</p>
                <p className="mt-4 text-sm leading-7 text-[var(--product-ink)]">{entry.prompt}</p>
              </article>
            ))
          )}
        </div>
      </SurfacePanel>
    </div>
  );
}
