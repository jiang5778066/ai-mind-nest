"use client";

import { useTransition } from "react";
import { clsx } from "clsx";

import { ShellEnvironment } from "@/lib/shell";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";

export function SignOutButton({
  label,
  environment = "product",
}: {
  label: string;
  environment?: ShellEnvironment;
}) {
  const [isPending, startTransition] = useTransition();

  return (
    <button
      type="button"
      onClick={() =>
        startTransition(async () => {
          const supabase = createSupabaseBrowserClient();

          if (!supabase) {
            return;
          }

          await supabase.auth.signOut();
          window.location.href = "/";
        })
      }
      className={clsx(
        "inline-flex min-h-11 items-center justify-center border px-4 py-2.5 text-sm font-semibold",
        environment === "marketing"
          ? "rounded-[10px] border-[var(--marketing-line-strong)] bg-[rgba(255,255,255,0.04)] text-[var(--marketing-ink)] hover:border-[var(--marketing-accent)] hover:text-[var(--marketing-accent-strong)]"
          : "rounded-full border-[var(--product-line-strong)] bg-[rgba(255,255,255,0.72)] text-[var(--product-ink)] hover:border-[var(--product-accent)] hover:text-[var(--product-accent-strong)]",
      )}
    >
      {isPending ? `${label}...` : label}
    </button>
  );
}
