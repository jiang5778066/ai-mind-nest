import { MoonStar, NotebookPen, Sparkles } from "lucide-react";
import { clsx } from "clsx";

import { Pill } from "@/components/ui";
import { AppLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

export function GuidedPreviewCard({ locale = "en" }: { locale?: AppLocale }) {
  const copy = getDictionary(locale);
  const cards = [
    {
      icon: MoonStar,
      title: copy.preview.steps[0]?.title || "",
      description: copy.preview.steps[0]?.description || "",
    },
    {
      icon: NotebookPen,
      title: copy.preview.steps[1]?.title || "",
      description: copy.preview.steps[1]?.description || "",
    },
  ];

  return (
    <div className="relative overflow-hidden rounded-[18px] border border-[var(--marketing-line)] bg-[rgba(255,255,255,0.03)] p-6 sm:p-8">
      <div className="absolute inset-x-0 top-0 h-24 bg-[linear-gradient(180deg,rgba(224,187,124,0.12),rgba(224,187,124,0))]" />
      <div className="absolute right-[-2rem] top-6 h-32 w-32 rounded-full bg-[radial-gradient(circle,rgba(54,38,51,0.85),rgba(54,38,51,0))]" />
      <div className="relative">
        <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--marketing-accent-strong)]">
          <Sparkles className="h-4 w-4" />
          {copy.preview.eyebrow}
        </div>
        <h3 className="mt-6 max-w-sm font-display text-[2.35rem] leading-[0.98] text-[var(--marketing-ink)]">
          {copy.preview.title}
        </h3>
        <div className="mt-5 flex flex-wrap gap-2">
          {copy.preview.labels.map((item, index) => (
            <Pill
              key={item}
              environment="marketing"
              tone={index === 0 ? "accent" : "status"}
            >
              {item}
            </Pill>
          ))}
        </div>
        <div className="mt-8 space-y-4">
          {cards.map(({ icon: Icon, title, description }, index) => (
            <div
              key={title}
              className="border border-[var(--marketing-line)] bg-[rgba(255,255,255,0.03)] p-4"
            >
              <div className="flex items-center gap-3">
                <span
                  className={clsx(
                    "inline-flex h-10 w-10 items-center justify-center rounded-full",
                    index === 0
                      ? "bg-[rgba(224,187,124,0.12)] text-[var(--marketing-accent-strong)]"
                      : "bg-[rgba(255,255,255,0.07)] text-[var(--marketing-ink)]",
                  )}
                >
                  <Icon className="h-4 w-4" />
                </span>
                <p className="text-sm font-semibold text-[var(--marketing-ink)]">{title}</p>
              </div>
              <p className="mt-3 text-sm leading-7 text-[var(--marketing-soft)]">{description}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 max-w-sm text-sm leading-7 text-[var(--marketing-soft)]">{copy.preview.footer}</p>
      </div>
    </div>
  );
}
