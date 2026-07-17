# BILLINGBUILDERTEST_14

Monorepo foundation for BillingBuilder: a no-code configuration tool that produces embeddable
billing pages backed by Razorpay.

## Layout

```
apps/
  admin-dashboard/   Express shell for the Admin Config Dashboard (admin-auth gated)
  billing-page/      Express shell for the embeddable Billing Page (end-user JWT gated)
packages/
  db/                Feature/Tier/Subscription/UsageEvent schemas, SQL migrations, migration runner
  auth/              End-user auth-JWT validation utility, shared by apps/billing-page
  razorpay-client/   Razorpay SDK client wrapper/config (credential wiring only)
```

This story scaffolds the repo, data layer, and app shells only. Wizard steps, billing/subscription
business logic, and Razorpay API calls are out of scope until later stories.

## Getting started

```bash
npm install
cp .env.example .env   # fill in DATABASE_URL, AUTH_JWT_SECRET, ADMIN_AUTH_TOKEN, Razorpay keys
npm run build
npm run migrate         # applies packages/db/migrations against DATABASE_URL
```

Run an app shell:

```bash
npm run start --workspace apps/admin-dashboard   # http://localhost:4001/admin/placeholder
npm run start --workspace apps/billing-page      # http://localhost:4002/billing/placeholder
```

Run tests:

```bash
npm test
```
