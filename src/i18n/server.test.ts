import { describe, expect, it } from "vitest";

import {
  resolveRequestLocale,
  resolveRequestPathname,
} from "@/i18n/server";

describe("request i18n resolvers", () => {
  it("prefers explicit locale headers, then falls back to cookie locale", () => {
    expect(resolveRequestLocale("zh", "en")).toBe("zh");
    expect(resolveRequestLocale(null, "es")).toBe("es");
    expect(resolveRequestLocale(null, null)).toBe("en");
  });

  it("prefers explicit pathname headers, then falls back to cookie pathname", () => {
    expect(resolveRequestPathname("/zh/app", "/en")).toBe("/zh/app");
    expect(resolveRequestPathname(null, "/es/blog")).toBe("/es/blog");
    expect(resolveRequestPathname(null, null)).toBe("/");
  });
});
