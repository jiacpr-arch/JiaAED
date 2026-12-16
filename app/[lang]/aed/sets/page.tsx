import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MarketButton, MarketHero, MarketLead, MarketPage } from "@/app/components/MarketShell";
import { BuyOnlineButton } from "@/app/components/BuyOnlineButton";
import { PromoY0Banner } from "@/app/components/PromoY0Banner";
import { PriceViewTracker } from "@/app/components/PriceViewTracker";
import { bundleCompareAt, bundles } from "@/lib/aed/bundles";
import { checkoutEnabled } from "@/lib/aed/checkout";
import { lineOaUrl } from "@/lib/aed/line";
import { primedicModels } from "@/lib/aed/primedic";
import { SURVIVOR_REWARD_ENABLED, survivorReward } from "@/lib/aed/promotion";
import { alternatesFor, robotsFor } from "@/lib/i18n/alternates";
import { localizePath } from "@/lib/i18n/config";
import { money, tpl } from "@/lib/i18n/format";
import { getDictionary, getLocale } from "@/lib/i18n/get-dictionary";
import { bundlePartLabel } from "@/lib/i18n/products";

export const revalidate = 3600;

const from = Math.min(...bundles.map((b) => b.price));

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLocale();
  const { packages } = await getDictionary();
  const m = packages.meta.sets;
  return {
    title: m.title,
    description: tpl(m.description, { from: money(from, lang) }),
    alternates: alternatesFor("/aed/sets", lang),
    ...robotsFor(lang),
  };
}

export default async function AedSetsPage() {
  const lang = await getLocale();
  const { packages, products } = await getDictionary();
  const t = packages.sets;
  const L = (path: string) => localizePath(path, lang);
  const thb = (n: number) => money(n, lang);
  const modelName = (id: (typeof primedicModels)[number]["id"]) => primedicModels.find((m) => m.id === id)!.name;
  const online = checkoutEnabled();
  return (
    <MarketPage>
      <MarketHero
        eyebrow={t.hero.eyebrow}
        title={t.hero.title}
        description={t.hero.description}
        image="/images/jiaaed-hero-2026.png"
      >
        <MarketButton href="#sets">{t.hero.ctaSets}</MarketButton>
        <MarketButton href="/quote" secondary>
          {t.hero.ctaQuote}
        </MarketButton>
      </MarketHero>

      <PromoY0Banner placement="sets" />

      <section id="sets" className="market-section market-section-cream">
        <div className="market-container">
          <PriceViewTracker targetId="sets" />
          <div className="market-section-head">
            <div>
              <p className="market-eyebrow">{t.section.eyebrow}</p>
              <h2>{t.section.title}</h2>
            </div>
            <p>{t.section.text}</p>
          </div>

          <div className="market-grid-3">
            {bundles.map((b) => {
              const compareAt = bundleCompareAt(b);
              const bt = t.bundles[b.id];
              const line = lineOaUrl(tpl(t.card.lineMessage, { name: bt.name, price: thb(b.price) }));
              return (
                <article key={b.id} className={`market-card ${b.featured ? "market-card-featured" : ""}`}>
                  <div className="market-card-photo">
                    <Image src={b.image} alt={bt.name} width={500} height={400} sizes="(max-width: 700px) 100vw, 33vw" />
                    {b.featured && <span className="market-card-tag">{t.card.recommended}</span>}
                  </div>
                  <div className="market-card-body">
                    <span className="market-card-kicker">{bt.kicker}</span>
                    <h3>{bt.name}</h3>
                    <p>{tpl(t.card.fitsFor, { bestFor: bt.bestFor })}</p>
                    <div className="market-price market-price-set">
                      {compareAt != null ? (
                        <small className="market-was">
                          {t.card.separately} <del>{thb(compareAt)}</del>
                        </small>
                      ) : (
                        <small>{t.card.setPrice}</small>
                      )}
                      <strong>{thb(b.price)}</strong>
                      <span className="market-exvat">{products.shared.exVat}</span>
                    </div>
                    {compareAt != null && <p className="market-save">{tpl(t.card.save, { amount: thb(compareAt - b.price) })}</p>}
                    <ul>
                      {b.parts.map((part) => (
                        <li key={part.label}>
                          {bundlePartLabel(part, t.parts, products.accessories, modelName)}
                          {part.price == null ? <b className="market-free"> {t.card.free}</b> : null}
                        </li>
                      ))}
                    </ul>
                    {bt.note && <p className="market-note">{bt.note}</p>}
                    <BuyOnlineButton
                      productId={b.id}
                      className="market-button market-button-primary market-buy market-buy-block"
                      noteClassName="market-buy-note-dark"
                      lang={lang}
                    />
                    <a href={line} target="_blank" rel="noopener noreferrer" data-line-cta={`sets_${b.id}`} data-product={b.id} className="market-card-link">
                      {online ? t.card.lineOnline : t.card.lineOffline} <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                </article>
              );
            })}
          </div>

          <p className="market-note">
            {t.note}{" "}
            <Link href={L("/quote")} className="market-text-link">
              {t.noteLink}
            </Link>
          </p>
          {SURVIVOR_REWARD_ENABLED && (
            <p className="market-note">
              🎉 {survivorReward.title} — {survivorReward.conditionNote}
            </p>
          )}
        </div>
      </section>

      <MarketLead title={t.lead.title} description={t.lead.description} />
    </MarketPage>
  );
}
