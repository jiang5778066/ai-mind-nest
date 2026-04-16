import { describe, expect, it } from "vitest";

import {
  getAiRelayConfig,
  getStripeConfig,
  hasSupabaseConfig,
} from "@/lib/env";

describe("integration env helpers", () => {
  it("reports stripe as disabled when keys are missing", () => {
    const result = getStripeConfig({});

    expect(result.enabled).toBe(false);
    expect(result.priceId).toBe("");
  });

  it("reports stripe as enabled when secret and price id exist", () => {
    const result = getStripeConfig({
      STRIPE_SECRET_KEY: "sk_test_123",
      STRIPE_PREMIUM_PRICE_ID: "price_123",
    });

    expect(result.enabled).toBe(true);
    expect(result.priceId).toBe("price_123");
  });

  it("reports relay as enabled only when url and api key exist", () => {
    expect(getAiRelayConfig({}).enabled).toBe(false);

    const result = getAiRelayConfig({
      OPENAI_BASE_URL: "https://relay.example.com/v1",
      OPENAI_API_KEY: "secret",
      OPENAI_MODEL: "gpt-4.1-mini",
    });

    expect(result.enabled).toBe(true);
    expect(result.model).toBe("gpt-4.1-mini");
  });

  it("requires public url and key for supabase browser integration", () => {
    expect(hasSupabaseConfig({})).toBe(false);
    expect(
      hasSupabaseConfig({
        NEXT_PUBLIC_SUPABASE_URL: "https://example.supabase.co",
        NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: "sb_publishable_123",
      }),
    ).toBe(true);
  });
});
