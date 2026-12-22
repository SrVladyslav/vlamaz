"use client";

import { useSyncExternalStore } from "react";
import { CONSENT_EVENT, readConsentCookie } from "@/lib/cookieConsent";

function subscribe(onChange: () => void) {
  window.addEventListener(CONSENT_EVENT, onChange);
  return () => window.removeEventListener(CONSENT_EVENT, onChange);
}

/**
 * Current consent as a primitive so it is a stable store snapshot:
 * `null` = not known yet (server / hydration), `""` = no valid choice made,
 * `"0"` = performance rejected, `"1"` = performance accepted.
 */
export function useConsentState(): null | "" | "0" | "1" {
  return useSyncExternalStore(
    subscribe,
    () => {
      const prefs = readConsentCookie();
      return prefs ? (String(prefs.p) as "0" | "1") : "";
    },
    () => null,
  );
}
