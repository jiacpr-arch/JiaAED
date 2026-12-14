import type { Metadata } from "next";
import { Noto_Sans_Thai } from "next/font/google";
import "./globals.css";
import "./market.css";
import { NotFoundContent } from "@/app/components/NotFoundContent";

// The root layout lives under app/[lang], so URLs that match no route have no
// layout to render inside. Next's documented answer for that is a global 404
// page with its own <html> (experimental.globalNotFound in next.config.ts).
const notoSansThai = Noto_Sans_Thai({
  variable: "--font-noto-thai",
  subsets: ["thai", "latin"],
});

export const metadata: Metadata = {
  title: "ไม่พบหน้าที่คุณต้องการ · JiaAED",
  robots: { index: false, follow: true },
};

export default function GlobalNotFound() {
  return (
    <html lang="th">
      <body className={`${notoSansThai.variable} antialiased`}>
        <NotFoundContent />
      </body>
    </html>
  );
}
