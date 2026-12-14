import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";

export default defineConfig([
  ...nextVitals,
  ...nextTypescript,
  {
    // Existing client-only hydration patterns intentionally restore local
    // storage inside effects. Keep this migration behavior while the state
    // initialization is refactored incrementally.
    rules: {
      "react-hooks/set-state-in-effect": "off",
      "@next/next/no-location-assign-relative-destination": "off",
      // With every page under app/[lang], the rule's route matcher treats the
      // root /[lang] page as matching any single-segment href (e.g. "/privacy"),
      // so it flags plain <a> links that are fine. Re-enable after the i18n
      // link migration, when internal links go through LocaleLink.
      "@next/next/no-html-link-for-pages": "off",
    },
  },
  globalIgnores([
    "node_modules/**",
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    ".claude/**",
  ]),
]);
