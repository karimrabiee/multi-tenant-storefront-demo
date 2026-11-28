import { tenants } from "./index";
import type { Tenant } from "./types";

/** Lowercase, drop a trailing dot and a leading "www." so variants match one entry. */
export function normalizeHost(hostname: string): string {
  return hostname
    .trim()
    .toLowerCase()
    .replace(/\.$/, "")
    .replace(/^www\./, "");
}

/**
 * Pick the tenant for a hostname. Returns null for unknown hosts on purpose:
 * silently falling back to a default store could show one customer's
 * branding on another customer's domain.
 */
export function resolveTenant(
  hostname: string,
  registry: readonly Tenant[] = tenants,
): Tenant | null {
  const host = normalizeHost(hostname);
  // Manus's temporary preview host is not a tenant domain. In development only,
  // render the primary demo storefront there; production remains exact-match only.
  if (
    import.meta.env.DEV &&
    (host.endsWith(".manus.computer") || host === "127.0.0.1" || host === "localhost")
  ) {
    return registry.find((tenant) => tenant.id === "hayat") ?? null;
  }
  return registry.find((t) => t.domains.includes(host)) ?? null;
}

/**
 * Local-only helper: http://localhost:5173/?tenant=voltrek
 * Ignored in production builds so a visitor can't switch stores by URL.
 */
export function resolveDevOverride(search: string): Tenant | null {
  if (!import.meta.env.DEV) return null;
  const id = new URLSearchParams(search).get("tenant");
  return tenants.find((t) => t.id === id) ?? null;
}
