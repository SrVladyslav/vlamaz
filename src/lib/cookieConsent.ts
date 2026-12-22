/**
 * Cookie consent storage shared by the banner, the preferences modal and the
 * analytics loader.
 *
 * Cookie value is JSON: `e` = essential (always 1), `p` = performance
 * (Vercel Analytics / Speed Insights) 0 | 1.
 */
export type CookiePrefs = { e: 1; p: 0 | 1 };

export const COOKIE_NAME = "V-CookieUsage";
export const COOKIE_MAX_AGE = 30 * 24 * 60 * 60; // 30 days, same as NEXT_LOCALE
export const CONSENT_EVENT = "vlamaz:cookie-consent";

const COOKIE_RE = new RegExp(`(?:^|;\\s*)${COOKIE_NAME}=([^;]+)`);

/** Keys of `navbar.json` used by the consent UI. */
export const COOKIE_TEXT_KEYS = [
  "cookie-banner-text",
  "cookie-btn-accept-all",
  "cookie-btn-reject",
  "cookie-btn-manage",
  "cookie-pref-title",
  "cookie-pref-subtitle",
  "cookie-cat-essential-title",
  "cookie-cat-essential-desc",
  "cookie-cat-essential-badge",
  "cookie-cat-perf-title",
  "cookie-cat-perf-desc",
  "cookie-btn-save",
  "cookie-btn-cancel",
] as const;

export type CookieTexts = Record<(typeof COOKIE_TEXT_KEYS)[number], string>;

export function readConsentCookie(): CookiePrefs | null {
  const match = COOKIE_RE.exec(document.cookie);
  if (!match) return null;
  try {
    const parsed = JSON.parse(decodeURIComponent(match[1]));
    if (parsed?.e === 1 && (parsed.p === 0 || parsed.p === 1)) {
      return parsed as CookiePrefs;
    }
    return null;
  } catch {
    return null;
  }
}

// plain helper (not a component/hook) so the global write doesn't trip the
// React Compiler purity lint, same approach as setLocaleCookie
export function setConsentCookie(prefs: CookiePrefs) {
  document.cookie = `${COOKIE_NAME}=${encodeURIComponent(
    JSON.stringify(prefs),
  )}; Max-Age=${COOKIE_MAX_AGE}; Path=/; SameSite=Lax`;
  window.dispatchEvent(new Event(CONSENT_EVENT));
}
