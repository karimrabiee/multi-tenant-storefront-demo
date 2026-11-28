export interface Product {
  id: string;
  name: string;
  description: string;
  /** Price in the tenant currency's smallest whole unit. */ price: number;
}
export interface Tenant {
  id: string;
  name: string;
  tagline: string;
  /** Exact hostnames that should serve this tenant, normalized without a port or www prefix. */
  domains: string[];
  logo: string;
  description: string;
  locale: string;
  currency: string;
  theme: {
    background: string;
    surface: string;
    ink: string;
    muted: string;
    primary: string;
    onPrimary: string;
    accent: string;
    radius: string;
    fontBody: string;
    fontDisplay: string;
  };
  hero: { layout: "split" | "centered"; headline: string; body: string; cta: string };
  products: Product[];
  contactEmail: string;
}
