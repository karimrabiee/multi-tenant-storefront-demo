# Multi-tenant storefront demo

[![CI](https://github.com/karimrabiee/multi-tenant-storefront-demo/actions/workflows/ci.yml/badge.svg)](https://github.com/karimrabiee/multi-tenant-storefront-demo/actions/workflows/ci.yml)

One React + TypeScript codebase serves two distinct demo storefronts. Exact hostname matching selects the tenant; per-tenant configuration supplies the brand, copy, products, prices, currency and contact details.

| Live demo                                               | Tenant                    |
| ------------------------------------------------------- | ------------------------- |
| [Hayat Roasters](https://hayat-roasters-demo.pages.dev) | Specialty coffee          |
| [Voltrek](https://voltrek-gear-demo.pages.dev)          | E-bike commuter equipment |

## Run locally

Use Node 20 and npm. Run `npm ci`, then `npm run dev`. Open `http://hayat.localhost:5173` or `http://voltrek.localhost:5173`. For an ordinary `localhost` origin, development only supports `http://localhost:5173/?tenant=voltrek` or `?tenant=hayat`.

## Tenant resolution

`src/main.tsx` reads `window.location.hostname`. `src/tenants/resolve.ts` lowercases, trims, removes one leading `www.` and a trailing dot, then compares the complete hostname to the explicit tenant domain list. URL ports are not part of `window.location.hostname`. The development-only `?tenant=` override is ignored in production. Unknown hosts display “No store is set up”; no default or wildcard tenant is used. `src/theme.ts` applies each tenant's tokens, title, icon and description before React renders.

## Add a store

Create a configuration module in `src/tenants/`, add it to `src/tenants/index.ts`, provide a local logo under `public/tenants/<id>/`, and add exact domains. Add unique ALB priorities and hostnames to your private Terraform variables. Run the test suite, including tenant uniqueness and contrast tests. See [docs/add-a-domain.md](docs/add-a-domain.md).

## AWS routing example

`infra/` contains a Terraform skeleton for an ALB HTTP-to-HTTPS redirect, SNI listener certificates, exact host rules, a shared target group, security groups, and optional Route 53 aliases. It is not a production deployment: it does not create a VPC, EC2 instances, certificates, or SSM configuration. Do not apply without supplying and reviewing real environment-specific values. ACM DNS validation and a listener certificate for each customer-owned domain are described in the domain guide.

## Scope and limits

This is a static proof of concept, not a full e-commerce application. Product copy and prices are illustrative demo content; there is no API, cart, checkout, customer account, payment, inventory, order management, or server-side tenant isolation. Hostname resolution changes presentation only and is not an authorization boundary. Demo contact addresses use example domains. The included hero film is a five-second, silent, generated brand concept, not product footage or a performance claim.

## Quality commands

`npm run lint`, `npm run format:check`, `npm run typecheck`, `npm test`, and `npm run build`. Terraform checks run in CI when Terraform is available locally: `terraform fmt -check -recursive`, `terraform init -backend=false`, and `terraform validate` from `infra/`.
