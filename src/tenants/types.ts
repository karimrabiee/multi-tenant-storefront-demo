export interface Product {
  id: string;
  name: string;
  description: string;
  /** Price in the smallest whole unit of the tenant's currency (e.g. 320 = EGP 320). */
  price: number;
}

export interface Tenant {
  /** Stable identifier. Use it as the key for backend data, never the hostname. */
  id: string;
  name: string;
  tagline: string;
  /** Every hostname that should serve this tenant (lowercase, no port, no "www."). */
  domains: string[];
  logo: string;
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
  hero: {
    layout: "split" | "centered";
    headline: string;
    body: string;
    cta: string;
  };
  products: Product[];
  contactEmail: string;
}
