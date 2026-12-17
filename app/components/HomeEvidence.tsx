import Image from "next/image";
import Link from "next/link";
import { localizePath, type Locale } from "@/lib/i18n/config";
import { sectorCopy, sectorIds, sectorPath } from "@/lib/aed/home-sectors";

// Public Google Maps listing for the group's training centre, not an AED product rating.
// Link to the live reviews; do not present a historical rating as live or invent quotations.
const mapsUrl = "https://www.google.com/maps/search/?api=1&query=JIA%20TRAINER%20CENTER&query_place_id=ChIJRRzxCQmZ4jARC2PCGGwT7YA";
const copy = {
  th: { title: "ทีมงานที่ดูแลได้จริง", note: "ข้อมูลบริษัทจากหน้าเกี่ยวกับเรา", about: "รู้จักเจี่ยรักษา", reviews: "รีวิวศูนย์อบรม JIA TRAINER CENTER บน Google Maps", score: "5.0 / 5 · 221 รีวิว", date: "ตรวจเมื่อ 17 ธ.ค. 2569 · เป็นรีวิวศูนย์อบรม ไม่ใช่คะแนนตัวเครื่อง AED", maps: "อ่านรีวิวล่าสุดบน Google Maps", photoTitle: "หลักฐานจากงานอบรมและการดูแลจริง", photos: ["ฝึก CPR และ AED ภาคปฏิบัติ", "ทีมผู้สอนและการอบรม Instructor", "ระบบติดตามจุดติดตั้ง (ปกปิดข้อมูลลูกค้าแล้ว)"], training: "ดูบริการอบรม", monitor: "ดูระบบตรวจเครื่อง", sectorTitle: "เลือก AED ตามลักษณะพื้นที่", sectorIntro: "เริ่มจากประเภทหน่วยงาน เพื่อวางแผนจุดติดตั้ง การอบรม และงบประมาณ", read: "ดูแนวทางสำหรับองค์กรนี้" },
  en: { title: "A team behind every AED", note: "Company figures from our About page", about: "About JiaAED", reviews: "Google Maps reviews of JIA TRAINER CENTER", score: "5.0 / 5 · 221 reviews", date: "Checked 17 Dec 2026 · Training centre reviews, not AED product ratings", maps: "Read current reviews on Google Maps", photoTitle: "Our training and monitoring in practice", photos: ["Hands-on CPR and AED practice", "Instructor training and team", "Installation monitoring (customer data redacted)"], training: "Explore training", monitor: "Explore device monitoring", sectorTitle: "Choose AEDs for your setting", sectorIntro: "Start with your organisation type to plan installation, training and budget.", read: "Explore this setting" },
  zh: { title: "AED背后的专业团队", note: "企业数据来自关于我们页面", about: "了解JiaAED", reviews: "Google地图上的JIA TRAINER CENTER评价", score: "5.0 / 5 · 221条评价", date: "核查于2026年12月17日 · 为培训中心评价，并非AED产品评分", maps: "在Google地图查看最新评价", photoTitle: "实际培训及监测服务", photos: ["CPR及AED实操培训", "讲师培训与团队", "安装点监测（客户数据已遮盖）"], training: "了解培训", monitor: "了解设备监测", sectorTitle: "按使用场所选择AED", sectorIntro: "从机构类型出发，规划安装位置、培训和预算。", read: "查看本类机构方案" },
};

export function HomeEvidence({ lang, stats }: { lang: Locale; stats: { value: string; label: string }[] }) {
  const t = copy[lang];
  return <section className="market-container market-evidence" aria-labelledby="home-evidence-title">
    <div className="market-evidence-top">
      <div><h2 id="home-evidence-title">{t.title}</h2><p className="market-note">{t.note} · <Link href={localizePath("/about", lang)} className="market-text-link" data-cta="home_evidence_about">{t.about}</Link></p></div>
      <div className="market-review"><p>{t.reviews}</p><strong>{t.score}</strong><p className="market-note">{t.date}</p><a className="market-text-link" href={mapsUrl} target="_blank" rel="noopener noreferrer" data-cta="home_evidence_google_reviews">{t.maps} ↗</a></div>
    </div>
    <dl className="market-stat-grid">{stats.map(s => <div key={s.label}><dt>{s.label}</dt><dd>{s.value}</dd></div>)}</dl>
    <h3>{t.photoTitle}</h3>
    <div className="market-evidence-grid">
      {["/images/training-bls-1.jpg", "/images/training-bls-2.jpg", "/images/primedic-cloud-installs-2026-11-23-redacted.png"].map((src,i) => <figure key={src}>
        <div className={i===2 ? "market-evidence-photo market-evidence-dashboard" : "market-evidence-photo"}><Image src={src} alt={t.photos[i]} fill sizes="(max-width: 700px) 100vw, 33vw" /></div><figcaption>{t.photos[i]}</figcaption>
      </figure>)}
    </div>
    <div className="market-mini-nav"><Link href={localizePath("/training",lang)} data-cta="home_evidence_training">{t.training} ↗</Link><Link href={localizePath("/aed/monitoring",lang)} data-cta="home_evidence_monitoring">{t.monitor} ↗</Link></div>
  </section>;
}

export function HomeSectors({lang}: {lang: Locale}) {
  const t=copy[lang];
  return <section className="market-section" id="sectors"><div className="market-container">
    <div className="market-section-head"><h2>{t.sectorTitle}</h2><p>{t.sectorIntro}</p></div>
    <div className="market-feature-grid">{sectorIds.map(id => {
      const s=sectorCopy(lang,id);
      return <Link className="market-feature" key={id} href={localizePath(sectorPath(id),lang)} data-cta={"home_sector_"+id}><b>{s.short}</b><p>{s.description}</p><span className="market-text-link">{t.read} ↗</span></Link>;
    })}</div>
  </div></section>;
}
