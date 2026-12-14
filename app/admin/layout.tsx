import type { Metadata } from "next";
import { Noto_Sans_Thai } from "next/font/google";
import "@/app/globals.css";
import "@/app/market.css";
import th from "@/lib/i18n/dictionaries/th";

// /admin sits outside app/[lang], so it needs its own root layout. Same font
// and global CSS as the public site; no trackers, consent bar or contact
// widgets (they were already hidden on /admin via PublicOnly).
const notoSansThai = Noto_Sans_Thai({
  variable: "--font-noto-thai",
  subsets: ["thai", "latin"],
});

export const metadata: Metadata = {
  title: th.meta.titleDefault, // unchanged from before the layout split
  robots: { index: false, follow: false },
};

export default function AdminRootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="th">
      <body className={`${notoSansThai.variable} antialiased`}>{children}</body>
    </html>
  );
}
