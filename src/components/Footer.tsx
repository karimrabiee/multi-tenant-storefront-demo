import type { Tenant } from "../tenants/types";

interface FooterProps {
  tenant: Tenant;
  hostname: string;
}

export function Footer({ tenant, hostname }: FooterProps) {
  return (
    <footer className="site-footer" id="contact">
      <div className="container footer-row">
        <div>
          <strong>{tenant.name}</strong>
          <p>
            Questions about an order? Write to{" "}
            <a href={`mailto:${tenant.contactEmail}`}>{tenant.contactEmail}</a>.
          </p>
        </div>
        <p className="served-by">
          Served on {hostname} as tenant “{tenant.id}”
        </p>
      </div>
      <div className="container legal">
        © {new Date().getFullYear()} {tenant.name}
      </div>
    </footer>
  );
}
