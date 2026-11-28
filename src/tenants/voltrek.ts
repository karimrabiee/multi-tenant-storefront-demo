import type { Tenant } from "./types";
export const voltrek: Tenant = {
  id: "voltrek",
  name: "Voltrek",
  tagline: "Commuter gear for e-bikes",
  domains: ["voltrek.localhost", "voltrek.example", "voltrek-gear-demo.pages.dev"],
  logo: "/tenants/voltrek/logo.svg",
  description:
    "Explore Voltrek commuter essentials for e-bike rides: durable locks, reliable lights and practical bags selected for everyday use.",
  locale: "en-US",
  currency: "USD",
  theme: {
    background: "#edf1fd",
    surface: "#ffffff",
    ink: "#0b1a4a",
    muted: "#40507a",
    primary: "#2346f0",
    onPrimary: "#ffffff",
    accent: "#ff6258",
    radius: "2px",
    fontBody: '"Helvetica Neue", Helvetica, Arial, sans-serif',
    fontDisplay: '"Arial Narrow", "Helvetica Neue", Arial, sans-serif',
  },
  hero: {
    layout: "centered",
    headline: "Built for the ride to work.",
    body: "A focused selection of locks, lights and bags for everyday e-bike commutes.",
    cta: "Browse commuter gear",
  },
  products: [
    {
      id: "lock",
      name: "Shackle Lock 14",
      description: "A shackle-style lock for a practical commuter kit.",
      price: 89,
    },
    {
      id: "light",
      name: "Beam Rear Light",
      description: "A rear light for added visibility on everyday rides.",
      price: 34,
    },
    {
      id: "pannier",
      name: "Rack Pannier 20L",
      description: "A roll-top bike bag for carrying daily essentials.",
      price: 119,
    },
  ],
  contactEmail: "support@voltrek.example",
};
