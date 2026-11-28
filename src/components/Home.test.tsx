// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Home } from "./Home";
import { hayat } from "../tenants/hayat";

describe("Home", () => {
  it("renders its brand headline, product list and local artwork", () => {
    render(<Home tenant={hayat} />);
    expect(screen.getByRole("heading", { level: 1, name: hayat.hero.headline })).toBeTruthy();
    expect(screen.getByRole("heading", { name: "Ethiopia Guji" })).toBeTruthy();
    expect(document.querySelectorAll("svg.product-art")).toHaveLength(3);
  });
});
