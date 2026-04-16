import { z } from "zod";

import { createSupabaseAdminClient, createSupabaseServerClient } from "@/lib/supabase/server";
import { JournalEntry } from "@/lib/types";

export const journalEntrySchema = z.object({
  id: z.string().uuid(),
  createdAt: z.string().datetime(),
  theme: z.enum(["night-anxiety", "breakup-recovery"]),
  feeling: z.string().min(1).max(60),
  trigger: z.string().min(1).max(120),
  intensity: z.number().int().min(1).max(5),
  reflection: z.string().min(12).max(4000),
  summary: z.string().min(12).max(1200),
  prompt: z.string().min(12).max(1200),
  closingThought: z.string().min(12).max(600),
  tags: z.array(z.string().min(1).max(40)).max(8),
});

export async function getJournalEntriesForCurrentUser() {
  const client = await createSupabaseServerClient();

  if (!client) {
    return [];
  }

  const {
    data: { user },
  } = await client.auth.getUser();

  if (!user) {
    return [];
  }

  const { data } = await client
    .from("journal_entries")
    .select(
      "id, created_at, theme, feeling, trigger, intensity, reflection, summary, prompt, closing_thought, tags",
    )
    .order("created_at", { ascending: false })
    .limit(20);

  return (data ?? []).map((entry) => ({
    id: entry.id,
    createdAt: entry.created_at,
    theme: entry.theme,
    feeling: entry.feeling,
    trigger: entry.trigger,
    intensity: entry.intensity,
    reflection: entry.reflection,
    summary: entry.summary,
    prompt: entry.prompt,
    closingThought: entry.closing_thought,
    tags: entry.tags ?? [],
  })) as JournalEntry[];
}

export async function saveJournalEntryForCurrentUser(entry: JournalEntry) {
  const client = await createSupabaseServerClient();

  if (!client) {
    return { ok: false as const, status: 503 };
  }

  const {
    data: { user },
  } = await client.auth.getUser();

  if (!user) {
    return { ok: false as const, status: 401 };
  }

  const parsed = journalEntrySchema.safeParse(entry);

  if (!parsed.success) {
    return { ok: false as const, status: 400, error: parsed.error.flatten() };
  }

  const { error } = await client.from("journal_entries").upsert({
    id: parsed.data.id,
    user_id: user.id,
    created_at: parsed.data.createdAt,
    theme: parsed.data.theme,
    feeling: parsed.data.feeling,
    trigger: parsed.data.trigger,
    intensity: parsed.data.intensity,
    reflection: parsed.data.reflection,
    summary: parsed.data.summary,
    prompt: parsed.data.prompt,
    closing_thought: parsed.data.closingThought,
    tags: parsed.data.tags,
  });

  if (error) {
    return { ok: false as const, status: 500, error: error.message };
  }

  return { ok: true as const, status: 200 };
}

export async function upsertSubscriptionFromStripe({
  userId,
  customerId,
  subscriptionId,
  status,
  priceId,
}: {
  userId: string;
  customerId: string;
  subscriptionId: string;
  status: string;
  priceId: string;
}) {
  const admin = createSupabaseAdminClient();

  if (!admin) {
    return;
  }

  await admin.from("subscriptions").upsert({
    user_id: userId,
    stripe_customer_id: customerId,
    stripe_subscription_id: subscriptionId,
    status,
    price_id: priceId,
  });
}
