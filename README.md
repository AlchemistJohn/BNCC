# BNCC Client Operations Platform

The in-development web application for **BNCC Inc Consulting**. It combines a public marketing entry point, a gated client onboarding portal, and a staff pipeline workspace.

## Current foundation

- Responsive public, client, and staff experiences
- Role-specific portal navigation shells
- Gated client lifecycle modeled as a tested state machine
- Compliance-safe default: agreement and waiting-period gates precede package payment
- PostgreSQL/Prisma domain schema for users, quotes, ledger entries, documents, agreements, messages, webhooks, and audit events
- Health-check endpoint at `/api/health`

## Project structure

The earlier static landing page remains in `index.html`, `styles.css`, and `script.js` as a design reference while the application is migrated.

## Run locally

Requires Node.js 20.9 or newer.

```bash
npm install
copy .env.example .env
npm run dev
```

Then open `http://localhost:3000`. Use `/portal` for the client preview and `/admin` for the staff preview.

## Validation

```bash
npm test
npm run typecheck
npm run build
```

## Payment workflow policy

The separate $100 consultation payment may be implemented independently. Package payment remains behind signed-agreement and waiting-period gates until BNCC's legal/compliance review approves a definitive sequence.

## Repository

[github.com/AlchemistJohn/BNCC](https://github.com/AlchemistJohn/BNCC)
