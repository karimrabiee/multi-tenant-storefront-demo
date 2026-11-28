import type { Tenant } from "./types";

export const hayat: Tenant = {
  id: "hayat",
  name: "Hayat Roasters",
  tagline: "Specialty coffee, roasted to order",
  domains: ["hayat.localhost", "hayatroasters.example", "hayat-roasters-demo1.netlify.app"],
  logo: "/tenants/hayat/logo.svg",
  locale: "en-EG",
  currency: "EGP",
  theme: {
    background: "#f2f5f1",
    surface: "#ffffff",
    ink: "#13281f",
    muted: "#5b6b62",
    primary: "#1d5a43",
    onPrimary: "#ffffff",
    accent: "#e2a72e",
    radius: "14px",
    fontBody: '"Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif',
    fontDisplay: '"Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif',
  },
  hero: {
    layout: "split",
    headline: "Coffee roasted this week and shipped this week.",
    body: "Single-origin beans from small farms, roasted in 2 kg batches and packed the day they leave the roaster.",
    cta: "Shop this week's roast",
  },
  products: [
    { id: "guji", name: "Ethiopia Guji", description: "Blueberry, jasmine, light roast. 250 g.", price: 360 },
    { id: "huila", name: "Colombia Huila", description: "Red apple, caramel, medium roast. 250 g.", price: 320 },
    { id: "house", name: "House Espresso", description: "Dark chocolate, hazelnut. 500 g.", price: 540 },
  ],
  contactEmail: "hello@hayatroasters.example",
};
