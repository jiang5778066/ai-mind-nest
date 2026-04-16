import { describe, expect, it } from "vitest";

import {
  defaultLocale,
  getLocaleFromPathname,
  getPreferredLocale,
  isLocale,
  localizePath,
} from "@/i18n/config";

describe("i18n config helpers", () => {
  it("detects supported locales", () => {
    expect(isLocale("en")).toBe(true);
    expect(isLocale("zh")).toBe(true);
    expect(isLocale("es")).toBe(true);
    expect(isLocale("fr")).toBe(false);
  });

  it("extracts locale from pathname", () => {
    expect(getLocaleFromPathname("/zh/discover")).toBe("zh");
    expect(getLocaleFromPathname("/es")).toBe("es");
    expect(getLocaleFromPathname("/pricing")).toBeNull();
  });

  it("prefixes localized paths safely", () => {
    expect(localizePath("en", "/discover")).toBe("/en/discover");
    expect(localizePath("zh", "/")).toBe("/zh");
  });

  it("falls back to default locale when the header is missing", () => {
    expect(getPreferredLocale(null)).toBe(defaultLocale);
  });

  it("matches a preferred language from the accept-language header", () => {
    expect(getPreferredLocale("es-ES,es;q=0.9,en;q=0.8")).toBe("es");
    expect(getPreferredLocale("zh-CN,zh;q=0.9,en;q=0.8")).toBe("zh");
  });
});
