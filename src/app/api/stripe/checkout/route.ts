import { NextResponse } from "next/server";

import { getStripeConfig } from "@/lib/env";
import { getStripeClient } from "@/lib/stripe";
import { getCurrentUser } from "@/lib/supabase/server";

export async function POST(request: Request) {
  const stripeConfig = getStripeConfig();

  if (!stripeConfig.enabled) {
    return NextResponse.json(
      {
        message: "Stripe is not configured yet. Add STRIPE_SECRET_KEY and STRIPE_PREMIUM_PRICE_ID.",
      },
      { status: 503 },
    );
  }

  const user = await getCurrentUser();

  if (!user?.email) {
    return NextResponse.json({ message: "Sign in first." }, { status: 401 });
  }

  const stripe = getStripeClient();

  if (!stripe) {
    return NextResponse.json({ message: "Stripe is unavailable." }, { status: 503 });
  }

  const url = new URL(request.url);
  const session = await stripe.checkout.sessions.create({
    mode: "subscription",
    customer_email: user.email,
    line_items: [
      {
        price: stripeConfig.priceId,
        quantity: 1,
      },
    ],
    success_url: `${url.origin}/pricing?success=1`,
    cancel_url: `${url.origin}/pricing?canceled=1`,
    metadata: {
      supabase_user_id: user.id,
    },
  });

  return NextResponse.json({ url: session.url });
}
