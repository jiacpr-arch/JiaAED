import Image from "next/image";
import { LocaleLink } from "./LocaleLink";
import { LanguageSwitcher } from "./LanguageSwitcher";
import type { ReactNode } from "react";
import { LINE_OA, LINE_DISPLAY_ID } from "@/lib/aed/line";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/aed/contact";
import { AED_CONTRAINDICATIONS, AED_INTENDED_USE, AED_MANUAL_REF, AED_WARNINGS, DEVICE_AD_WARNING, PRIMEDIC_REGULATORY, jiaaedAdLicenseLine } from "@/lib/aed/regulatory";
import { CookieSettingsLink } from "./CookieSettingsLink";

const links = [
  { href: "/aed/rental", label: "เช่า AED" },
  { href: "/aed", label: "ซื้อ AED" },
  { href: "/training", label: "อบรม" },
  { href: "/docs", label: "เอกสาร" },
];

export function MarketHeader() {
  return (
    <header className="market-header">
      <div className="market-container market-header-inner">
        <LocaleLink href="/" className="market-brand" aria-label="JiaAED หน้าแรก"><span>JIA</span><b>AED</b><small>เจี่ยรักษา</small></LocaleLink>
        <nav aria-label="เมนูหลัก">{links.map((l) => <LocaleLink key={l.href} href={l.href}>{l.label}</LocaleLink>)}</nav>
        <LocaleLink href="/quote" className="market-header-cta">ขอใบเสนอราคา <span aria-hidden="true">↗</span></LocaleLink>
        <LanguageSwitcher />
        <details className="market-menu"><summary aria-label="เปิดเมนู">☰</summary><div>{[...links, { href: "/about", label: "เกี่ยวกับเรา" }, { href: "/quote", label: "ขอใบเสนอราคา" }].map((l) => <LocaleLink key={l.href} href={l.href}>{l.label}</LocaleLink>)}</div></details>
      </div>
    </header>
  );
}

export function MarketFooter() {
  return (
    <footer className="market-footer">
      <div className="market-container market-footer-grid">
        <div><LocaleLink href="/" className="market-brand"><span>JIA</span><b>AED</b></LocaleLink><p>เครื่อง AED พร้อมบริการสำหรับองค์กร<br />โดย เจี่ยรักษา</p></div>
        <div><strong>สำรวจเว็บไซต์</strong><LocaleLink href="/aed">ซื้อเครื่อง AED</LocaleLink><LocaleLink href="/aed/sets">ชุด AED พร้อมใช้</LocaleLink><LocaleLink href="/aed/packages">แพ็กเกจ AED</LocaleLink><LocaleLink href="/aed/rental">เช่าและเช่าซื้อ AED</LocaleLink><LocaleLink href="/aed/gps-rental">เช่า AED GPS 4G</LocaleLink><LocaleLink href="/aed/subscription">บริการดูแล AED</LocaleLink><LocaleLink href="/aed/monitoring">ระบบตรวจเครื่องออนไลน์</LocaleLink><LocaleLink href="/training">อบรม CPR &amp; AED</LocaleLink><LocaleLink href="/about">เกี่ยวกับเรา</LocaleLink><LocaleLink href="/docs">เอกสารดาวน์โหลด</LocaleLink></div>
        <div><strong>ติดต่อและข้อมูล</strong><LocaleLink href="/quote">ขอใบเสนอราคา ↗</LocaleLink><a href={LINE_OA} data-line-cta="market_footer" target="_blank" rel="noopener noreferrer">LINE {LINE_DISPLAY_ID} ↗</a><a href={PHONE_HREF} data-cta="tel_market_footer">{PHONE_DISPLAY}</a><LocaleLink href="/articles">บทความ</LocaleLink><LocaleLink href="/news">ข่าว</LocaleLink><LocaleLink href="/privacy">นโยบายความเป็นส่วนตัว</LocaleLink><CookieSettingsLink className="market-footer-button" /></div>
      </div>
      <div className="market-container market-footer-bottom"><span>© {new Date().getFullYear()} JiaAED · เจี่ยรักษา</span><span>{PRIMEDIC_REGULATORY.published ? `เครื่อง AED HeartSave Y0 / Y2 / Y8 / Y8 GPS · อย. ${PRIMEDIC_REGULATORY.fda} · ${jiaaedAdLicenseLine()}` : PRIMEDIC_REGULATORY.pendingNote}</span></div>
      <div className="market-container market-footer-warning"><strong>{DEVICE_AD_WARNING}</strong><span>{AED_INTENDED_USE}</span><span>{AED_CONTRAINDICATIONS}</span><span>{AED_WARNINGS}</span><small>อ้างอิง {AED_MANUAL_REF}</small></div>
    </footer>
  );
}

export function MarketPage({ children }: { children: ReactNode }) {
  return <div className="market"><a className="market-skip" href="#main">ข้ามไปยังเนื้อหา</a><MarketHeader /><main id="main">{children}</main><MarketFooter /></div>;
}

export function MarketHero({ eyebrow, title, description, image, children }: { eyebrow: string; title: string; description: string; image?: string; children?: ReactNode }) {
  return <section className={`market-hero ${image ? "market-hero-photo" : ""}`}>
    {image && <Image src={image} alt="" fill priority sizes="100vw" className="market-hero-image" />}
    <div className="market-container market-hero-content"><p className="market-eyebrow">{eyebrow}</p><h1>{title}</h1><p className="market-hero-desc">{description}</p><div className="market-actions">{children}</div></div>
  </section>;
}

export function MarketButton({ href, children, secondary = false, lineCta, product }: { href: string; children: ReactNode; secondary?: boolean; lineCta?: string; product?: string }) {
  const cls = `market-button ${secondary ? "market-button-outline" : "market-button-primary"}`;
  return href.startsWith("/") || href.startsWith("#")
    ? <LocaleLink href={href} className={cls} data-cta={lineCta}>{children}<span aria-hidden="true">↗</span></LocaleLink>
    : <a href={href} className={cls} data-line-cta={lineCta} data-product={product} data-cta={!lineCta ? "market_external" : undefined} target={href.startsWith("https:") ? "_blank" : undefined} rel={href.startsWith("https:") ? "noopener noreferrer" : undefined}>{children}<span aria-hidden="true">↗</span></a>;
}

export function MarketLead({ title = "พร้อมเลือก AED สำหรับพื้นที่ของคุณ?", description = "ส่งคำถามหรือขอใบเสนอราคาได้ทันที ทีมงานช่วยเทียบรุ่นให้ก่อนตัดสินใจ" }: { title?: string; description?: string }) {
  return <section className="market-lead"><div className="market-container market-lead-inner"><div><p className="market-eyebrow">LET’S GET READY</p><h2>{title}</h2><p>{description}</p></div><div className="market-lead-actions"><MarketButton href="/quote" lineCta="market_lead_quote">ขอใบเสนอราคา</MarketButton><MarketButton href={LINE_OA} lineCta="market_lead_line" secondary>LINE {LINE_DISPLAY_ID}</MarketButton></div></div></section>;
}
