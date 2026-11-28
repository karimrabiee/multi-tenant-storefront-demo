import type { Tenant } from "../tenants/types";

export function Header({ tenant }: { tenant: Tenant }) {
  return (
    <header className="site-header">
      <div className="container header-row">
        <a className="brand" href="#top" aria-label={`${tenant.name} home`}>
          <img src={tenant.logo} alt="" width={40} height={40} />
          <span className="brand-name">
            {tenant.name}
            <small>{tenant.id === "hayat" ? "ROASTERY" : "RIDE SYSTEMS"}</small>
          </span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#shop">{tenant.id === "hayat" ? "Coffee" : "Equipment"}</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="header-link" href="#shop">
          Explore <span aria-hidden="true">↗</span>
        </a>
      </div>
    </header>
  );
}
