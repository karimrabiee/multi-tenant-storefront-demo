import type { Tenant } from "./types";
export const hayat: Tenant = {
  id: "hayat",
  name: "Hayat Roasters",
  tagline: "Specialty coffee, roasted to order",
  domains: ["hayat.localhost", "hayatroasters.example", "hayat-roasters-demo.pages.dev"],
  logo: "/tenants/hayat/logo.svg",
  description:
    "Discover small-batch specialty coffee from Hayat Roasters. Explore origin-led coffees, thoughtfully roasted and packed with care.",
  locale: "en-EG",
  currency: "EGP",
  theme: {
    background: "#f3f0e5",
    surface: "#fffdf8",
    ink: "#173728",
    muted: "#4c5a50",
    primary: "#23573f",
    onPrimary: "#ffffff",
    accent: "#d99b32",
    radius: "16px",
    fontBody: '"Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif',
    fontDisplay: '"Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif',
  },
  hero: {
    layout: "split",
    headline: "Thoughtfully selected coffee, with a clear sense of origin.",
    body: "Explore coffee from distinct growing regions, with tasting notes and roast styles to guide your next cup.",
    cta: "Shop this week's roast",
  },
  products: [
    {
      id: "guji",
      name: "Ethiopia Guji",
      description: "Blueberry, jasmine, light roast. 250 g.",
      price: 360,
    },
    {
      id: "huila",
      name: "Colombia Huila",
      description: "Red apple, caramel, medium roast. 250 g.",
      price: 320,
    },
    {
      id: "house",
      name: "House Espresso",
      description: "Dark chocolate, hazelnut. 500 g.",
      price: 540,
    },
  ],
  contactEmail: "hello@hayatroasters.example",
};
