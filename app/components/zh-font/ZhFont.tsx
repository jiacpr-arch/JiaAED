"use client";

import dynamic from "next/dynamic";

// Client wrapper so the font module is code-split (a Server Component importing next/dynamic gets no
// code splitting). Rendered by app/[lang]/layout.tsx for lang "zh" only.
const ZhFontFace = dynamic(() => import("./ZhFontFace"));

export function ZhFont() {
  return <ZhFontFace />;
}
