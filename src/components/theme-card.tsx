import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { clsx } from "clsx";

import { AppLocale, localizePath } from "@/i18n/config";
import { ThemeDefinition } from "@/lib/types";

export function ThemeCard({
  theme,
  locale = "en",
}: {
  theme: ThemeDefinition;
  locale?: AppLocale;
}) {
  const toneClass =
    theme.accent === "night"
      ? "bg-[linear-gradient(180deg,rgba(30,24,39,0.86),rgba(15,12,12,0.96))]"
      : "bg-[linear-gradient(180deg,rgba(53,24,29,0.82),rgba(15,12,12,0.96))]";

  return (
    <Link
      href={localizePath(locale, `/${theme.slug}`)}
      className={clsx(
        "group relative flex h-full flex-col overflow-hidden rounded-[16px] border border-[var(--marketing-line)] p-7 transition-transform hover:-translate-y-1 sm:p-9",
        toneClass,
      )}
    >
      <div className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(224,187,124,0.75),transparent)] opacity-80" />
      <div className="absolute right-[-3rem] top-[-2rem] h-28 w-28 rounded-full bg-[radial-gradient(circle,rgba(224,187,124,0.18),rgba(224,187,124,0))]" />
      <p className="relative text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--marketing-muted)]">
        {theme.eyebrow}
      </p>
      <h3 className="relative mt-5 max-w-md font-display text-[2.6rem] leading-[0.96] text-[var(--marketing-ink)]">
        {theme.name}
      </h3>
      <p className="relative mt-5 max-w-xl text-base leading-8 text-[var(--marketing-soft)]">
        {theme.description}
      </p>
      <div className="relative mt-8 space-y-3">
        {theme.steps.map((step, index) => (
          <div
            key={step}
            className={clsx(
              "border px-4 py-3 text-sm leading-7",
              index === 0
                ? "border-[rgba(224,187,124,0.22)] bg-[rgba(255,255,255,0.05)] text-[var(--marketing-ink)]"
                : "border-[var(--marketing-line)] bg-[rgba(255,255,255,0.02)] text-[var(--marketing-soft)]",
            )}
          >
            {step}
          </div>
        ))}
      </div>
      <div className="relative mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[var(--marketing-accent-strong)]">
        {theme.ctaLabel}
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </div>
    </Link>
  );
}
