import { describe, expect, it } from "vitest";
import { normalizeHost, resolveTenant } from "./resolve";
import { tenants } from "./index";

describe("normalizeHost", () => {
  it("lowercases, trims, and strips www and trailing dot", () => {
    expect(normalizeHost("  WWW.Voltrek.Example. ")).toBe("voltrek.example");
    expect(normalizeHost(new URL("http://hayat.localhost:5173").hostname)).toBe("hayat.localhost");
    expect(resolveTenant("hayat-roasters-demo.pages.dev")?.id).toBe("hayat");
    expect(resolveTenant("voltrek-gear-demo.pages.dev")?.id).toBe("voltrek");
  });
});

describe("resolveTenant", () => {
  it("matches each tenant by its domains", () => {
    expect(resolveTenant("hayat.localhost")?.id).toBe("hayat");
    expect(resolveTenant("voltrek.example")?.id).toBe("voltrek");
  });

  it("serves the primary demo store on local and Manus development preview hosts", () => {
    expect(resolveTenant("127.0.0.1")?.id).toBe("hayat");
    expect(resolveTenant("8328-i0fsspfp3mf8khdyr6lx3-97e9a730.sg1.manus.computer")?.id).toBe(
      "hayat",
    );
  });

  it("treats www and case variants as the same host", () => {
    expect(resolveTenant("WWW.HayatRoasters.example")?.id).toBe("hayat");
  });

  it("returns null for unknown hosts instead of guessing", () => {
    expect(resolveTenant("unknown.example")).toBeNull();
  });
});

describe("tenant registry", () => {
  it("has unique ids and no domain claimed by two tenants", () => {
    const ids = tenants.map((t) => t.id);
    const domains = tenants.flatMap((t) => t.domains);
    expect(new Set(ids).size).toBe(ids.length);
    expect(new Set(domains).size).toBe(domains.length);
  });
});
