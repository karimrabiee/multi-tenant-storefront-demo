# Multi-tenant storefront demo

One React + TypeScript codebase serving two differently branded stores. The store is chosen from the domain the visitor used. A small Terraform module shows how the same idea is routed on AWS (ALB with host-based rules).

| Domain | Store | What changes |
| --- | --- | --- |
| `hayat.localhost` | Hayat Roasters | Colors, serif type, logo, split hero, EGP prices |
| `voltrek.localhost` | Voltrek | Colors, sans type, square corners, centered hero, USD prices |

## Run it

```bash
npm install
npm run dev
```

Open <http://hayat.localhost:5173> and <http://voltrek.localhost:5173>. Chrome and Firefox resolve `*.localhost` to your machine, so no hosts-file edit is needed. In dev only, `http://localhost:5173/?tenant=voltrek` also works.

```bash
npm run typecheck   # TypeScript
npm test            # tenant resolution tests
npm run build       # static files in dist/
```

## How tenant detection works

1. `src/main.tsx` reads `window.location.hostname`.
2. `src/tenants/resolve.ts` lowercases it, drops `www.`, and looks it up in each tenant's `domains` list.
3. `src/theme.ts` writes the tenant's colors, fonts and radius to CSS variables, and sets the tab title and icon, before React renders.
4. Components read only from the tenant object, so none of them contain store-specific code.

An unknown hostname gets a clear "no store is set up" page. There is deliberately no default tenant, so one customer's branding can never appear on another customer's domain.

## Add a third store

1. Copy `src/tenants/hayat.ts` to `src/tenants/<name>.ts` and edit the values.
2. Add the logo to `public/tenants/<name>/logo.svg`.
3. Add the config to the array in `src/tenants/index.ts`.
4. Add the domain to the `tenants` variable in `infra/` (next section), plus a certificate and a DNS record.
5. Build and deploy. `npm test` fails if two tenants claim the same domain.

## AWS routing (`infra/`)

- **ALB** with an HTTP to HTTPS redirect and an HTTPS listener using ACM certificates (SNI picks the right one per domain).
- **Host-based rules**, one per tenant, forwarding to a shared target group with health checks. Hostnames that match no rule get a 404 from the ALB.
- **Security groups**: the ALB accepts 80/443 from the internet and may only talk to the app group. The app group accepts traffic only from the ALB. There is no SSH rule; use SSM Session Manager.
- **Route 53 alias records** are optional via `dns_records`. Domains hosted elsewhere get a CNAME to `alb_dns_name`.

```bash
cd infra
cp terraform.tfvars.example terraform.tfvars   # fill in your VPC, subnets, certificate
terraform init
terraform plan
```

Status: the frontend is typechecked, tested and built. The Terraform is a skeleton written against AWS provider 5.x; run `terraform fmt` and `terraform validate` (the CI workflow does both) before applying. It does not create the VPC, EC2 instances, ACM certificates or SSM setup.

## Scope and limits

- The ALB/DNS/certificate work is per-domain: each customer domain needs a certificate that covers it and a DNS record pointing at the ALB.
- Hostname detection decides branding only. Any real customer data must be separated server-side by tenant id; the browser can't be trusted to do that.
- Prices and products here are static demo data. A real store would load them from an API.
