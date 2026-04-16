import { headers } from "next/headers";
import { NextResponse } from "next/server";
import Stripe from "stripe";

import { getStripeConfig } from "@/lib/env";
import { upsertSubscriptionFromStripe } from "@/lib/journal";
import { getStripeClient } from "@/lib/stripe";

export async function POST(request: Request) {
  const stripeConfig = getStripeConfig();
  const stripe = getStripeClient();

  if (!stripe || !stripeConfig.webhookSecret) {
    return NextResponse.json({ message: "Webhook not configured." }, { status: 503 });
  }

  const signature = (await headers()).get("stripe-signature");

  if (!signature) {
    return NextResponse.json({ message: "Missing signature." }, { status: 400 });
  }

  const body = await request.text();
  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(body, signature, stripeConfig.webhookSecret);
  } catch (error) {
    return NextResponse.json(
      { message: error instanceof Error ? error.message : "Invalid signature." },
      { status: 400 },
    );
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    const userId = session.metadata?.supabase_user_id;

    if (userId) {
      await upsertSubscriptionFromStripe({
        userId,
        customerId:
          typeof session.customer === "string" ? session.customer : session.customer?.id || "",
        subscriptionId:
          typeof session.subscription === "string"
            ? session.subscription
            : session.subscription?.id || "",
        status: session.status || "complete",
        priceId: "",
      });
    }
  }

  if (event.type === "customer.subscription.updated") {
    const subscription = event.data.object as Stripe.Subscription;
    const userId = subscription.metadata?.supabase_user_id;

    if (userId) {
      await upsertSubscriptionFromStripe({
        userId,
        customerId:
          typeof subscription.customer === "string"
            ? subscription.customer
            : subscription.customer.id,
        subscriptionId: subscription.id,
        status: subscription.status,
        priceId: subscription.items.data[0]?.price.id || "",
      });
    }
  }

  return NextResponse.json({ received: true });
}
