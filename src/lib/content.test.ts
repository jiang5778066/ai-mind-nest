import { describe, expect, it } from "vitest";

import {
  getBlogPost,
  getBlogPosts,
  getFreemiumFeatures,
  getPremiumFeatures,
} from "@/lib/content";

describe("localized content", () => {
  it("returns translated blog content for chinese routes", () => {
    const posts = getBlogPosts("zh");

    expect(posts[0]?.title).toContain("夜里");
    expect(posts[1]?.category).toBe("失恋恢复");
  });

  it("returns translated feature lists for spanish pricing", () => {
    expect(getFreemiumFeatures("es")[0]).toContain("Primera sesión");
    expect(getPremiumFeatures("es")[0]).toContain("Sesiones guiadas");
  });

  it("returns fully localized feature lists and post copy for chinese routes", () => {
    expect(getFreemiumFeatures("zh")[3]).toContain("记录历史");
    expect(getPremiumFeatures("zh")[0]).toContain("引导式梳理");

    const post = getBlogPost("private-emotional-support-vs-therapy", "zh");

    expect(post?.category).toBe("情绪支持");
  });

  it("looks up localized post detail by slug and locale", () => {
    const post = getBlogPost("private-emotional-support-vs-therapy", "es");

    expect(post?.title.toLowerCase()).toContain("apoyo emocional");
  });
});
