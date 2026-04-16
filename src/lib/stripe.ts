import Stripe from "stripe";

import { getStripeConfig } from "@/lib/env";

let stripeClient: Stripe | null = null;

export function getStripeClient() {
  const config = getStripeConfig();

  if (!config.enabled) {
    return null;
  }

  if (!stripeClient) {
    stripeClient = new Stripe(config.secretKey);
  }

  return stripeClient;
}
