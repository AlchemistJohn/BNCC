# BNCC Client Operations Platform

The in-development web application for **BNCC Inc Consulting**. It combines a public marketing entry point, a gated client onboarding portal, and a staff pipeline workspace.

## Marketing launch

Production builds include only routes and layouts ending in `.public.tsx`. The homepage offers consultation preparation tips and accepts no submissions. Keep booking closed until a destination is confirmed. The portal, staff tools, authentication and all API handlers remain local to `npm run dev`. Do not expose the development server publicly.

## Current foundation

- Responsive public, client, and staff experiences
- Role-specific portal navigation shells
- Gated client lifecycle modeled as a tested state machine
- Compliance-safe default: disclosure acknowledgment, agreement, and waiting-period gates precede package payment
- PostgreSQL persistence with real user accounts and revocable, database-backed sessions
- Private S3-compatible document storage with five-minute presigned upload URLs
- Server-only adapters for Cal.com, BoldSign, Resend, Twilio, Stripe Identity, a credit-report vendor, and Stripe Checkout
- Health-check endpoint at `/api/health`
- PostgreSQL-synchronized demonstration workflows with a browser fallback

## Project structure

The earlier static landing page remains in `index.html`, `styles.css`, and `script.js` as a design reference while the application is migrated.

## Run locally

Requires Node.js 20.9 or newer.

```bash
npm install
copy .env.example .env
npm run infra:up
npm run db:push
npm run storage:init
npm run dev
```

Then open `http://localhost:3000`. Use `/portal` for the client preview and `/admin` for the staff preview.

## Local demonstration behavior

The current build remains usable without production vendor credentials. Docker Compose supplies an isolated PostgreSQL database on port `5433` and private MinIO storage on ports `9000`/`9001`. Demo workflow state synchronizes to PostgreSQL and falls back to browser storage if the database is temporarily unavailable. The admin workspace includes a **Reset demo** action.

Real registration and sign-in are available at `/register` and `/sign-in`. Authenticated users can request private upload URLs through `/api/files/presign`. Vendor adapters are deny-by-default until sandbox credentials are supplied. `/api/integrations/status` reports readiness without exposing secrets.

## Validation

```bash
npm test
npm run typecheck
npm run build
```

## Payment workflow policy

The only payment adapter is for an explicitly approved standalone consultation. It remains disabled until test credentials, a Stripe Price ID, and `PAYMENTS_ENABLED=true` are supplied. Consumer credit-repair package payments remain blocked, and BNPL stays disabled pending legal and provider approval.

## Repository

[github.com/AlchemistJohn/BNCC](https://github.com/AlchemistJohn/BNCC)
