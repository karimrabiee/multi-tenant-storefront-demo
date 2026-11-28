import { describe, expect, it } from "vitest";
import { tenants } from "./index";
import { normalizeHost, resolveTenant } from "./resolve";

function luminance(hex: string): number {
  const rgb = hex
    .slice(1)
    .match(/.{2}/g)!
    .map((value) => parseInt(value, 16) / 255)
    .map((value) => (value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4));
  return 0.2126 * rgb[0]! + 0.7152 * rgb[1]! + 0.0722 * rgb[2]!;
}
function contrast(foreground: string, background: string): number {
  const [light, dark] = [luminance(foreground), luminance(background)].sort((a, b) => b - a);
  return (light + 0.05) / (dark + 0.05);
}

describe("hostname matching", () => {
  it("normalizes casing, whitespace, www and a trailing dot", () =>
    expect(normalizeHost(" WWW.Voltrek.Example. ")).toBe("voltrek.example"));
  it("does not include a port in the hostname", () =>
    expect(resolveTenant(new URL("http://hayat.localhost:5173").hostname)?.id).toBe("hayat"));
  it("matches configured domains exactly", () => {
    expect(resolveTenant("hayat-roasters-demo.pages.dev")?.id).toBe("hayat");
    expect(resolveTenant("voltrek-gear-demo.pages.dev")?.id).toBe("voltrek");
  });
  it("returns null for unknown hosts", () => expect(resolveTenant("unknown.pages.dev")).toBeNull());
});
describe("tenant registry", () => {
  it("has unique tenant ids and domains", () => {
    const ids = tenants.map((t) => t.id);
    const domains = tenants.flatMap((t) => t.domains);
    expect(new Set(ids).size).toBe(ids.length);
    expect(new Set(domains).size).toBe(domains.length);
  });
  it("provides required fields on every tenant", () =>
    tenants.forEach((t) => {
      expect(t.name).toBeTruthy();
      expect(t.description.length).toBeGreaterThan(40);
      expect(t.domains.length).toBeGreaterThan(0);
      expect(t.products.length).toBeGreaterThan(0);
      expect(t.contactEmail).toContain("@");
    }));
  it("references logo files that exist under public", async () => {
    const fs = await import("node:fs");
    const path = await import("node:path");
    tenants.forEach((t) =>
      expect(fs.existsSync(path.resolve("public", t.logo.slice(1)))).toBe(true),
    );
  });
  it("meets 4.5:1 text contrast for theme text pairs", () =>
    tenants.forEach((t) => {
      expect(contrast(t.theme.ink, t.theme.background)).toBeGreaterThanOrEqual(4.5);
      expect(contrast(t.theme.muted, t.theme.background)).toBeGreaterThanOrEqual(4.5);
      expect(contrast(t.theme.muted, t.theme.surface)).toBeGreaterThanOrEqual(4.5);
      expect(contrast(t.theme.ink, t.theme.surface)).toBeGreaterThanOrEqual(4.5);
      expect(contrast(t.theme.onPrimary, t.theme.primary)).toBeGreaterThanOrEqual(4.5);
      expect(contrast(t.theme.primary, t.theme.surface)).toBeGreaterThanOrEqual(4.5);
      expect(contrast("#ffffff", t.theme.ink)).toBeGreaterThanOrEqual(4.5);
      expect(contrast("#e0e8e1", t.theme.ink)).toBeGreaterThanOrEqual(4.5);
      expect(contrast("#ffffff", "#12275e")).toBeGreaterThanOrEqual(4.5);
      expect(contrast("#ffffff", "#315d45")).toBeGreaterThanOrEqual(4.5);
      if (t.id === "voltrek")
        expect(contrast("#091a48", t.theme.accent)).toBeGreaterThanOrEqual(4.5);
      if (t.id === "hayat") expect(contrast("#fff2d5", "#8a572d")).toBeGreaterThanOrEqual(4.5);
    }));
});
