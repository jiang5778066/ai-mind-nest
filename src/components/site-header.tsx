"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { clsx } from "clsx";

import { LocaleSwitcher } from "@/components/locale-switcher";
import { SignOutButton } from "@/components/sign-out-button";
import { ActionLink, Container } from "@/components/ui";
import {
  defaultLocale,
  getLocaleFromPathname,
  localizePath,
  stripLocaleFromPath,
} from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getShellEnvironment } from "@/lib/shell";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";

export function SiteHeader() {
  const pathname = usePathname() || "/";
  const locale = getLocaleFromPathname(pathname) ?? defaultLocale;
  const barePath = stripLocaleFromPath(pathname);
  const shell = getShellEnvironment(pathname);
  const copy = getDictionary(locale);
  const [userEmail, setUserEmail] = useState<string | null>(null);

  useEffect(() => {
    const supabase = createSupabaseBrowserClient();

    if (!supabase) {
      return;
    }

    let active = true;

    supabase.auth.getUser().then((result: { data: { user: { email?: string | null } | null } }) => {
      if (active) {
        setUserEmail(result.data.user?.email ?? null);
      }
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(
      (_event: unknown, session: { user?: { email?: string | null } } | null) => {
        setUserEmail(session?.user?.email ?? null);
      },
    );

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  const links = [
    { href: "/discover", label: copy.nav.discover },
    { href: "/night-anxiety", label: copy.nav.nightAnxiety },
    { href: "/breakup-recovery", label: copy.nav.breakupRecovery },
    { href: "/blog", label: copy.nav.blog },
    { href: "/pricing", label: copy.nav.pricing },
    { href: "/safety", label: copy.nav.safety },
  ];

  function isActivePath(href: string) {
    return barePath === href || barePath.startsWith(`${href}/`);
  }

  return (
    <header
      data-environment={shell}
      className={clsx(
        "sticky top-0 z-50 border-b backdrop-blur-md",
        shell === "marketing"
          ? "border-[var(--marketing-line)] bg-[rgba(8,7,6,0.84)] text-[var(--marketing-ink)]"
          : "border-[var(--product-line)] bg-[rgba(243,237,229,0.88)] text-[var(--product-ink)]",
      )}
    >
      <Container className="flex min-h-20 flex-wrap items-center justify-between gap-4 py-4">
        <div className="flex items-center gap-8">
          <Link href={localizePath(locale, "/")} className="group">
            <span
              className={clsx(
                "block font-display text-[1.5rem] leading-none",
                shell === "marketing" ? "text-[var(--marketing-ink)]" : "text-[var(--product-ink)]",
              )}
            >
              AI Mind Nest
            </span>
            <span
              className={clsx(
                "mt-1 block text-[10px] font-semibold uppercase tracking-[0.24em]",
                shell === "marketing" ? "text-[var(--marketing-muted)]" : "text-[var(--product-muted)]",
              )}
            >
              emotional support
            </span>
          </Link>

          <nav
            className={clsx(
              "hidden items-center gap-5 md:flex",
              shell === "marketing" ? "text-[var(--marketing-soft)]" : "text-[var(--product-soft)]",
            )}
          >
            {links.map((link) => {
              const activeLink = isActivePath(link.href);

              return (
                <Link
                  key={link.href}
                  href={localizePath(locale, link.href)}
                  aria-current={activeLink ? "page" : undefined}
                  className={clsx(
                    "relative pb-1 text-sm font-medium",
                    activeLink &&
                      (shell === "marketing"
                        ? "text-[var(--marketing-ink)] after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:bg-[var(--marketing-accent-strong)]"
                        : "text-[var(--product-ink)] after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:bg-[var(--product-accent-strong)]"),
                    !activeLink &&
                      (shell === "marketing"
                        ? "hover:text-[var(--marketing-ink)]"
                        : "hover:text-[var(--product-ink)]"),
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <LocaleSwitcher locale={locale} pathname={pathname} />
          {userEmail ? (
            <>
              <span
                className={clsx(
                  "hidden text-sm lg:inline",
                  shell === "marketing" ? "text-[var(--marketing-soft)]" : "text-[var(--product-soft)]",
                )}
              >
                {userEmail}
              </span>
              <SignOutButton label={copy.nav.signOut} environment={shell} />
            </>
          ) : (
            <ActionLink
              href={localizePath(locale, "/auth")}
              environment={shell}
              variant="secondary"
              className="hidden sm:inline-flex"
            >
              {copy.nav.signIn}
            </ActionLink>
          )}
          <ActionLink href={localizePath(locale, "/app")} environment={shell}>
            {copy.nav.startCheckIn}
          </ActionLink>
        </div>
      </Container>
    </header>
  );
}
