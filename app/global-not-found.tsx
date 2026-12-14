import type { Metadata } from "next";
import { Noto_Sans_Thai } from "next/font/google";
import "./globals.css";
import "./market.css";
import { NotFoundContent } from "@/app/components/NotFoundContent";
import th from "@/lib/i18n/dictionaries/th";

// The root layout lives under app/[lang], so URLs that match no route have no
// layout to render inside. Next's documented answer for that is a global 404
// page with its own <html> (experimental.globalNotFound in next.config.ts).
const notoSansThai = Noto_Sans_Thai({
  variable: "--font-noto-thai",
  subsets: ["thai", "latin"],
});

export const metadata: Metadata = {
  title: th.common.notFound.title + " · JiaAED",
  robots: { index: false, follow: true },
};

export default function GlobalNotFound() {
  return (
    <html lang="th">
      <body className={`${notoSansThai.variable} antialiased`}>
        <NotFoundContent lang="th" />
      </body>
    </html>
  );
}
