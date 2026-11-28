import { hayat } from "./hayat";
import { voltrek } from "./voltrek";
import type { Tenant } from "./types";

/** To add a store: create a config file like hayat.ts and list it here. */
export const tenants: readonly Tenant[] = [hayat, voltrek];
