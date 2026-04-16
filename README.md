# AI Mind Nest

AI Mind Nest is a Next.js MVP for a US-focused emotional wellness site. It is positioned as guided emotional support and self-reflection, not therapy, medical advice, or crisis care.

## What is included

- A warm editorial landing page focused on trust and clarity
- Two theme landing pages: `Night Anxiety` and `Breakup Recovery`
- A guided check-in app with safety interruption logic
- A local private journal history for saved reflections
- Pricing, safety, blog, sitemap, and robots support
- Test coverage for safety classification and guided session generation

## Tech stack

- Next.js App Router
- TypeScript
- Tailwind CSS v4
- Vitest
- Local browser storage for the MVP save flow

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Verification

```bash
npm test
npm run lint
npm run build
```

## Environment variables

See `.env.example` for the planned production integrations:

- `OPENAI_API_KEY`
- `OPENAI_BASE_URL`
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `STRIPE_SECRET_KEY`
- `STRIPE_WEBHOOK_SECRET`
- `STRIPE_PREMIUM_PRICE_ID`

## Supabase setup

Run the SQL in `supabase/schema.sql` to create:

- `journal_entries`
- `subscriptions`
- row level security policies

## Integration status

- Anonymous users still save to local browser storage.
- Signed-in users can sync journal entries to Supabase.
- Stripe checkout is wired through `/api/stripe/checkout`.
- The guided-session API can use an OpenAI-compatible relay when `OPENAI_BASE_URL` and `OPENAI_API_KEY` are configured. Otherwise it falls back to the local guidance engine.
