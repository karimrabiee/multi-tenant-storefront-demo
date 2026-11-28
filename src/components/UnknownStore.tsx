export function UnknownStore({ hostname }: { hostname: string }) {
  return (
    <main className="unknown">
      <h1>No store is set up for {hostname}</h1>
      <p>
        If you own this domain, add it to a tenant's <code>domains</code> list in{" "}
        <code>src/tenants</code> and redeploy.
      </p>
    </main>
  );
}
