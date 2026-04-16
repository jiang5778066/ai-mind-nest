import Link from "next/link";
import { clsx } from "clsx";

import { AppLocale, localizePath, locales, stripLocaleFromPath } from "@/i18n/config";
import { getShellEnvironment } from "@/lib/shell";

export function LocaleSwitcher({
  locale,
  pathname,
}: {
  locale: AppLocale;
  pathname: string;
}) {
  const barePath = stripLocaleFromPath(pathname);
  const shell = getShellEnvironment(pathname);

  return (
    <div
      className={clsx(
        "hidden items-center gap-1 border p-1 md:flex",
        shell === "marketing"
          ? "rounded-[10px] border-[var(--marketing-line)] bg-[rgba(255,255,255,0.03)]"
          : "rounded-full border-[var(--product-line)] bg-[rgba(255,255,255,0.65)]",
      )}
    >
      {locales.map((item) => (
        <Link
          key={item}
          href={localizePath(item, barePath)}
          aria-current={item === locale ? "true" : undefined}
          className={clsx(
            "px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em]",
            shell === "marketing" ? "rounded-[8px]" : "rounded-full",
            item === locale
              ? shell === "marketing"
                ? "bg-[var(--marketing-accent)] text-black"
                : "bg-[var(--product-ink)] text-[var(--product-bg)]"
              : shell === "marketing"
                ? "text-[var(--marketing-soft)] hover:text-[var(--marketing-ink)]"
                : "text-[var(--product-soft)] hover:text-[var(--product-ink)]",
          )}
        >
          {item}
        </Link>
      ))}
    </div>
  );
}
