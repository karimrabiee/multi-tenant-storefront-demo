# Delivery checklist

## 1. Tenant routing, metadata and security headers — complete

- [x] Add `hayat-roasters-demo.pages.dev` to Hayat and `voltrek-gear-demo.pages.dev` to Voltrek while preserving the existing localhost and example domains. Keep exact tenant matching, with no `*.pages.dev` wildcard and no default tenant; unknown hosts retain the “No store is set up” screen. Development-only preview host support must not weaken production matching.
- [x] Add `public/_headers` with `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy` and a Content-Security-Policy. Apply tenant-specific meta description, Open Graph title/description, document title and favicon.

## 2. Brand experience, motion and accessibility implementation — complete

- [x] Keep Hayat and Voltrek clearly different in color, type, radius and hero layout. Improve spacing, type scale and hierarchy; avoid generic template looks, gradient washes, emoji and decorative effects.
- [x] Give each product a brand-fit inline SVG illustration or color block; use no external images. Add a skip-to-content link, visible focus states, proper landmarks and heading order, and `prefers-reduced-motion` support for motion.
- [x] Check WCAG AA contrast (4.5:1 for body text, 3:1 for large text) for every text/background pair in both themes and fix failing tokens. Automated theme contrast tests are included; this is not a complete manual WCAG audit.
- [x] Keep copy plain, specific and sentence case; avoid “seamless,” “elevate,” “unlock” and “revolutionize.”

## 3. Responsive and browser verification — partially complete

- [ ] Verify both stores at exactly 375, 768 and 1280 px, confirm no horizontal scrolling, and retain screenshots of the checks. The preview was inspected at mobile and desktop sizes, but a complete screenshot matrix at all requested widths was not captured.
- [x] Verify that the storefront loads in the Manus preview, that the local silent hero film starts automatically while retaining controls, and that no runtime errors were reported in the inspected browser console. The playback check reported `paused: false`, `readyState: 4`, and advancing time.
- [x] Run sequential axe-core checks for both tenant renders in the test suite. The jsdom check excludes axe's color-contrast rule because Canvas is unavailable; contrast is covered by deterministic token tests. No Lighthouse score or full manual WCAG score is claimed.
- [ ] Verify the deployed CSP headers and browser CSP behavior on the public Cloudflare domains; no public deployment was made. Unknown-host resolution is covered by hostname tests and described in the UI, but was not separately exercised on a public production hostname.

## 4. Code quality and automated tests — complete

- [x] Use strict TypeScript with no `any`. Add ESLint (`typescript-eslint`, `react-hooks`) and Prettier with `lint` and `format` scripts.
- [x] Test hostname normalization (case, `www`, trailing dot; port is never included), null for unknown hosts, unique tenant IDs/domains, required tenant fields, logo-file existence under `/public`, WCAG contrast for each tenant token pair, and a basic Home render.
- [x] Pin Node 20 via `.nvmrc` and package `engines`; keep `package-lock.json` committed. Use npm only.
- [x] On Node 20.19.0 / npm 10.8.2, `npm ci`, `npm audit --audit-level=moderate`, `npm run lint`, `npm run format:check`, `npm run typecheck`, `npm test` and `npm run build` passed; 16 tests passed and the audit reported zero vulnerabilities.

## 5. Terraform review only — complete

- [x] Do not apply infrastructure or create AWS resources. Terraform 1.10.0 passed `terraform fmt -check -recursive`, `terraform init -backend=false` and `terraform validate`.
- [x] Review the AWS provider 5.x skeleton, including security-group rules, listener host-header values and priorities, target-group settings and lifecycle blocks. Keep the provider lockfile committed and included in the delivery ZIP.
- [x] Document one ACM certificate per customer-owned domain as the default, DNS validation and SNI through `aws_lb_listener_certificate`.

## 6. Documentation and CI configuration — complete

- [x] README includes live demo links, a GitHub Actions badge, run instructions, tenant-detection behavior, store onboarding and honest scope/limits. Add `docs/architecture.md` with the visitor → DNS → ALB host rules → shared target group → app → tenant config flow; add `docs/add-a-domain.md` with configuration, ACM/DNS validation, ALB, Route 53 alias or external CNAME, and testing steps. Include an MIT license and appropriate `.gitignore`.
- [x] Preserve `.github/workflows/ci.yml`; frontend CI runs `npm ci`, lint, format-check, typecheck, tests and build. Terraform CI runs format-check, init with `-backend=false` and validate.
- [ ] Apply this checkpoint to `karimrabiee/multi-tenant-storefront-demo` and rerun its GitHub Actions workflow. That GitHub repository is not the configured `origin`; changes were saved to the Manus-managed project repository instead. Run #8's overlapping axe scan failure was fixed; details for run #7 were not available for diagnosis.

## 7. Delivery and release boundary — complete / pending publication

- [x] Deliver an integrity-checked ZIP excluding `.git`, `node_modules`, `dist` and `infra/.terraform/`; include the delivery report, local video and poster, and Terraform provider lockfile. Do not include unrelated personal/session material.
- [x] Record the static Webdev build command as `npm ci && npm run build` with output directory `dist`.
- [ ] Publish to the public Cloudflare Pages domains and verify the live result only if separately authorized. No public deployment or live CSP verification has been performed.
