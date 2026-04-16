export const locales = ["en", "zh", "es"] as const;
export type AppLocale = (typeof locales)[number];

export const defaultLocale: AppLocale = "en";

export function isLocale(value: string): value is AppLocale {
  return locales.includes(value as AppLocale);
}

export function getLocaleFromPathname(pathname: string) {
  const segments = pathname.split("/");
  const locale = segments[1];

  return locale && isLocale(locale) ? locale : null;
}

export function getPreferredLocale(acceptLanguage: string | null): AppLocale {
  if (!acceptLanguage) {
    return defaultLocale;
  }

  const normalized = acceptLanguage.toLowerCase();

  if (normalized.includes("zh")) {
    return "zh";
  }

  if (normalized.includes("es")) {
    return "es";
  }

  return defaultLocale;
}

export function localizePath(locale: AppLocale, path: string) {
  const normalizedPath = path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  return `/${locale}${normalizedPath}`;
}

export function stripLocaleFromPath(pathname: string) {
  const locale = getLocaleFromPathname(pathname);

  if (!locale) {
    return pathname;
  }

  const stripped = pathname.replace(`/${locale}`, "");
  return stripped || "/";
}
