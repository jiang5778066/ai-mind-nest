type EnvShape = Record<string, string | undefined>;

export function getStripeConfig(env: EnvShape = process.env) {
  const secretKey = env.STRIPE_SECRET_KEY?.trim() || "";
  const priceId = env.STRIPE_PREMIUM_PRICE_ID?.trim() || "";

  return {
    enabled: Boolean(secretKey && priceId),
    secretKey,
    priceId,
    webhookSecret: env.STRIPE_WEBHOOK_SECRET?.trim() || "",
  };
}

export function getAiRelayConfig(env: EnvShape = process.env) {
  const baseUrl = env.OPENAI_BASE_URL?.trim() || "";
  const apiKey = env.OPENAI_API_KEY?.trim() || "";

  return {
    enabled: Boolean(baseUrl && apiKey),
    baseUrl,
    apiKey,
    model: env.OPENAI_MODEL?.trim() || "gpt-4.1-mini",
  };
}

export function hasSupabaseConfig(env: EnvShape = process.env) {
  return Boolean(
    env.NEXT_PUBLIC_SUPABASE_URL?.trim() &&
      env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim(),
  );
}

export function hasSupabaseAdminConfig(env: EnvShape = process.env) {
  return Boolean(
    env.NEXT_PUBLIC_SUPABASE_URL?.trim() &&
      env.SUPABASE_SERVICE_ROLE_KEY?.trim(),
  );
}
