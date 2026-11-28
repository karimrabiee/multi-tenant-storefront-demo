import type { Tenant } from "./tenants/types";

/** Writes the tenant's tokens to CSS variables and updates the tab title and icon. */
export function applyTheme(tenant: Tenant): void {
  const root = document.documentElement;
  const t = tenant.theme;
  const vars: Record<string, string> = {
    "--bg": t.background,
    "--surface": t.surface,
    "--ink": t.ink,
    "--muted": t.muted,
    "--primary": t.primary,
    "--on-primary": t.onPrimary,
    "--accent": t.accent,
    "--radius": t.radius,
    "--font-body": t.fontBody,
    "--font-display": t.fontDisplay,
  };
  for (const [key, value] of Object.entries(vars)) root.style.setProperty(key, value);

  document.title = `${tenant.name} | ${tenant.tagline}`;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", t.primary);
  document.querySelector<HTMLLinkElement>('link[rel="icon"]')?.setAttribute("href", tenant.logo);
}
