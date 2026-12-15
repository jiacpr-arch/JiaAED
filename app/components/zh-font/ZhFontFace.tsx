"use client";

import { Noto_Sans_SC } from "next/font/google";

// Simplified Chinese body font. Google serves CJK fonts as ~100 unicode-range slices, so a browser downloads
// only the slices a page uses; never preloaded. Variable font: no weight list needed. This module is only
// reached through next/dynamic (./ZhFont.tsx), so its @font-face CSS (~90 KB, one rule per slice) is a
// separate stylesheet that Next links only on pages that render it — /zh — instead of landing in the shared
// layout CSS of every Thai/English page.
const notoSansSC = Noto_Sans_SC({
  variable: "--font-noto-sc",
  preload: false,
  display: "swap",
});

/** Defines --font-noto-sc for the page; app/globals.css applies it under :lang(zh-Hans). */
export default function ZhFontFace() {
  return <style>{`body{--font-noto-sc:${notoSansSC.style.fontFamily}}`}</style>;
}
