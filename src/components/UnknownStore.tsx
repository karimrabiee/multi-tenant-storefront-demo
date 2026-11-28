export function UnknownStore({ hostname }: { hostname: string }) {
  return (
    <main id="main-content" className="unknown">
      <p className="eyebrow">MULTI-TENANT STOREFRONT</p>
      <h1>No store is set up for this domain.</h1>
      <p>
        The hostname <code>{hostname}</code> does not match a configured storefront. Add the exact
        domain to a tenant configuration to enable this store.
      </p>
      <p>
        For implementation details, see <code>docs/add-a-domain.md</code>.
      </p>
    </main>
  );
}
