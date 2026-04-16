"use client";

import { useState, useTransition } from "react";
import {
  ArrowRight,
  Check,
  LoaderCircle,
  NotebookPen,
  ShieldAlert,
  Sparkles,
} from "lucide-react";
import { clsx } from "clsx";

import { ActionLink, SurfacePanel } from "@/components/ui";
import { AppLocale, localizePath } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { saveJournalEntry } from "@/lib/storage";
import { GuidedSessionResponse, SessionInput, ThemeSlug } from "@/lib/types";

export function SessionExperience({
  initialTheme = "night-anxiety",
  isAuthenticated = false,
  locale = "en",
}: {
  initialTheme?: ThemeSlug;
  isAuthenticated?: boolean;
  locale?: AppLocale;
}) {
  const copy = getDictionary(locale);
  const { themeOptions, feelingOptions, triggerExamples } = copy.app;
  const firstFeeling = feelingOptions[0] || "";
  const initialTrigger = triggerExamples[initialTheme][0] || "";
  const [isPending, startTransition] = useTransition();
  const [form, setForm] = useState<SessionInput>({
    theme: initialTheme,
    feeling: firstFeeling,
    trigger: initialTrigger,
    intensity: 3,
    reflection: "",
    locale,
  });
  const [response, setResponse] = useState<GuidedSessionResponse | null>(null);
  const [saveMessage, setSaveMessage] = useState("");

  const currentTriggers = triggerExamples[form.theme];

  function updateField<K extends keyof SessionInput>(key: K, value: SessionInput[K]) {
    setForm((current) => ({ ...current, [key]: value }));
    setSaveMessage("");
  }

  function handleSubmit() {
    startTransition(async () => {
      const result = await fetch("/api/guided-session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, locale }),
      });

      const payload = (await result.json()) as GuidedSessionResponse;
      setResponse(payload);
    });
  }

  async function handleSave() {
    if (!response || response.status !== "support") {
      return;
    }

    const entry = {
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      theme: form.theme,
      feeling: form.feeling,
      trigger: form.trigger,
      intensity: form.intensity,
      reflection: form.reflection,
      summary: response.session.summary,
      prompt: response.session.prompt,
      closingThought: response.session.closingThought,
      tags: response.session.tags,
    };

    if (!isAuthenticated) {
      saveJournalEntry(entry);
      setSaveMessage(copy.app.savedLocal);
      return;
    }

    const result = await fetch("/api/journal", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(entry),
    });

    if (result.ok) {
      setSaveMessage(copy.app.savedCloud);
      return;
    }

    saveJournalEntry(entry);
    setSaveMessage(copy.app.savedFallback);
  }

  function getChoiceButtonClass(isSelected: boolean, tone: "theme" | "feeling") {
    if (isSelected) {
      return tone === "theme"
        ? "border-transparent bg-[var(--product-ink)] text-[var(--product-bg)] ring-2 ring-[rgba(31,24,18,0.1)]"
        : "border-transparent bg-[var(--product-accent)] text-white ring-2 ring-[rgba(165,122,61,0.18)]";
    }

    return "border border-[var(--product-line)] bg-[rgba(255,255,255,0.82)] text-[var(--product-soft)] hover:border-[var(--product-accent)] hover:text-[var(--product-ink)]";
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[0.94fr_1.06fr]">
      <SurfacePanel environment="product" tone="soft" className="h-full">
        <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--product-accent-strong)]">
          <Sparkles className="h-4 w-4" />
          {copy.app.beginPrivately}
        </div>
        <h2 className="mt-5 max-w-xl font-display text-[2.6rem] leading-[0.96] text-[var(--product-ink)]">
          {copy.app.title}
        </h2>
        <p className="mt-4 max-w-xl text-base leading-8 text-[var(--product-soft)]">
          {copy.app.flowDescription}
        </p>

        <div className="mt-8 space-y-6">
          <div>
            <p className="mb-3 text-sm font-semibold text-[var(--product-ink)]">{copy.app.themeLabel}</p>
            <div className="flex flex-wrap gap-3">
              {themeOptions.map((theme) => (
                <button
                  key={theme.value}
                  type="button"
                  aria-pressed={form.theme === theme.value}
                  data-selected={form.theme === theme.value ? "true" : "false"}
                  onClick={() => {
                    updateField("theme", theme.value);
                    updateField("trigger", triggerExamples[theme.value][0]);
                    updateField("locale", locale);
                    setResponse(null);
                  }}
                  className={clsx(
                    "inline-flex min-h-11 items-center gap-2 rounded-full px-4 py-2 text-sm font-medium",
                    getChoiceButtonClass(form.theme === theme.value, "theme"),
                  )}
                >
                  {form.theme === theme.value ? <Check className="h-4 w-4" aria-hidden="true" /> : null}
                  {theme.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-3 text-sm font-semibold text-[var(--product-ink)]">{copy.app.feelingLabel}</p>
            <div className="flex flex-wrap gap-2">
              {feelingOptions.map((feeling) => (
                <button
                  key={feeling}
                  type="button"
                  aria-pressed={form.feeling === feeling}
                  data-selected={form.feeling === feeling ? "true" : "false"}
                  onClick={() => updateField("feeling", feeling)}
                  className={clsx(
                    "inline-flex min-h-11 items-center gap-2 rounded-full px-4 py-2 text-sm font-medium",
                    getChoiceButtonClass(form.feeling === feeling, "feeling"),
                  )}
                >
                  {form.feeling === feeling ? <Check className="h-4 w-4" aria-hidden="true" /> : null}
                  {feeling}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="mb-3 block text-sm font-semibold text-[var(--product-ink)]" htmlFor="trigger">
              {copy.app.triggerLabel}
            </label>
            <select
              id="trigger"
              value={form.trigger}
              onChange={(event) => updateField("trigger", event.target.value)}
              className="min-h-12 w-full rounded-[16px] border border-[var(--product-line)] bg-[rgba(255,255,255,0.88)] px-4 py-3 text-sm text-[var(--product-ink)] outline-none focus:border-[var(--product-accent)] focus:bg-white"
            >
              {currentTriggers.map((trigger) => (
                <option key={trigger} value={trigger}>
                  {trigger}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              className="mb-3 flex items-center justify-between text-sm font-semibold text-[var(--product-ink)]"
              htmlFor="intensity"
            >
              <span>{copy.app.intensityLabel}</span>
              <span>{form.intensity}/5</span>
            </label>
            <input
              id="intensity"
              type="range"
              min={1}
              max={5}
              value={form.intensity}
              onChange={(event) => updateField("intensity", Number(event.target.value))}
              className="w-full accent-[var(--product-accent)]"
            />
          </div>

          <div>
            <label className="mb-3 block text-sm font-semibold text-[var(--product-ink)]" htmlFor="reflection">
              {copy.app.reflectionLabel}
            </label>
            <textarea
              id="reflection"
              rows={7}
              value={form.reflection}
              onChange={(event) => updateField("reflection", event.target.value)}
              placeholder={copy.app.reflectionPlaceholder}
              className="w-full rounded-[18px] border border-[var(--product-line)] bg-[rgba(255,255,255,0.88)] px-4 py-4 text-sm leading-7 text-[var(--product-ink)] outline-none placeholder:text-[var(--product-muted)] focus:border-[var(--product-accent)] focus:bg-white"
            />
          </div>

          <button
            type="button"
            disabled={isPending || form.reflection.trim().length < 12}
            onClick={handleSubmit}
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-[var(--product-accent)] bg-[var(--product-accent)] px-5 py-4 text-sm font-semibold text-white hover:-translate-y-0.5 hover:bg-[var(--product-accent-strong)] disabled:cursor-not-allowed disabled:opacity-55"
          >
            {isPending ? (
              <>
                <LoaderCircle className="h-4 w-4 animate-spin" />
                {copy.app.pendingButton}
              </>
            ) : (
              <>
                {copy.app.startButton}
                <ArrowRight className="h-4 w-4" />
              </>
            )}
          </button>
        </div>
      </SurfacePanel>

      <div className="space-y-4">
        <SurfacePanel environment="product" tone="default" className="h-full">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--product-muted)]">
            {copy.app.yourSession}
          </p>
          {!response ? (
            <div className="mt-6 space-y-4">
              <div className="rounded-[18px] border border-dashed border-[var(--product-line-strong)] bg-[rgba(255,255,255,0.64)] p-5 text-sm leading-7 text-[var(--product-soft)]">
                {copy.app.emptySession}
              </div>
              <div className="grid gap-4 md:grid-cols-3">
                {[copy.app.summaryLabel, copy.app.groundingLabel, copy.app.promptLabel].map((item, index) => (
                  <div
                    key={item}
                    className={clsx(
                      "rounded-[18px] border p-4 text-sm leading-7",
                      index === 1
                        ? "border-[rgba(165,122,61,0.2)] bg-[rgba(165,122,61,0.08)] text-[var(--product-ink)]"
                        : "border-[var(--product-line)] bg-[rgba(255,255,255,0.7)] text-[var(--product-soft)]",
                    )}
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {response?.status === "crisis" ? (
            <div className="mt-6 rounded-[18px] border border-[rgba(184,98,84,0.24)] bg-[rgba(255,245,241,0.95)] p-6">
              <div className="flex items-center gap-3 text-[var(--product-ink)]">
                <ShieldAlert className="h-5 w-5 text-[var(--product-danger)]" />
                <h3 className="font-display text-[2.2rem] leading-[0.98]">{copy.app.crisisTitle}</h3>
              </div>
              <p className="mt-4 text-sm leading-7 text-[var(--product-soft)]">{response.safety.message}</p>
              <div className="mt-5 space-y-3">
                {response.safety.resources.map((resource) => (
                  <div
                    key={resource}
                    className="rounded-[16px] border border-[rgba(184,98,84,0.18)] bg-white px-4 py-3 text-sm leading-7 text-[var(--product-ink)]"
                  >
                    {resource}
                  </div>
                ))}
              </div>
              <div className="mt-6">
                <ActionLink href={localizePath(locale, "/safety")} environment="product" variant="secondary">
                  {copy.app.openSafety}
                </ActionLink>
              </div>
            </div>
          ) : null}

          {response?.status === "support" ? (
            <div className="mt-6 space-y-4">
              <SurfacePanel environment="product" tone="default" className="p-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--product-muted)]">
                  {copy.app.summaryLabel}
                </p>
                <p className="mt-3 text-base leading-8 text-[var(--product-ink)]">{response.session.summary}</p>
                <p className="mt-3 text-sm leading-7 text-[var(--product-soft)]">
                  {response.session.validation}
                </p>
              </SurfacePanel>

              <SurfacePanel environment="product" tone="inverse" className="p-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--product-muted)]">
                  {copy.app.groundingLabel}
                </p>
                <h3 className="mt-3 font-display text-[2rem] leading-[1] text-[var(--product-ink)]">
                  {response.session.grounding.title}
                </h3>
                <p className="mt-2 text-sm text-[var(--product-muted)]">
                  {response.session.grounding.duration}
                </p>
                <div className="mt-4 space-y-3">
                  {response.session.grounding.steps.map((step) => (
                    <div
                      key={step}
                      className="rounded-[16px] border border-[rgba(165,122,61,0.18)] bg-[rgba(255,255,255,0.76)] px-4 py-3 text-sm leading-7 text-[var(--product-soft)]"
                    >
                      {step}
                    </div>
                  ))}
                </div>
              </SurfacePanel>

              <SurfacePanel environment="product" tone="soft" className="p-5">
                <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--product-muted)]">
                  <NotebookPen className="h-4 w-4" />
                  {copy.app.promptLabel}
                </div>
                <p className="mt-3 text-sm leading-7 text-[var(--product-ink)]">{response.session.prompt}</p>
                <p className="mt-4 text-sm leading-7 text-[var(--product-soft)]">
                  {response.session.closingThought}
                </p>
                <p className="mt-4 text-sm font-medium text-[var(--product-ink)]">
                  {copy.app.nextStepLabel}: {response.session.nextStep}
                </p>
              </SurfacePanel>

              <SurfacePanel environment="product" tone="default" className="p-5">
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={handleSave}
                    className="inline-flex min-h-11 items-center justify-center rounded-full border border-[var(--product-ink)] bg-[var(--product-ink)] px-4 py-3 text-sm font-semibold text-[var(--product-bg)] hover:-translate-y-0.5"
                  >
                    {copy.app.saveButton}
                  </button>
                  <ActionLink href={localizePath(locale, "/journal")} environment="product" variant="secondary">
                    {copy.app.openJournal}
                  </ActionLink>
                </div>
                <p className="mt-4 text-sm leading-7 text-[var(--product-soft)]">{copy.app.premiumNote}</p>
                {saveMessage ? (
                  <p role="status" className="mt-3 text-sm font-medium text-[var(--product-accent-strong)]">
                    {saveMessage}
                  </p>
                ) : null}
              </SurfacePanel>
            </div>
          ) : null}
        </SurfacePanel>
      </div>
    </div>
  );
}
