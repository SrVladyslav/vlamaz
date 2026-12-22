import type { Metadata } from "next";
import {
  Rubik,
  UnifrakturMaguntia,
  Mea_Culpa,
  Great_Vibes,
} from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

// Cookie consent
import CookieBannerLoader from "@/components/cookies/CookieBannerLoader";
import AnalyticsLoader from "@/components/cookies/AnalyticsLoader";
import { COOKIE_TEXT_KEYS, type CookieTexts } from "@/lib/cookieConsent";
import initTranslations from "@/app/i18n";

// SEO
import JsonLd from "@/components/seo/JsonLd";
import { buildPersonSchema, buildWebsiteSchema } from "@/lib/seo/jsonld";
import { SITE_URL } from "@/lib/seo/routes";
import i18nConfig from "../../../i18nConfig";

const rubik = Rubik({
  subsets: ["latin", "latin-ext"],
  display: "swap",
  variable: "--font-rubik",
});

const greatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  variable: "--font-great-vibes",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
};

// Only the configured locales are valid values for [locale]. Dotted paths such as
// /sw.js or /manifest.json bypass the i18n proxy and would otherwise be rendered
// as a full page with locale "sw.js" instead of returning a 404.
export const dynamicParams = false;
export function generateStaticParams() {
  return i18nConfig.locales.map((locale) => ({ locale }));
}

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;

  // The root layout has no i18n provider, so resolve the consent strings
  // here (navbar namespace) and hand them to the client banner as plain props.
  const { t } = await initTranslations(locale, ["navbar"]);
  const cookieTexts = Object.fromEntries(
    COOKIE_TEXT_KEYS.map((key) => [key, t(key)]),
  ) as CookieTexts;

  return (
    <html
      lang={locale}
      dir={locale === "ar-AE" ? "rtl" : "ltr"}
      suppressHydrationWarning
      className={`${rubik.className} ${greatVibes.variable}`}
      // className={`${rubik.className} ${greatVibes.variable}`}
    >
      <head>
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#fff" />
        {/* <link rel="apple-touch-icon" href="/favicon.ico"></link>
        <link rel="shortcut icon" href="/favicon.ico" sizes="any"/> */}
        <link rel="apple-touch-icon" href="/logo.webp" />
        <link rel="icon" type="image/webp" sizes="any" href="/logo.webp" />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no"
        />
        <JsonLd
          schema={[buildPersonSchema(locale), buildWebsiteSchema(locale)]}
        />
      </head>
      <body>
        <Providers>
          {children}
          <CookieBannerLoader texts={cookieTexts} />
          <AnalyticsLoader />
        </Providers>
      </body>
    </html>
  );
}
