import type { CSSProperties, ReactNode } from "react";
import type { Tenant } from "../tenants/types";

function formatPrice(tenant: Tenant, amount: number): string {
  return new Intl.NumberFormat(tenant.locale, {
    style: "currency",
    currency: tenant.currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

function ProductArtwork({ id, tenantId }: { id: string; tenantId: string }) {
  const hayat = tenantId === "hayat";
  if (hayat) {
    const motifs: Record<string, ReactNode> = {
      guji: (
        <>
          <circle cx="120" cy="112" r="67" fill="#d99b32" />
          <path
            d="M65 142c16-31 34-45 55-43 16 1 27 15 38 34M120 103c-8-18-6-34 7-49m-1 48c18-12 33-13 48-3"
            fill="none"
            stroke="#365d42"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <circle cx="92" cy="117" r="5" fill="#fff4d9" />
        </>
      ),
      huila: (
        <>
          <path
            d="m48 153 36-83 36 83 39-83 34 83M66 164h108"
            fill="none"
            stroke="#42674c"
            strokeWidth="10"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="119" cy="71" r="17" fill="#cf8f3d" />
        </>
      ),
      house: (
        <>
          <path d="M75 67h90l-8 104H83z" fill="#ad7944" />
          <path d="M76 80h88M88 55h65" stroke="#f0d4a3" strokeWidth="8" strokeLinecap="round" />
          <path d="M105 108c11-13 25-13 36 0s11 26 0 38-25 13-36 0-11-26 0-38Z" fill="#f1d6a9" />
        </>
      ),
    };
    return (
      <svg aria-hidden="true" className="product-art" viewBox="0 0 240 210">
        <rect width="240" height="210" rx="22" fill="#eee9dc" />
        {motifs[id] ?? motifs.guji}
      </svg>
    );
  }
  const motifs: Record<string, ReactNode> = {
    lock: (
      <>
        <path d="M76 111V83a44 44 0 0 1 88 0v28" fill="none" stroke="#eef2ff" strokeWidth="16" />
        <rect x="57" y="105" width="126" height="73" rx="4" fill="#ff6258" />
        <circle cx="120" cy="140" r="8" fill="#091a48" />
        <path d="M120 147v13" stroke="#091a48" strokeWidth="6" />
      </>
    ),
    light: (
      <>
        <path d="M120 48c37 27 53 51 53 78a53 53 0 0 1-106 0c0-27 16-51 53-78Z" fill="#ff6258" />
        <circle cx="120" cy="124" r="31" fill="#fff4d8" />
        <circle cx="120" cy="124" r="17" fill="#fff" />
        <path
          d="M120 50V32M69 77 54 64m117 13 15-13"
          stroke="#dce5ff"
          strokeWidth="7"
          strokeLinecap="round"
        />
      </>
    ),
    pannier: (
      <>
        <path d="M72 67h96l-9 108H81z" fill="#ff6258" />
        <path d="M72 67c14 18 81 18 96 0M88 91h64" fill="none" stroke="#091a48" strokeWidth="7" />
        <path d="M95 56V43m50 13V43" stroke="#dce5ff" strokeWidth="7" strokeLinecap="round" />
      </>
    ),
  };
  return (
    <svg aria-hidden="true" className="product-art" viewBox="0 0 240 210">
      <rect width="240" height="210" fill="#12275e" />
      {motifs[id] ?? motifs.lock}
    </svg>
  );
}

export function Home({ tenant }: { tenant: Tenant }) {
  const { hero, products } = tenant;
  const isHayat = tenant.id === "hayat";
  return (
    <>
      <section className={`hero hero-${hero.layout}`} aria-labelledby="hero-title">
        <div className="container hero-grid">
          <div className="hero-copy reveal">
            <p className="eyebrow">
              <span className="eyebrow-mark" />
              {tenant.tagline}
            </p>
            <h1 id="hero-title">{hero.headline}</h1>
            <p className="hero-description">{hero.body}</p>
            <a className="button" href="#shop">
              {hero.cta}
              <span aria-hidden="true"> ↗</span>
            </a>
            <div className="hero-note">
              <span className="note-rule" />
              {isHayat
                ? "Clear origins. Thoughtful selection."
                : "Built for the everyday miles that add up."}
            </div>
          </div>
          {isHayat ? (
            <div
              className="hero-scene reveal"
              aria-label="Illustration of coffee from its growing region"
            >
              <div className="scene-sun" />
              <div className="scene-hill scene-hill-back" />
              <div className="scene-hill scene-hill-front" />
              <div className="scene-bag">
                <span>HAYAT</span>
                <b>ROASTERS</b>
                <i>ETHIOPIA · GUJI</i>
              </div>
              <span className="scene-caption">
                A place in every cup <span>01 / ORIGIN</span>
              </span>
            </div>
          ) : (
            <div
              className="hero-scene voltrek-scene reveal"
              aria-label="Illustration of an urban bicycle route"
            >
              <div className="route-line" />
              <div className="route-dot route-dot-start" />
              <div className="route-dot route-dot-end" />
              <svg className="bike-art" viewBox="0 0 500 300" aria-hidden="true">
                <circle cx="128" cy="203" r="79" />
                <circle cx="368" cy="203" r="79" />
                <path d="m128 203 78-115 81 115H128l60-88h99l81 88m-81-115h45" />
              </svg>
              <div className="scene-caption">
                Designed for the daily ride <span>01 / COMMUTE</span>
              </div>
              <div className="scene-index">V—01</div>
            </div>
          )}
        </div>
      </section>
      <section className="film-section" aria-label="A short film about the brands">
        <div className="container film-frame">
          <video
            className="brand-film"
            controls
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            poster="/media/storefront-brand-film-poster.jpg"
            aria-label="A short film connecting coffee roasting with the daily bicycle commute"
          >
            <source src="/media/storefront-brand-film.mp4" type="video/mp4" />
            Your browser does not support embedded video.
          </video>
          <p className="film-caption">
            <span>CRAFT, IN MOTION</span>
            <span>Five-second brand film · Sound off</span>
          </p>
        </div>
      </section>
      <section className="proof-strip" aria-label="Store details">
        <div className="container proof-inner">
          <span>{isHayat ? "COFFEE FROM DISTINCT ORIGINS" : "BUILT FOR EVERYDAY RIDES"}</span>
          <span>{isHayat ? "ORIGIN-LED COFFEE" : "PRACTICAL CITY EQUIPMENT"}</span>
          <span>{isHayat ? "THOUGHTFULLY CHOSEN COFFEE" : "DESIGNED FOR DAILY RIDES"}</span>
        </div>
      </section>
      <section className="container shop" id="shop" aria-labelledby="shop-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">
              <span className="eyebrow-mark" />
              {isHayat ? "THE CURRENT SELECTION" : "THE COMMUTER KIT"}
            </p>
            <h2 id="shop-title">
              {isHayat ? "Good things, thoughtfully made." : "The essentials for your route."}
            </h2>
          </div>
          <p className="section-aside">
            {isHayat
              ? "A focused range, chosen for how it tastes and where it comes from."
              : "Practical equipment, selected for the ride you make every day."}
          </p>
        </div>
        <ul className="product-grid">
          {products.map((product, index) => (
            <li
              key={product.id}
              className="product reveal"
              style={{ "--item-index": index } as CSSProperties}
            >
              <div className="product-visual">
                <ProductArtwork id={product.id} tenantId={tenant.id} />
                <span className="product-index">0{index + 1}</span>
              </div>
              <div className="product-details">
                <div>
                  <h3>{product.name}</h3>
                  <p>{product.description}</p>
                </div>
                <p className="price">{formatPrice(tenant, product.price)}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
      <section className="closing-note">
        <div className="container closing-inner">
          <p className="eyebrow">
            <span className="eyebrow-mark" />
            {isHayat ? "A NOTE FROM THE ROASTERY" : "A NOTE FROM THE WORKSHOP"}
          </p>
          <p className="closing-copy">
            {isHayat
              ? "Good coffee begins long before the roast. We choose lots for their character, then roast in small batches to let that character speak."
              : "Good gear should earn its place on your bike. We focus on useful details, dependable materials and products made for regular use."}
          </p>
          <a href="#contact" className="text-link">
            {isHayat ? "Talk to the roastery" : "Talk to our support team"}
            <span aria-hidden="true"> ↗</span>
          </a>
        </div>
      </section>
    </>
  );
}
