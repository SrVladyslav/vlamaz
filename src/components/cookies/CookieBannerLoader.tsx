"use client";

import { useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import type { CookieTexts } from "@/lib/cookieConsent";
import CookieBanner from "./CookieBanner";

const noopSubscribe = () => () => {};

/**
 * Renders the banner into document.body, only after hydration, so it never
 * takes part in SSR and is not affected by any transformed ancestor.
 */
export default function CookieBannerLoader({ texts }: { texts: CookieTexts }) {
  const mounted = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
  if (!mounted) return null;
  return createPortal(<CookieBanner texts={texts} />, document.body);
}
