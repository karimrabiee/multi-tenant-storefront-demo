# Implementation plan

## Purpose and scope

Polish the supplied `multi-tenant-storefront-demo` as a static Vite, React and TypeScript proof of concept. The hostname selects a precisely configured tenant; each tenant's configuration supplies its visual identity and sample copy. This remains a starter, not a functioning commerce system. Do not provision AWS, add secrets, analytics, trackers, remote fonts, CDNs, external images, a UI framework, router, state library, backend, cart or checkout.

## Implementation decisions

- Preserve Vite/React/TypeScript and use npm only. Pin Node 20 in `.nvmrc` and package engines; keep `package-lock.json` checked in.
- Preserve exact hostname matching after normalization (lowercase, trim, remove one `www.` and trailing dot; port is not part of hostname), with no wildcard or default tenant. Keep the `?tenant=` switch restricted to development.
- Add per-tenant descriptions and theme metadata; change title, favicon, meta description and Open Graph title/description. Retain accurate sample data.
- Keep assets local. Reuse supplied SVG logos, draw simple inline product illustrations, and include one short silent brand film. Add only subtle, purpose-led UI motion and respect `prefers-reduced-motion`.
- Add ESLint with typescript-eslint/react-hooks, Prettier and CI checks for lint, formatting, typecheck, Vitest and build. Test host resolution, tenant integrity, required fields, logo paths and theme contrast, plus a basic Home render.
- Review the existing Terraform against AWS provider 5.x and validate only if Terraform is available. Never run `apply` or create AWS resources.
- Document architecture, domain onboarding, honest scope/limits, certificates and SNI; add MIT license, route manifest and static-host security headers. Deliver a clean ZIP and a report.

## Design system

Reuse the two existing brand directions rather than imposing a shared template. Hayat Roasters uses an editorial specialty-coffee palette of forest green, warm cream and amber, system serif type, a split hero and softer corners. Voltrek uses an urban mobility palette of navy, electric blue and coral, system sans type, square corners and a centered high-contrast hero.

Core principles: unmistakable tenant identity; readable, accessible content; accurate demo claims; local assets and restrained decoration. Hayat's colors signal craft and origin; Voltrek's colors signal dependable city movement. Check body-text contrast to at least 4.5:1 and large text to at least 3:1. Use asymmetric editorial composition for Hayat and precise geometric composition for Voltrek, then adapt both at mobile, tablet and desktop widths.

Signature elements are product-specific vector artwork, distinct tenant geometry and considered pricing details. Interactions use direct anchors and visible focus states. Motion is limited to brief entrance and hover transitions, without parallax; reduced-motion preferences suppress it. Use platform system serif/sans stacks and do not load network fonts. Reuse the supplied logos. Voice is plain, specific and sentence case, for example: “Coffee roasted this week and shipped this week.” and “Built for the ride to work.”

## Project structure

`src/` contains the app, tenant resolution/configuration, components, themes, styles and tests. `public/` contains local logos, the video, security headers and route manifest. `infra/` is the reviewed-but-unapplied ALB/DNS/security skeleton. `.github/workflows/` runs frontend and Terraform CI. `docs/` contains architecture and domain onboarding. Root documentation includes README, plan, TODO, package files, license and the original `what i need.txt`.

## Delivery workflow

Restore project files into the managed project, implement and validate the requested outcomes, inspect the real preview at target widths, and build a ZIP without `.git`, `node_modules` or `dist`. Report command results and limits. Do not publish publicly or apply infrastructure.
