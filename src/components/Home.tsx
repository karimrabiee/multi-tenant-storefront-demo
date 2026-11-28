import type { Tenant } from "../tenants/types";

function formatPrice(tenant: Tenant, amount: number): string {
  return new Intl.NumberFormat(tenant.locale, {
    style: "currency",
    currency: tenant.currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function Home({ tenant }: { tenant: Tenant }) {
  const { hero, products } = tenant;
  const featured = products[0];

  return (
    <>
      <section className={`hero hero-${hero.layout}`}>
        <div className="container hero-grid">
          <div className="hero-copy">
            <h1>{hero.headline}</h1>
            <p>{hero.body}</p>
            <a className="button" href="#shop">
              {hero.cta}
            </a>
          </div>
          {hero.layout === "split" && featured && (
            <aside className="featured" aria-label="Featured product">
              <img src={tenant.logo} alt="" width={72} height={72} />
              <h2>{featured.name}</h2>
              <p>{featured.description}</p>
              <p className="price">{formatPrice(tenant, featured.price)}</p>
            </aside>
          )}
        </div>
      </section>

      <section className="container shop" id="shop" aria-labelledby="shop-title">
        <h2 id="shop-title">Shop</h2>
        <ul className="product-grid">
          {products.map((p) => (
            <li key={p.id} className="product">
              <h3>{p.name}</h3>
              <p>{p.description}</p>
              <p className="price">{formatPrice(tenant, p.price)}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
