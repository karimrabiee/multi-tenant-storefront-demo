import type { Tenant } from "./tenants/types";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Home } from "./components/Home";
import { UnknownStore } from "./components/UnknownStore";

interface AppProps {
  tenant: Tenant | null;
  hostname: string;
}
export default function App({ tenant, hostname }: AppProps) {
  if (!tenant) return <UnknownStore hostname={hostname} />;
  return (
    <>
      <div id="top" />
      <Header tenant={tenant} />
      <main id="main-content" tabIndex={-1}>
        <Home tenant={tenant} />
      </main>
      <Footer tenant={tenant} hostname={hostname} />
    </>
  );
}
