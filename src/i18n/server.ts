import { cookies, headers } from "next/headers";

import { AppLocale, defaultLocale, isLocale } from "@/i18n/config";

export function resolveRequestLocale(
  headerLocale: string | null,
  cookieLocale: string | null,
): AppLocale {
  if (headerLocale && isLocale(headerLocale)) {
    return headerLocale;
  }

  if (cookieLocale && isLocale(cookieLocale)) {
    return cookieLocale;
  }

  return defaultLocale;
}

export async function getRequestLocale(): Promise<AppLocale> {
  const headerStore = await headers();
  const cookieStore = await cookies();

  return resolveRequestLocale(
    headerStore.get("x-locale"),
    cookieStore.get("app-locale")?.value ?? null,
  );
}

export function resolveRequestPathname(
  headerPathname: string | null,
  cookiePathname: string | null,
) {
  return headerPathname || cookiePathname || "/";
}

export async function getRequestPathname() {
  const headerStore = await headers();
  const cookieStore = await cookies();

  return resolveRequestPathname(
    headerStore.get("x-pathname"),
    cookieStore.get("app-pathname")?.value ?? null,
  );
}
