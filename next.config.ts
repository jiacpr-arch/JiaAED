import type { NextConfig } from "next";
import path from "path";
import { prefixedLocales } from "./lib/i18n/config";

// Locale prefixes (en|zh): the embeddable page exists in every language.
const LOCALE_ALT = prefixedLocales.join("|");

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains",
  },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
];

const nextConfig: NextConfig = {
  // Scope file tracing to this project only (prevents crawling parent dirs)
  outputFileTracingRoot: path.join(__dirname),
  // app/global-not-found.tsx renders unmatched URLs: the root layout sits under
  // app/[lang], so there is no single layout to compose a 404 from.
  experimental: { globalNotFound: true },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
      {
        // /aed/yuwell-y2 is embedded via <iframe> on www.jia1669.com — scope
        // frame-ancestors to that origin instead of the site-wide
        // clickjacking protection below.
        source: `/:lang(${LOCALE_ALT})?/aed/yuwell-y2`,
        headers: [
          {
            key: "Content-Security-Policy",
            value: "frame-ancestors 'self' https://jia1669.com https://www.jia1669.com",
          },
        ],
      },
      {
        // /embed/* is intentionally frameable by any site (it sets its own
        // CSP frame-ancestors *) and /aed/yuwell-y2 is scoped above, so
        // clickjacking protection applies to everything else.
        source: `/((?!embed/|aed/yuwell-y2$|${prefixedLocales.map((l) => `${l}/aed/yuwell-y2$`).join("|")}).*)`,
        headers: [{ key: "X-Frame-Options", value: "SAMEORIGIN" }],
      },
    ];
  },
};

export default nextConfig;
