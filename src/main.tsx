import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { resolveDevOverride, resolveTenant } from "./tenants/resolve";
import { applyTheme } from "./theme";
import "./styles.css";

const hostname = window.location.hostname;
const tenant = resolveDevOverride(window.location.search) ?? resolveTenant(hostname);

// Theme is applied before the first render so there is no flash of unbranded content.
if (tenant) applyTheme(tenant);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App tenant={tenant} hostname={hostname} />
  </StrictMode>,
);
