import Link from "next/link";
import { PropsWithChildren, ReactNode } from "react";
import { clsx } from "clsx";

import { ShellEnvironment } from "@/lib/shell";

export function Container({
  className,
  children,
  size = "default",
}: PropsWithChildren<{ className?: string; size?: "default" | "narrow" | "wide" }>) {
  return (
    <div
      className={clsx(
        "mx-auto w-full px-5 sm:px-8 lg:px-10",
        size === "narrow" && "max-w-4xl",
        size === "default" && "max-w-6xl",
        size === "wide" && "max-w-7xl",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function Eyebrow({
  children,
  environment = "product",
  tone = "default",
  className,
}: PropsWithChildren<{
  environment?: ShellEnvironment;
  tone?: "default" | "accent" | "muted";
  className?: string;
}>) {
  const marketingClass =
    tone === "accent"
      ? "text-[var(--marketing-accent-strong)]"
      : tone === "muted"
        ? "text-[var(--marketing-muted)]"
        : "text-[var(--marketing-soft)]";

  const productClass =
    tone === "accent"
      ? "text-[var(--product-accent-strong)]"
      : tone === "muted"
        ? "text-[var(--product-muted)]"
        : "text-[var(--product-soft)]";

  return (
    <p
      className={clsx(
        "mb-4 text-[11px] font-semibold uppercase tracking-[0.24em]",
        environment === "marketing" ? marketingClass : productClass,
        className,
      )}
    >
      {children}
    </p>
  );
}

export function SectionTitle({
  title,
  description,
  eyebrow,
  action,
  className,
  align = "left",
  environment = "product",
  scale = "section",
}: {
  title: string;
  description: string;
  eyebrow?: string;
  action?: ReactNode;
  className?: string;
  align?: "left" | "center";
  environment?: ShellEnvironment;
  scale?: "hero" | "section" | "compact";
}) {
  const titleClass =
    environment === "marketing"
      ? scale === "hero"
        ? "text-[3.7rem] leading-[0.9] sm:text-[5.5rem]"
        : scale === "compact"
          ? "text-[2.1rem] leading-[0.98] sm:text-[2.6rem]"
          : "text-[2.6rem] leading-[0.96] sm:text-[3.4rem]"
      : scale === "hero"
        ? "text-[3rem] leading-[0.94] sm:text-[4.2rem]"
        : scale === "compact"
          ? "text-[2rem] leading-[1] sm:text-[2.4rem]"
          : "text-[2.4rem] leading-[1] sm:text-[3rem]";

  return (
    <div
      className={clsx(
        "flex flex-col gap-4",
        align === "center" && "items-center text-center",
        className,
      )}
    >
      <div className={clsx("max-w-3xl", align === "center" && "mx-auto")}>
        {eyebrow ? (
          <Eyebrow environment={environment} tone={environment === "marketing" ? "accent" : "default"}>
            {eyebrow}
          </Eyebrow>
        ) : null}
        <h2
          className={clsx(
            "font-display",
            titleClass,
            environment === "marketing" ? "text-[var(--marketing-ink)]" : "text-[var(--product-ink)]",
          )}
        >
          {title}
        </h2>
        <p
          className={clsx(
            "mt-4 max-w-2xl text-base leading-8 sm:text-[1.02rem]",
            environment === "marketing" ? "text-[var(--marketing-soft)]" : "text-[var(--product-soft)]",
          )}
        >
          {description}
        </p>
      </div>
      {action ? <div>{action}</div> : null}
    </div>
  );
}

export function SurfacePanel({
  children,
  className,
  environment = "product",
  tone = "default",
}: PropsWithChildren<{
  className?: string;
  environment?: ShellEnvironment;
  tone?: "default" | "soft" | "inverse" | "danger";
}>) {
  const marketingClass =
    tone === "default"
      ? "border-[var(--marketing-line)] bg-[var(--marketing-surface-mist)] text-[var(--marketing-ink)] shadow-[var(--marketing-shadow)]"
      : tone === "soft"
        ? "border-[var(--marketing-line)] bg-[rgba(54,38,51,0.42)] text-[var(--marketing-ink)] shadow-[var(--marketing-shadow)]"
        : tone === "danger"
          ? "border-[rgba(207,124,108,0.28)] bg-[rgba(43,20,18,0.72)] text-[var(--marketing-ink)] shadow-[var(--marketing-shadow)]"
          : "border-[rgba(224,187,124,0.24)] bg-[rgba(244,236,226,0.06)] text-[var(--marketing-ink)] shadow-[var(--marketing-shadow)]";

  const productClass =
    tone === "default"
      ? "border-[var(--product-line)] bg-[var(--product-surface)] text-[var(--product-ink)] shadow-[var(--product-shadow)]"
      : tone === "soft"
        ? "border-[var(--product-line)] bg-[var(--product-surface-soft)] text-[var(--product-ink)] shadow-[var(--product-shadow)]"
        : tone === "danger"
          ? "border-[rgba(184,98,84,0.24)] bg-[rgba(255,245,241,0.9)] text-[var(--product-ink)] shadow-[var(--product-shadow)]"
          : "border-[rgba(165,122,61,0.22)] bg-[var(--product-surface-muted)] text-[var(--product-ink)] shadow-[var(--product-shadow)]";

  return (
    <div
      className={clsx(
        "border p-6 sm:p-8",
        environment === "marketing" ? "rounded-[16px]" : "rounded-[20px]",
        environment === "marketing" ? marketingClass : productClass,
        className,
      )}
    >
      {children}
    </div>
  );
}

export function Pill({
  children,
  className,
  environment = "product",
  tone = "neutral",
}: PropsWithChildren<{
  className?: string;
  environment?: ShellEnvironment;
  tone?: "neutral" | "accent" | "status";
}>) {
  const marketingClass =
    tone === "accent"
      ? "border-[rgba(224,187,124,0.25)] bg-[rgba(224,187,124,0.08)] text-[var(--marketing-accent-strong)]"
      : tone === "status"
        ? "border-[var(--marketing-line)] bg-[rgba(255,255,255,0.04)] text-[var(--marketing-soft)]"
        : "border-[var(--marketing-line)] bg-[rgba(255,255,255,0.04)] text-[var(--marketing-muted)]";

  const productClass =
    tone === "accent"
      ? "border-[rgba(165,122,61,0.24)] bg-[rgba(165,122,61,0.08)] text-[var(--product-accent-strong)]"
      : tone === "status"
        ? "border-[var(--product-line)] bg-[rgba(255,255,255,0.7)] text-[var(--product-soft)]"
        : "border-[var(--product-line)] bg-[rgba(255,255,255,0.7)] text-[var(--product-muted)]";

  return (
    <span
      className={clsx(
        "inline-flex items-center rounded-full border px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.15em]",
        environment === "marketing" ? marketingClass : productClass,
        className,
      )}
    >
      {children}
    </span>
  );
}

export function ActionLink({
  href,
  children,
  variant = "primary",
  className,
  environment = "product",
}: PropsWithChildren<{
  href: string;
  variant?: "primary" | "secondary" | "inline";
  className?: string;
  environment?: ShellEnvironment;
}>) {
  const marketingClass =
    variant === "primary"
      ? "border-[var(--marketing-accent)] bg-[var(--marketing-accent)] text-black hover:-translate-y-0.5 hover:bg-[var(--marketing-accent-strong)]"
      : variant === "secondary"
        ? "border-[var(--marketing-line-strong)] bg-transparent text-[var(--marketing-ink)] hover:border-[var(--marketing-accent)] hover:text-[var(--marketing-accent-strong)]"
        : "border-transparent bg-transparent px-0 text-[var(--marketing-accent-strong)] underline decoration-[var(--marketing-accent)] decoration-2 underline-offset-4 hover:text-[var(--marketing-ink)]";

  const productClass =
    variant === "primary"
      ? "border-[var(--product-accent)] bg-[var(--product-accent)] text-white hover:-translate-y-0.5 hover:bg-[var(--product-accent-strong)]"
      : variant === "secondary"
        ? "border-[var(--product-line-strong)] bg-[rgba(255,255,255,0.72)] text-[var(--product-ink)] hover:border-[var(--product-accent)] hover:text-[var(--product-accent-strong)]"
        : "border-transparent bg-transparent px-0 text-[var(--product-accent-strong)] underline decoration-[var(--product-accent)] decoration-2 underline-offset-4 hover:text-[var(--product-ink)]";

  return (
    <Link
      href={href}
      className={clsx(
        "inline-flex min-h-11 items-center justify-center border px-5 py-3 text-sm font-semibold",
        environment === "marketing" ? "rounded-[10px]" : "rounded-full",
        environment === "marketing" ? marketingClass : productClass,
        className,
      )}
    >
      {children}
    </Link>
  );
}
