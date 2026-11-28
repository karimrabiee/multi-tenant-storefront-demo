// @vitest-environment jsdom
import { cleanup, render } from "@testing-library/react";
import axe from "axe-core";
import { describe, expect, it } from "vitest";
import App from "../App";
import { tenants } from "../tenants";

describe("tenant accessibility scan", () => {
  it("reports no serious or critical axe violations for every tenant", async () => {
    document.documentElement.lang = "en";
    Object.defineProperty(HTMLCanvasElement.prototype, "getContext", {
      configurable: true,
      value: () => null,
    });
    for (const tenant of tenants) {
      const { container } = render(<App tenant={tenant} hostname={tenant.domains[0]!} />);
      const result = await axe.run(container, {
        runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"] },
        rules: { "color-contrast": { enabled: false } },
      });
      expect(
        result.violations.filter(
          (issue) => issue.impact === "serious" || issue.impact === "critical",
        ),
        `Accessibility violations for ${tenant.name}`,
      ).toEqual([]);
      cleanup();
    }
  }, 15_000);
});
