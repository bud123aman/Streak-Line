# Streakline — Team Habit Tracker

A full-stack SaaS: marketing site → signup/login → daily habit check-ins with
computed streaks → Stripe-gated teams and leaderboard → billing management.

Built for the "Zero to Subscriber" brief: every piece (auth, core feature,
payments, gating, deployment) is wired end-to-end and backed by a real
database — nothing here is a static mockup.

## Stack

- **Framework:** Next.js 14 (App Router, TypeScript)
- **Auth:** NextAuth (credentials provider, bcrypt-hashed passwords, JWT sessions)
- **Database:** Prisma ORM — SQLite by default (zero config), swap to Postgres for production
- **Payments:** Stripe Checkout (subscriptions, test mode) + webhooks
- **Styling:** Tailwind CSS, custom design tokens (see `tailwind.config.ts`)
- **Testing:** Vitest, covering the streak calculation logic

## Local setup

```bash
npm install
cp .env.example .env
# Edit .env: at minimum set NEXTAUTH_SECRET (openssl rand -base64 32)

npx prisma migrate dev --name init
npm run dev
```

App runs at http://localhost:3000.

### Running tests

```bash
npm test
```

Covers `src/lib/streak.ts` — current streak, longest streak, timezone
boundary handling, and idempotency on duplicate check-ins.

## Setting up Stripe (test mode)

1. Create a Stripe account, stay in **test mode**.
2. Dashboard → Products → create a "Pro" product with a recurring monthly price.
   Copy the price ID into `STRIPE_PRICE_ID_PRO`.
3. Dashboard → Developers → API keys → copy the test secret key into `STRIPE_SECRET_KEY`.
4. For local webhook testing, install the [Stripe CLI](https://stripe.com/docs/stripe-cli) and run:
   ```bash
   stripe listen --forward-to localhost:3000/api/stripe/webhook
   ```
   This prints a webhook signing secret — put it in `STRIPE_WEBHOOK_SECRET`.
5. Trigger a test event to confirm the handler works:
   ```bash
   stripe trigger checkout.session.completed
   ```

Use Stripe's [test card numbers](https://stripe.com/docs/testing) (e.g. `4242 4242 4242 4242`, any future expiry, any CVC) to complete checkout.

## How the core logic works

### Streaks (`src/lib/streak.ts`)

- Check-in dates are stored as plain `YYYY-MM-DD` strings, computed from the
  **client's declared timezone** at the moment of check-in — not server UTC.
  This avoids the classic bug where a late-night check-in lands on the wrong
  calendar day.
- Streak length is **computed on every read** from the underlying check-in
  rows, never stored as a mutable counter. This means it can never drift out
  of sync with reality.
- Checking in twice on the same day is a no-op (enforced by a DB unique
  constraint + `upsert`), not a duplicate record or an error.

### Plan gating

- Free plan: up to 3 personal habits, no teams.
- Pro plan: unlimited habits, can create/join a team, sees the live leaderboard.
- **All gating is enforced server-side** in the API routes (`src/app/api/habits/route.ts`,
  `src/app/api/team/route.ts`) — the frontend hiding a button is just UX, not
  the actual security boundary.

### Stripe webhook (`src/app/api/stripe/webhook/route.ts`)

- Verifies the `stripe-signature` header against the raw request body before
  trusting anything in the payload.
- Idempotent: every processed event ID is recorded, so Stripe's automatic
  retries never double-apply a plan change.
- Handles `checkout.session.completed` (upgrade), `invoice.paid` /
  `invoice.payment_failed` (renewal/failure), and `customer.subscription.deleted`
  (downgrade on cancellation).

## Design system — "mission control" theme

The marketing landing page (`src/app/page.tsx`) uses a cinematic dark
space/terminal aesthetic, built from lightweight canvas/CSS/SVG rather than
Three.js/WebGL — visually equivalent for this use case, with a much smaller
performance footprint:

- `src/components/effects/Starfield.tsx` — canvas starfield with twinkling stars and periodic shooting stars
- `src/components/effects/NebulaField.tsx` — static nebula gradient blobs + mouse-follow glow (CSS custom properties, no re-renders)
- `src/components/effects/TerminalBoot.tsx` — typewriter boot sequence shown once per page load
- `src/components/effects/OrbitalCore.tsx` — rotating black-hole/planet hero visual (conic-gradient rings, no 3D library)
- `src/components/effects/CursorTrail.tsx` — trailing glow particles following the pointer (disabled on touch devices and `prefers-reduced-motion`)
- `src/components/effects/Reveal.tsx` / `StatCounter.tsx` — scroll-triggered fade-in and count-up animations (Framer Motion)

Fonts: Orbitron (display), Space Grotesk (body), JetBrains Mono (terminal/numeric).

All motion respects `prefers-reduced-motion: reduce`, and the cursor trail /
mouse-glow effects are skipped entirely on touch devices.

## Deploying to production

1. **Database:** provision a Postgres instance (Supabase, Neon, or Railway all
   work). Update `prisma/schema.prisma`'s datasource `provider` to `"postgresql"`,
   set `DATABASE_URL` to the connection string, then run `npx prisma migrate deploy`.
2. **Deploy the app:** push to GitHub, import into Vercel, set all `.env`
   variables in the Vercel project settings.
3. **Stripe webhook in production:** in the Stripe dashboard, add an endpoint
   pointing at `https://<your-domain>/api/stripe/webhook`, select the events
   listed above, and copy the *production* signing secret into
   `STRIPE_WEBHOOK_SECRET` on Vercel (this is different from your local CLI secret).
4. **NextAuth:** set `NEXTAUTH_URL` to your production URL and generate a
   fresh `NEXTAUTH_SECRET`.

## Project structure

```
src/
  app/
    page.tsx                 # Marketing/landing page
    (auth)/signup, login     # Auth pages
    dashboard/                # Habit list, check-ins, ledger UI
    team/                     # Team creation/join, leaderboard
    billing/                  # Upgrade + manage subscription
    api/
      auth/                   # NextAuth + signup routes
      habits/                 # Habit CRUD + check-in
      team/                   # Team create/join + leaderboard
      stripe/                 # Checkout, webhook, billing portal
  lib/
    streak.ts                # Core streak calculation (unit tested)
    auth.ts                  # NextAuth config
    stripe.ts                # Stripe client
    session.ts               # Server-side session + plan gating helpers
    db.ts                    # Prisma client singleton
  components/ui/             # Design-system primitives (Button, Card)
prisma/schema.prisma          # Data model
```
