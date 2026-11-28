import type { Tenant } from "./types";

export const voltrek: Tenant = {
  id: "voltrek",
  name: "Voltrek",
  tagline: "Commuter gear for e-bikes",
  domains: ["hayat.localhost", "hayatroasters.example", "hayat-roasters-demo1.netlify.app"],
  logo: "/tenants/voltrek/logo.svg",
  locale: "en-US",
  currency: "USD",
  theme: {
    background: "#edf1fd",
    surface: "#ffffff",
    ink: "#0b1a4a",
    muted: "#4c5a85",
    primary: "#2346f0",
    onPrimary: "#ffffff",
    accent: "#ff4d5e",
    radius: "2px",
    fontBody: '"Helvetica Neue", Helvetica, Arial, sans-serif',
    fontDisplay: '"Arial Narrow", "Helvetica Neue", Arial, sans-serif',
  },
  hero: {
    layout: "centered",
    headline: "Built for the ride to work.",
    body: "Locks, lights and bags tested on daily e-bike commutes, with a two-year warranty on everything.",
    cta: "Browse commuter gear",
  },
  products: [
    { id: "lock", name: "Shackle Lock 14", description: "14 mm hardened steel, sold-secure rated.", price: 89 },
    { id: "light", name: "Beam Rear Light", description: "USB-C, brake-sensing, 40 hour runtime.", price: 34 },
    { id: "pannier", name: "Rack Pannier 20L", description: "Waterproof roll-top, fits a 15 inch laptop.", price: 119 },
  ],
  contactEmail: "support@voltrek.example",
};
