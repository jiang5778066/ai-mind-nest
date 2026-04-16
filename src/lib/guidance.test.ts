import { describe, expect, it } from "vitest";

import { AppLocale } from "@/i18n/config";
import { buildGuidedSession } from "@/lib/guidance";
import { buildMetadata } from "@/lib/metadata";
import { classifySafetyRisk } from "@/lib/safety";

describe("classifySafetyRisk", () => {
  it("flags crisis language and returns 988 guidance", () => {
    const result = classifySafetyRisk(
      "I want to hurt myself and I do not want to be here anymore.",
    );

    expect(result.level).toBe("crisis");
    expect(result.shouldInterrupt).toBe(true);
    expect(result.resources[0]).toContain("988");
  });

  it("keeps ordinary emotional distress in the guided flow", () => {
    const result = classifySafetyRisk(
      "I am spiraling because I keep thinking about my ex at night.",
    );

    expect(result.level).toBe("support");
    expect(result.shouldInterrupt).toBe(false);
  });

  it("localizes crisis messaging for chinese readers", () => {
    const result = classifySafetyRisk("我想伤害自己，我真的不想活了。", "zh");

    expect(result.level).toBe("crisis");
    expect(result.message).toContain("危机");
    expect(result.resources[0]).toContain("988");
  });
});

describe("buildGuidedSession", () => {
  it("returns a night anxiety ritual with grounding and closing reflection", () => {
    const result = buildGuidedSession({
      theme: "night-anxiety",
      feeling: "Restless",
      trigger: "Mind racing before sleep",
      intensity: 4,
      reflection:
        "My chest feels tight and every unfinished task feels louder at night.",
    });

    expect(result.summary).toContain("night");
    expect(result.grounding.title).toContain("Breathing");
    expect(result.closingThought).toContain("tonight");
    expect(result.tags).toContain("night-anxiety");
  });

  it("returns breakup-specific reframing for heartbreak sessions", () => {
    const result = buildGuidedSession({
      theme: "breakup-recovery",
      feeling: "Heavy",
      trigger: "I want to text my ex",
      intensity: 5,
      reflection: "I keep replaying our last conversation and blaming myself.",
    });

    expect(result.summary).toContain("relationship");
    expect(result.prompt).toContain("urge");
    expect(result.tags).toContain("breakup-recovery");
  });

  it("returns chinese guidance when locale is zh", () => {
    const result = buildGuidedSession(
      {
        theme: "night-anxiety",
        feeling: "紧绷",
        trigger: "睡前脑子停不下来",
        intensity: 4,
        reflection: "我一躺下就开始想所有没做完的事。",
      },
      "zh",
    );

    expect(result.summary).toContain("今晚");
    expect(result.grounding.title).toContain("呼吸");
    expect(result.closingThought).toContain("今晚");
  });

  it("returns spanish guidance when locale is es", () => {
    const result = buildGuidedSession(
      {
        theme: "breakup-recovery",
        feeling: "pesado",
        trigger: "quiero escribirle a mi ex",
        intensity: 5,
        reflection: "No dejo de pensar en la relación y quiero volver a hablar.",
      },
      "es",
    );

    expect(result.summary.toLowerCase()).toContain("relación");
    expect(result.prompt.toLowerCase()).toContain("impulso");
  });
});

describe("buildMetadata", () => {
  it("includes locale alternates for localized pages", () => {
    const metadata = buildMetadata({
      title: "Localized page",
      description: "Desc",
      path: "/zh/discover",
      locale: "zh" as AppLocale,
    });

    expect(metadata.alternates?.canonical).toBe("/zh/discover");
    expect(metadata.alternates?.languages?.en).toBe("/en/discover");
    expect(metadata.alternates?.languages?.es).toBe("/es/discover");
    expect(metadata.alternates?.languages?.zh).toBe("/zh/discover");
  });
});
