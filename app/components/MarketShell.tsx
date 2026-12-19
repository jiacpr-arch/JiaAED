import Image from "next/image";
import { LocaleLink } from "./LocaleLink";
import { LanguageSwitcher } from "./LanguageSwitcher";
import type { ReactNode } from "react";
import { LINE_OA, LINE_DISPLAY_ID } from "@/lib/aed/line";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/aed/contact";
import type { Locale } from "@/lib/i18n/config";
import { sectorCopy,sectorIds,sectorPath } from "@/lib/aed/home-sectors";
import { getLocale } from "@/lib/i18n/get-dictionary";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { tpl } from "@/lib/i18n/format";
import { footerDeviceLine } from "@/lib/i18n/regulatory-text";
import { CookieSettingsLink } from "./CookieSettingsLink";

export async function MarketHeader({ lang }: { lang?: Locale } = {}) {
  const { common } = await getDictionary(lang);
  const n = common.nav;
  const links = [
    { href: "/aed/rental", label: n.rental },
    { href: "/aed", label: n.buy },
    { href: "/training", label: n.training },
    { href: "/docs", label: n.docs },
  ];
  return (
    <header className="market-header">
      <div className="market-container market-header-inner">
        <LocaleLink href="/" className="market-brand" aria-label={n.homeAria}><span>JIA</span><b>AED</b><small>{common.brand.company}</small></LocaleLink>
        <nav aria-label={n.main}>{links.map((l) => <LocaleLink key={l.href} href={l.href}>{l.label}</LocaleLink>)}</nav>
        <LocaleLink href="/quote" className="market-header-cta">{n.quote} <span aria-hidden="true">↗</span></LocaleLink>
        <LanguageSwitcher />
        <details className="market-menu"><summary aria-label={n.menuOpen}>☰</summary><div>{[...links, { href: "/about", label: n.about }, { href: "/quote", label: n.quote }].map((l) => <LocaleLink key={l.href} href={l.href}>{l.label}</LocaleLink>)}</div></details>
      </div>
    </header>
  );
}

export async function MarketFooter({ lang }: { lang?: Locale } = {}) {
  const { common } = await getDictionary(lang);
  const f = common.footer;
  const r = common.regulatory;
  const locale=lang??await getLocale();
  return (
    <footer className="market-footer">
      <div className="market-container market-footer-grid">
        <div><LocaleLink href="/" className="market-brand"><span>JIA</span><b>AED</b></LocaleLink><p>{f.tagline1}<br />{f.tagline2}</p></div>
        <div><strong>{f.exploreHeading}</strong><LocaleLink href="/aed">{f.explore.buy}</LocaleLink><LocaleLink href="/aed/sets">{f.explore.sets}</LocaleLink><LocaleLink href="/aed/packages">{f.explore.packages}</LocaleLink><LocaleLink href="/aed/rental">{f.explore.rental}</LocaleLink><LocaleLink href="/aed/gps-rental">{f.explore.gpsRental}</LocaleLink><LocaleLink href="/aed/subscription">{f.explore.subscription}</LocaleLink><LocaleLink href="/aed/monitoring">{f.explore.monitoring}</LocaleLink><LocaleLink href="/training">{f.explore.training}</LocaleLink><LocaleLink href="/about">{f.explore.about}</LocaleLink><LocaleLink href="/docs">{f.explore.docs}</LocaleLink>{sectorIds.map(id=><LocaleLink key={id} href={sectorPath(id)}>{sectorCopy(locale,id).title}</LocaleLink>)}</div>
        <div><strong>{f.contactHeading}</strong><LocaleLink href="/quote">{f.quote}</LocaleLink><a href={LINE_OA} data-line-cta="market_footer" target="_blank" rel="noopener noreferrer">{tpl(f.line, { id: LINE_DISPLAY_ID })}</a><a href={PHONE_HREF} data-cta="tel_market_footer">{PHONE_DISPLAY}</a><LocaleLink href="/articles">{f.articles}</LocaleLink><LocaleLink href="/news">{f.news}</LocaleLink><LocaleLink href="/videos">{f.videos}</LocaleLink><LocaleLink href="/privacy">{f.privacy}</LocaleLink><CookieSettingsLink className="market-footer-button" label={common.cookie.settings} /></div>
      </div>
      <div className="market-container market-footer-bottom"><span>{tpl(f.copyright, { year: new Date().getFullYear(), company: common.brand.company })}</span><span>{footerDeviceLine(f, common.regulatory)}</span></div>
      <div className="market-container market-footer-warning"><strong>{r.deviceAdWarning}</strong><span>{r.intendedUse}</span><span>{r.contraindications}</span><span>{r.warnings}</span><small>{tpl(f.reference, { ref: r.manualRef })}</small></div>
    </footer>
  );
}

/** `lang` is only for app/global-not-found.tsx, which has no `[lang]` segment to read. */
export async function MarketPage({ children, lang }: { children: ReactNode; lang?: Locale }) {
  const { common } = await getDictionary(lang);
  return <div className="market"><a className="market-skip" href="#main">{common.nav.skip}</a><MarketHeader lang={lang} /><main id="main">{children}</main><MarketFooter lang={lang} /></div>;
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

export async function MarketLead({ title, description }: { title?: string; description?: string }) {
  const { common } = await getDictionary();
  const t = common.lead;
  return <section className="market-lead"><div className="market-container market-lead-inner"><div><p className="market-eyebrow">{t.eyebrow}</p><h2>{title ?? t.title}</h2><p>{description ?? t.description}</p></div><div className="market-lead-actions"><MarketButton href="/quote" lineCta="market_lead_quote">{t.quote}</MarketButton><MarketButton href={LINE_OA} lineCta="market_lead_line" secondary>{tpl(t.line, { id: LINE_DISPLAY_ID })}</MarketButton></div></div></section>;
}
