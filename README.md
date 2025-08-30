# Generated App

## Setup

- npm ci
- Copy .env.example to .env and set values
- npm run dev

## Scripts
- type-check, test, build, start

## Observability
- SENTRY_DSN optional; request IDs via X-Request-ID

## Security
- Security headers enforced in next.config.js

## Data
- Prisma schema under prisma/; run `npx prisma generate`
