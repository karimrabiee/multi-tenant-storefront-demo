import type { Tenant } from "../tenants/types";

export function Header({ tenant }: { tenant: Tenant }) {
  return (
    <header className="site-header">
      <div className="container header-row">
        <a className="brand" href="/">
          <img src={tenant.logo} alt="" width={36} height={36} />
          <span>{tenant.name}</span>
        </a>
        <nav aria-label="Main">
          <a href="#shop">Shop</a>
          <a href="#contact">Contact</a>
        </nav>
      </div>
    </header>
  );
}
