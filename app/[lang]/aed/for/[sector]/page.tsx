import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { MarketButton, MarketHero, MarketLead, MarketPage } from "@/app/components/MarketShell";
import { CostComparison } from "@/app/components/CostComparison";
import { isSector, sectorCopy, sectorPath } from "@/lib/aed/home-sectors";
import { localizePath, type Locale } from "@/lib/i18n/config";
import { alternatesFor, robotsFor } from "@/lib/i18n/alternates";
import { getLocale } from "@/lib/i18n/get-dictionary";

type Props = { params: Promise<{ sector: string }> };
const labels: Record<Locale,{quote:string; compare:string; checklist:string; docs:string; training:string; care:string; monitoring:string}> = {
  th: {quote:"ขอใบเสนอราคาตามพื้นที่",compare:"เปรียบเทียบงบประมาณ",checklist:"สิ่งที่ควรเตรียมก่อนจัดซื้อหรือเช่า",docs:"เอกสารจัดซื้อ",training:"หลักสูตรอบรม",care:"แพ็กเกจเช่าและบริการ",monitoring:"ระบบติดตามเครื่อง"},
  en: {quote:"Request a site-specific quote",compare:"Compare costs",checklist:"What to prepare before purchase or rental",docs:"Procurement documents",training:"Training courses",care:"Rental and service packages",monitoring:"Device monitoring"},
  zh: {quote:"索取场地专属报价",compare:"比较预算",checklist:"购买或租赁前需准备的信息",docs:"采购资料",training:"培训课程",care:"租赁及服务方案",monitoring:"设备监测"},
};
export async function generateMetadata({params}:Props):Promise<Metadata> {
  const {sector}=await params;
  if (!isSector(sector)) return {};
  const lang=await getLocale();
  const s=sectorCopy(lang,sector);
  const title=lang==="th"?"เช่าและซื้อ "+s.title:lang==="zh"?s.title+" · 租赁与购买":s.title+" · rental and purchase";
  return {title,description:s.description,openGraph:{title,description:s.description},alternates:alternatesFor(sectorPath(sector),lang),...robotsFor(lang)};
}
export default async function SectorPage({params}:Props) {
  const {sector}=await params;
  if(!isSector(sector)) notFound();
  const lang=await getLocale(), s=sectorCopy(lang,sector), t=labels[lang];
  const L=(path:string)=>localizePath(path,lang);
  return <MarketPage>
    <MarketHero eyebrow={s.short} title={s.title} description={s.description}>
      <MarketButton href="/quote" lineCta={"sector_"+sector+"_quote"}>{t.quote}</MarketButton>
      <MarketButton href="#cost-comparison" secondary>{t.compare}</MarketButton>
    </MarketHero>
    <section className="market-section"><div className="market-container">
      <div className="market-section-head"><h2>{t.checklist}</h2></div>
      <div className="market-feature-grid">{s.checks.map(([title,body])=><article className="market-feature" key={title}><b>{title}</b><p>{body}</p></article>)}</div>
      <div className="market-mini-nav">
        <Link href={L("/docs")} data-cta={"sector_"+sector+"_docs"}>{t.docs} ↗</Link>
        <Link href={L("/training")} data-cta={"sector_"+sector+"_training"}>{t.training} ↗</Link>
        <Link href={L("/aed/rental")} data-cta={"sector_"+sector+"_rent"}>{t.care} ↗</Link>
        {sector==="multi-site" && <Link href={L("/aed/monitoring")} data-cta="sector_monitoring">{t.monitoring} ↗</Link>}
      </div>
    </div></section>
    <CostComparison lang={lang} />
    <MarketLead />
  </MarketPage>;
}
