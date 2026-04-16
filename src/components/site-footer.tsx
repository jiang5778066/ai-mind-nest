"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { usePathname } from "next/navigation";
import { clsx } from "clsx";

import { Container } from "@/components/ui";
import { defaultLocale, getLocaleFromPathname, localizePath } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getShellEnvironment } from "@/lib/shell";

export function SiteFooter() {
  const pathname = usePathname() || "/";
  const locale = getLocaleFromPathname(pathname) ?? defaultLocale;
  const shell = getShellEnvironment(pathname);
  const copy = getDictionary(locale);

  const links = [
    { href: "/app", label: copy.footer.app },
    { href: "/journal", label: copy.footer.journal },
    { href: "/pricing", label: copy.footer.pricing },
    { href: "/safety", label: copy.footer.safety },
    { href: "/blog", label: copy.footer.blog },
  ];

  return (
    <footer
      data-environment={shell}
      className={clsx(
        "relative mt-24 border-t pb-12 pt-14",
        shell === "marketing"
          ? "border-[var(--marketing-line)] bg-[rgba(8,7,6,0.72)] text-[var(--marketing-ink)]"
          : "border-[var(--product-line)] bg-[var(--product-bg)] text-[var(--product-ink)]",
      )}
    >
      <Container>
        <div
          className={clsx(
            "grid gap-10 border p-8 lg:grid-cols-[1.15fr_0.85fr]",
            shell === "marketing"
              ? "rounded-[16px] border-[var(--marketing-line)] bg-[rgba(255,255,255,0.03)]"
              : "rounded-[20px] border-[var(--product-line)] bg-[rgba(255,255,255,0.64)] shadow-[var(--product-shadow)]",
          )}
        >
          <div>
            <p
              className={clsx(
                "font-display text-[2rem] leading-[1.02] sm:text-[2.8rem]",
                shell === "marketing" ? "text-[var(--marketing-ink)]" : "text-[var(--product-ink)]",
              )}
            >
              AI Mind Nest
            </p>
            <p
              className={clsx(
                "mt-4 max-w-xl text-base leading-8",
                shell === "marketing" ? "text-[var(--marketing-soft)]" : "text-[var(--product-soft)]",
              )}
            >
              {copy.footer.tagline}
            </p>
          </div>

          <div
            className={clsx(
              "grid gap-3 text-sm sm:grid-cols-2",
              shell === "marketing" ? "text-[var(--marketing-soft)]" : "text-[var(--product-soft)]",
            )}
          >
            {links.map((link) => (
              <Link
                key={link.href}
                href={localizePath(locale, link.href)}
                className={clsx(
                  "group inline-flex items-center justify-between border px-4 py-3",
                  shell === "marketing"
                    ? "rounded-[10px] border-[var(--marketing-line)] hover:border-[var(--marketing-accent)] hover:text-[var(--marketing-ink)]"
                    : "rounded-[16px] border-[var(--product-line)] bg-[rgba(255,255,255,0.76)] hover:border-[var(--product-accent)] hover:text-[var(--product-ink)]",
                )}
              >
                <span>{link.label}</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}
