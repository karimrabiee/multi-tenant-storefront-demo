import type { Tenant } from "../tenants/types";
interface FooterProps {
  tenant: Tenant;
  hostname: string;
}
export function Footer({ tenant, hostname }: FooterProps) {
  return (
    <footer className="site-footer" id="contact">
      <div className="container footer-row">
        <div className="footer-brand">
          <img src={tenant.logo} alt="" width="36" height="36" />
          <div>
            <strong>{tenant.name}</strong>
            <p>{tenant.tagline}.</p>
          </div>
        </div>
        <div className="footer-contact">
          <span>QUESTIONS? GET IN TOUCH</span>
          <a href={`mailto:${tenant.contactEmail}`}>{tenant.contactEmail}</a>
        </div>
        <p className="served-by">
          Demo tenant <code>{tenant.id}</code> · served on {hostname}
        </p>
      </div>
      <div className="container legal">
        <span>
          © {new Date().getFullYear()} {tenant.name}
        </span>
        <span>Product copy and pricing are illustrative demo content.</span>
      </div>
    </footer>
  );
}
