create extension if not exists "pgcrypto";

create table if not exists public.journal_entries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  created_at timestamptz not null default now(),
  theme text not null check (theme in ('night-anxiety', 'breakup-recovery')),
  feeling text not null,
  trigger text not null,
  intensity integer not null check (intensity between 1 and 5),
  reflection text not null,
  summary text not null,
  prompt text not null,
  closing_thought text not null,
  tags text[] not null default '{}'
);

create table if not exists public.subscriptions (
  user_id uuid primary key references auth.users (id) on delete cascade,
  stripe_customer_id text not null,
  stripe_subscription_id text not null,
  status text not null,
  price_id text not null,
  updated_at timestamptz not null default now()
);

alter table public.journal_entries enable row level security;
alter table public.subscriptions enable row level security;

create policy "users can read own journal entries"
  on public.journal_entries for select
  using (auth.uid() = user_id);

create policy "users can insert own journal entries"
  on public.journal_entries for insert
  with check (auth.uid() = user_id);

create policy "users can update own journal entries"
  on public.journal_entries for update
  using (auth.uid() = user_id);

create policy "users can read own subscriptions"
  on public.subscriptions for select
  using (auth.uid() = user_id);
