import { describe, expect, it } from "vitest";

import { getDictionary } from "@/i18n/dictionaries";

describe("localized dictionaries", () => {
  it("includes localized session form options for chinese", () => {
    const copy = getDictionary("zh");

    expect(copy.app.themeOptions[0]).toMatchObject({
      value: "night-anxiety",
      label: "夜间焦虑",
    });
    expect(copy.app.triggerExamples["night-anxiety"][0]).toContain("睡前");
    expect(copy.app.reflectionPlaceholder).toContain("脑子");
  });

  it("includes localized preview and safety copy for spanish", () => {
    const copy = getDictionary("es");

    expect(copy.preview.title).toContain("ahora");
    expect(copy.themeLanding.benefitItems[0]).toContain("Anónimo");
    expect(copy.safety.resources[0]).toContain("988");
  });
});
