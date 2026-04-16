import { ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("./globals.css", () => ({}));

vi.mock("@/components/site-header", () => ({
  SiteHeader: () => <div>header</div>,
}));

vi.mock("@/components/site-footer", () => ({
  SiteFooter: () => <div>footer</div>,
}));

vi.mock("next/headers", () => ({
  headers: vi.fn(),
  cookies: vi.fn(),
}));

describe("RootLayout", () => {
  beforeEach(async () => {
    const { cookies, headers } = await import("next/headers");

    vi.mocked(headers).mockResolvedValue(new Headers());
    vi.mocked(cookies).mockResolvedValue({
      get(name: string) {
        if (name === "app-locale") {
          return { value: "zh" };
        }

        return undefined;
      },
    } as Awaited<ReturnType<typeof cookies>>);
  });

  it("uses the cookie locale as the html lang fallback", async () => {
    const { default: RootLayout } = await import("./layout");

    const markup = renderToStaticMarkup(
      await RootLayout({
        children: <div>content</div> as ReactNode,
      }),
    );

    expect(markup).toContain('<html lang="zh">');
  });
});
