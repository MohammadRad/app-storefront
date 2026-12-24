# App Storefront

A Next.js and React storefront prototype that demonstrates creating a Stripe Checkout session from a server-side API route.

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Configure `STRIPE_SECRET_KEY`, `STRIPE_PRICE_ID` and `NEXT_PUBLIC_DOMAIN` using Stripe **test-mode** values. Keep the secret key on the server and never commit real credentials.

Open http://localhost:3000. Validate the build with `npm run build`.

## Scope

The prototype includes a simple purchase page, a checkout session route, and success/cancel pages. The success-page redirect alone does not establish that a payment succeeded. Before accepting real payments, add verified webhook processing, order storage, dependency review and integration tests.

MIT license.
