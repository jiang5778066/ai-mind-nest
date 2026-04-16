import { render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { SiteHeader } from "@/components/site-header";

vi.mock("next/navigation", () => ({
  usePathname: vi.fn(),
}));

vi.mock("@/lib/supabase/browser", () => ({
  createSupabaseBrowserClient: vi.fn(),
}));

describe("SiteHeader", () => {
  beforeEach(async () => {
    const { usePathname } = await import("next/navigation");
    const { createSupabaseBrowserClient } = await import("@/lib/supabase/browser");

    vi.mocked(usePathname).mockReturnValue("/pricing");
    vi.mocked(createSupabaseBrowserClient).mockReturnValue({
      auth: {
        getUser: vi.fn().mockResolvedValue({ data: { user: null } }),
        onAuthStateChange: vi.fn().mockReturnValue({
          data: {
            subscription: {
              unsubscribe: vi.fn(),
            },
          },
        }),
      },
    } as ReturnType<typeof createSupabaseBrowserClient>);
  });

  it("announces the current page in the primary navigation", async () => {
    render(<SiteHeader />);

    const pricingLink = await screen.findByRole("link", { name: /pricing/i });
    const discoverLink = screen.getByRole("link", { name: /discover/i });

    await waitFor(() => {
      expect(pricingLink).toHaveAttribute("aria-current", "page");
    });

    expect(discoverLink).not.toHaveAttribute("aria-current");
  });

  it("switches to the product shell on workspace routes", async () => {
    const { usePathname } = await import("next/navigation");
    vi.mocked(usePathname).mockReturnValue("/app");

    const { container } = render(<SiteHeader />);
    const header = container.querySelector("header");

    expect(header).toHaveAttribute("data-environment", "product");
  });
});
