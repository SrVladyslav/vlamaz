"use client";

import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { useConsentState } from "./useConsentState";

/**
 * Mounts Vercel Analytics + Speed Insights only when the visitor has accepted
 * performance cookies. Reacts to the consent event, so it starts right after
 * "Accept all" without needing a reload.
 */
export default function AnalyticsLoader() {
  if (useConsentState() !== "1") return null;
  return (
    <>
      <Analytics />
      <SpeedInsights />
    </>
  );
}
