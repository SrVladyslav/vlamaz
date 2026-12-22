"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { SmallText } from "@/components/ui/text";
import { setConsentCookie, type CookieTexts } from "@/lib/cookieConsent";
import { useConsentState } from "./useConsentState";

// Lazy-load the preferences modal: only fetched when "Manage cookies" is clicked
const CookiePreferencesModal = dynamic(
  () => import("./CookiePreferencesModal"),
  {
    ssr: false,
  },
);

type View = "banner" | "preferences";

const CookieBanner = ({ texts }: { texts: CookieTexts }) => {
  // null = still hydrating, "" = no choice yet, "0" | "1" = already decided
  const consent = useConsentState();
  const [view, setView] = useState<View>("banner");

  if (consent !== "") return null;

  return (
    <>
      {/* Compact banner: fixed bottom bar */}
      {view === "banner" && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          role="dialog"
          aria-label={texts["cookie-pref-title"]}
          className="cookie-surface fixed bottom-4 left-4 right-4 z-[9000] mx-auto
            max-w-7xl overflow-hidden rounded-2xl border"
        >
          <div
            className="mx-auto flex max-w-screen-2xl flex-col gap-4 px-6 py-5
              md:flex-row md:items-center md:gap-10 md:px-8"
          >
            <p className="flex-1 text-[13px] font-medium tracking-wider text-[var(--foreground)]">
              {texts["cookie-banner-text"]}
            </p>
            <div className="flex shrink-0 flex-wrap items-center gap-2">
              <Button
                variant="ghost"
                size="md"
                className="w-full md:w-fit hover:bg-[var(--cookie-hover)]"
                onClick={() => setView("preferences")}
              >
                <SmallText color="inherit" weight="semibold">
                  {texts["cookie-btn-manage"]}
                </SmallText>
              </Button>
              <Button
                variant="outline"
                size="md"
                className="w-full md:w-fit border-[var(--cookie-border)] hover:bg-[var(--cookie-hover)]"
                onClick={() => setConsentCookie({ e: 1, p: 0 })}
              >
                <SmallText color="inherit" weight="semibold">
                  {texts["cookie-btn-reject"]}
                </SmallText>
              </Button>
              <Button
                variant="default"
                size="md"
                className="w-full md:w-fit"
                onClick={() => setConsentCookie({ e: 1, p: 1 })}
              >
                <SmallText color="inherit" weight="semibold">
                  {texts["cookie-btn-accept-all"]}
                </SmallText>
              </Button>
            </div>
          </div>
        </motion.div>
      )}

      {/* Preferences modal: only mounted on demand */}
      {view === "preferences" && (
        <CookiePreferencesModal
          texts={texts}
          initialPerformance={true}
          onCancel={() => setView("banner")}
          onSave={(prefs) => setConsentCookie(prefs)}
        />
      )}
    </>
  );
};

export default CookieBanner;
