"use client";

import { useState, useTransition } from "react";
import { clsx } from "clsx";

import { ShellEnvironment } from "@/lib/shell";

export function CheckoutButton({
  enabled,
  environment = "marketing",
}: {
  enabled: boolean;
  environment?: ShellEnvironment;
}) {
  const [message, setMessage] = useState("");
  const [isPending, startTransition] = useTransition();

  return (
    <div className="space-y-3">
      <button
        type="button"
        disabled={!enabled || isPending}
        onClick={() =>
          startTransition(async () => {
            const response = await fetch("/api/stripe/checkout", {
              method: "POST",
            });
            const payload = (await response.json()) as { url?: string; message?: string };

            if (response.status === 401) {
              window.location.href = "/auth";
              return;
            }

            if (payload.url) {
              window.location.href = payload.url;
              return;
            }

            setMessage(payload.message || "Checkout is not ready yet.");
          })
        }
        className={clsx(
          "inline-flex min-h-11 items-center justify-center border px-5 py-3 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-55",
          environment === "marketing"
            ? "rounded-[10px] border-[var(--marketing-accent)] bg-[var(--marketing-accent)] text-black hover:-translate-y-0.5 hover:bg-[var(--marketing-accent-strong)]"
            : "rounded-full border-[var(--product-accent)] bg-[var(--product-accent)] text-white hover:-translate-y-0.5 hover:bg-[var(--product-accent-strong)]",
        )}
      >
        {isPending ? "Preparing checkout..." : "Unlock premium"}
      </button>
      {message ? (
        <p
          className={clsx(
            "text-sm leading-7",
            environment === "marketing"
              ? "text-[var(--marketing-soft)]"
              : "text-[var(--product-soft)]",
          )}
        >
          {message}
        </p>
      ) : null}
    </div>
  );
}
