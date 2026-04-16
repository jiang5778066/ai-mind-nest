"use client";

import { useState, useTransition } from "react";

import { AppLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";

export function AuthForm({ locale = "en" }: { locale?: AppLocale }) {
  const copy = getDictionary(locale);
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isPending, startTransition] = useTransition();

  function handleSubmit() {
    startTransition(async () => {
      const supabase = createSupabaseBrowserClient();

      if (!supabase) {
        setMessage(copy.auth.missingConfig);
        return;
      }

      const redirectTo = `${window.location.origin}/auth/callback`;
      const { error } = await supabase.auth.signInWithOtp({
        email,
        options: {
          emailRedirectTo: redirectTo,
        },
      });

      if (error) {
        setMessage(error.message);
        return;
      }

      setMessage(copy.auth.sent);
    });
  }

  return (
    <div>
      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--product-accent-strong)]">
        Account entry
      </p>
      <h2 className="mt-5 font-display text-[2.5rem] leading-[0.98] text-[var(--product-ink)]">
        {copy.auth.title}
      </h2>
      <p className="mt-4 max-w-xl text-base leading-8 text-[var(--product-soft)]">
        {copy.auth.description}
      </p>
      <div className="mt-8 space-y-5">
        <label className="block">
          <span className="mb-3 block text-sm font-semibold text-[var(--product-ink)]">
            {copy.auth.emailLabel}
          </span>
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@example.com"
            className="min-h-12 w-full rounded-[16px] border border-[var(--product-line)] bg-[rgba(255,255,255,0.88)] px-4 py-3 text-sm text-[var(--product-ink)] outline-none placeholder:text-[var(--product-muted)] focus:border-[var(--product-accent)] focus:bg-white"
          />
        </label>
        <button
          type="button"
          onClick={handleSubmit}
          disabled={isPending || !email}
          className="inline-flex min-h-11 items-center justify-center rounded-full border border-[var(--product-accent)] bg-[var(--product-accent)] px-5 py-3 text-sm font-semibold text-white hover:-translate-y-0.5 hover:bg-[var(--product-accent-strong)] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isPending ? copy.auth.sending : copy.auth.sendLink}
        </button>
        {message ? (
          <p role="status" className="text-sm leading-7 text-[var(--product-soft)]">
            {message}
          </p>
        ) : null}
      </div>
    </div>
  );
}
