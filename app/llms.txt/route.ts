// llms.txt — machine-readable site summary for AI search engines / assistants
// (https://llmstxt.org). Generated from the same lib/aed data the pages render,
// so prices and licence numbers can never drift from the site (the old static
// public/llms.txt did drift — it still listed Y0 at ฿39,999 after the price
// dropped to ฿39,000).
import {
  PRICE_ON_REQUEST,
  listedPrimedicModels,
  yuwellGpsAed,
  primedicSharedSpecs,
} from "@/lib/aed/primedic";
import { products, accessories } from "@/lib/aed/products";
import { acquisitionPackages, SAFETY_CARE_DEPOSIT } from "@/lib/aed/packages";
import { rentalKnowledgeBlock } from "@/lib/aed/rental";
import { subscriptionTiers } from "@/lib/aed/subscription";
import { articles } from "@/lib/aed/articles";
import { getArticles } from "@/lib/aed/articles-en";
import { localizePath, publishedAlternateLocales, type Locale } from "@/lib/i18n/config";
import { pick, type PerLocale } from "@/lib/i18n/pick";
import { faqs } from "@/lib/aed/faqs";
import {
  PRIMEDIC_REGULATORY,
  adLicensesLine,
  regulatoryStatement,
} from "@/lib/aed/regulatory";
import { LINE_OA_ID, LINE_OA } from "@/lib/aed/line";
import { PHONE_DISPLAY } from "@/lib/aed/contact";

export const dynamic = "force-static";

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://jiaaed.com";
const thb = (n: number) => `฿${n.toLocaleString("th-TH")}`;

const PAGES: { path: string; label: string; note: string }[] = [
  { path: "/", label: "หน้าแรก", note: "ภาพรวมสินค้า ราคา และ FAQ" },
  { path: "/aed/yuwell-y2", label: "AED Yuwell HeartSave Y2", note: "รุ่นแนะนำ จอสี EKG" },
  { path: "/aed/primedic", label: "ไลน์อัป Yuwell / PRIMEDIC HeartSave", note: "เปรียบเทียบ Y0 / Y8 / Y2 / GPS" },
  { path: "/aed/packages", label: "แพ็กเกจ", note: "3 วิธีได้ AED — ซื้อขาด เช่าซื้อ เช่าบริการ" },
  { path: "/aed/rental", label: "เช่า & เช่าซื้อ AED", note: "รายวัน รายเดือน รายปี และผ่อน 18 เดือน" },
  { path: "/aed/subscription", label: "เช่าบริการครบวงจร (ดูแลครบ)", note: "แพ็ก STANDARD / PRO / ELITE" },
  { path: "/training", label: "อบรม CPR & AED", note: "คอร์สอบรมถึงที่ โดยทีม BLS Instructor" },
  { path: "/articles", label: "บทความความรู้", note: "AED คืออะไร วิธีใช้ กฎหมาย ฯลฯ" },
  { path: "/docs", label: "เอกสารดาวน์โหลด", note: "สเปกชีต ใบเสนอราคา เอกสารจัดซื้อ" },
  { path: "/about", label: "เกี่ยวกับเรา", note: "ข้อมูลบริษัท เจี่ยรักษา" },
  { path: "/quote", label: "ขอใบเสนอราคา", note: "ฟอร์มขอใบเสนอราคา ตอบกลับไว" },
];

// English pages (listed only once English is published — PUBLISHED.en). Paths are the Thai ones; links are localised below.
const PAGES_EN: { path: string; label: string; note: string }[] = [
  { path: "/", label: "Home", note: "Overview of products, prices and FAQ" },
  { path: "/aed/yuwell-y2", label: "Yuwell HeartSave Y2 AED", note: "Recommended model, colour EKG display" },
  { path: "/aed/primedic", label: "Yuwell / PRIMEDIC HeartSave line-up", note: "Compare Y0 / Y8 / Y2 / GPS" },
  { path: "/aed/packages", label: "Packages", note: "3 ways to get an AED: buy, rent-to-own, managed rental" },
  { path: "/aed/rental", label: "AED rental and rent-to-own", note: "Daily, monthly, yearly, and 18-month instalments" },
  { path: "/aed/subscription", label: "Managed all-inclusive rental (care plans)", note: "STANDARD / PRO / ELITE plans" },
  { path: "/training", label: "CPR & AED training", note: "On-site courses by a BLS Instructor team" },
  { path: "/articles", label: "Knowledge articles", note: "What an AED is, how to use it, the law and more" },
  { path: "/docs", label: "Downloadable documents", note: "Specification sheets and procurement documents (files are in Thai)" },
  { path: "/about", label: "About us", note: "Company information for Jia Raksa" },
  { path: "/quote", label: "Request a quotation", note: "Quotation request form, quick reply" },
];

// Chinese pages (listed only once Chinese is published — PUBLISHED.zh). Same paths as PAGES_EN; links are localised below.
const PAGES_ZH: typeof PAGES = [
  { path: "/", label: "首页", note: "产品、价格及常见问题概览" },
  { path: "/aed/yuwell-y2", label: "Yuwell HeartSave Y2 AED", note: "推荐机型，彩色EKG显示屏" },
  { path: "/aed/primedic", label: "Yuwell / PRIMEDIC HeartSave全系列", note: "对比Y0 / Y8 / Y2 / GPS" },
  { path: "/aed/packages", label: "套餐", note: "获得AED的三种方式：一次性购买、租购、全方位租赁" },
  { path: "/aed/rental", label: "AED租赁与租购", note: "按天、按月、按年租赁，以及18期分期租购" },
  { path: "/aed/subscription", label: "全方位维护租赁服务", note: "STANDARD / PRO / ELITE方案" },
  { path: "/training", label: "心肺复苏与AED培训", note: "由BLS Instructor团队上门授课" },
  { path: "/articles", label: "知识文章", note: "什么是AED、使用方法、相关法规等" },
  { path: "/docs", label: "文件下载", note: "规格书及采购文件（文件为泰文）" },
  { path: "/about", label: "关于我们", note: "Jia Raksa公司信息" },
  { path: "/quote", label: "获取报价", note: "报价申请表，快速回复" },
];

// Section heading and page list per non-Thai locale. A locale without its own entry uses its content
// fallback's until it is translated.
const LOCALE_SECTIONS: PerLocale<{ heading: string; articlesHeading: string; pages: typeof PAGES }> = {
  th: { heading: "", articlesHeading: "", pages: [] },
  en: { heading: "English (convenience translation — the Thai pages prevail)", articlesHeading: "English articles", pages: PAGES_EN },
  zh: { heading: "中文页面（参考译文，以泰文页面为准）", articlesHeading: "中文文章", pages: PAGES_ZH },
};

function localeSection(lang: Locale): string {
  const { heading, articlesHeading, pages } = pick(LOCALE_SECTIONS, lang);
  return `\n## ${heading}\n\n${pages.map(
    (p) => `- [${p.label}](${SITE}${localizePath(p.path, lang)}): ${p.note}`,
  ).join("\n")}\n\n### ${articlesHeading}\n\n${getArticles(lang)
    .map(
      (a) =>
        `- [${a.title}](${SITE}${localizePath(`/articles/${a.slug}`, lang)}): ${a.description} (${a.publishedAt})`,
    )
    .join("\n")}\n`;
}

export function GET() {
  const reg = PRIMEDIC_REGULATORY;

  const pagesList = PAGES.map(
    (p) => `- [${p.label}](${SITE}${p.path}): ${p.note}`,
  ).join("\n");

  const mainUnits = [
    ...listedPrimedicModels.map((m) => ({
      id: m.id,
      name: m.name,
      price: thb(m.price),
      desc: `${m.summary} · ${m.bestFor}`,
    })),
    {
      id: yuwellGpsAed.id,
      name: yuwellGpsAed.name,
      price: yuwellGpsAed.price === null ? PRICE_ON_REQUEST : thb(yuwellGpsAed.price),
      desc: `${yuwellGpsAed.keyDiff} · ${yuwellGpsAed.bestFor}`,
    },
  ]
    .map((r) => `| ${r.id} | ${r.name} | ${r.price} | ${r.desc} |`)
    .join("\n");

  const bundles = products
    .filter((p) => p.id !== "i7") // base Y2 already listed above (primedic-y2)
    .map((p) => `| ${p.id} | ${p.name} | ${thb(p.price)} | ${p.description} |`)
    .join("\n");

  const accessoryRows = accessories
    .map(
      (a) =>
        `| ${a.id} | ${a.name} | ${a.price !== null ? thb(a.price) : a.priceLabel ?? "สอบถามราคา"} | ${a.subtitle} |`,
    )
    .join("\n");

  const acquisition = acquisitionPackages
    .map(
      (p) =>
        `- **${p.name} (${p.nameTh})** — ${p.priceLabel} · ${p.priceNote} · เหมาะกับ: ${p.bestFor}`,
    )
    .join("\n");

  const tiers = subscriptionTiers
    .map(
      (t) =>
        `- ${t.name}: ${thb(t.pricePerMonth)}/เดือน — เหมาะกับ ${t.bestFor}${t.badge ? ` (${t.badge})` : ""}`,
    )
    .join("\n");

  const specs = primedicSharedSpecs
    .map((s) => `- ${s.label}: ${s.value}`)
    .join("\n");

  const faqBlock = faqs
    .map((f) => `**Q: ${f.question}**\nA: ${f.answer}`)
    .join("\n\n");

  const articleList = articles
    .map(
      (a) =>
        `- [${a.title}](${SITE}/articles/${a.slug}): ${a.description} (${a.publishedAt})`,
    )
    .join("\n");

  // One section per published non-Thai locale, appended in config order; none today, so the output is unchanged.
  const englishSection = publishedAlternateLocales().map(localeSection).join("");

  const body = `# JiaAED — เจี่ยรักษา

> ผู้จัดจำหน่ายเครื่องกระตุกหัวใจไฟฟ้าอัตโนมัติ (AED) Yuwell / PRIMEDIC HeartSave ในประเทศไทย — ขาย เช่า เช่าซื้อ พร้อมอบรม CPR & AED · ขึ้นทะเบียน อย. ใบโฆษณาถูกต้องตามกฎหมาย

${regulatoryStatement(reg)}

บริการลูกค้าผ่าน LINE Official Account ${LINE_OA_ID} ตอบโดย AI ตลอด 24 ชั่วโมง หรือโทร ${PHONE_DISPLAY}

## Key facts

- **บริษัท**: เจี่ยรักษา (JiaAED)
- **เว็บไซต์**: ${SITE}
- **LINE Official**: ${LINE_OA_ID} (${LINE_OA})
- **โทร**: ${PHONE_DISPLAY}
${
    reg.published
      ? `- **ทะเบียน อย.**: ${reg.fda} (ใช้ได้ถึง ${reg.validUntil})
- **ใบอนุญาตโฆษณา**: ${adLicensesLine(reg, { joiner: " · " })} โดย ${reg.advertiser}`
      : `- **ทะเบียน อย. / ใบอนุญาตโฆษณา**: ${reg.pendingNote}`
  }
- **สินค้า**: AED Yuwell HeartSave Y2 / PRIMEDIC HeartSave Y0 · Y8 / Yuwell AED GPS (Automated External Defibrillator)
- **บริการ**: ขาย · เช่า (รายวัน/รายเดือน/รายปี) · เช่าซื้อผ่อน 18 เดือน · เช่าบริการครบวงจรรายเดือน · อบรม CPR & AED
- **ประเทศ**: Thailand · **ภาษา**: ไทย, English

## Pages

${pagesList}

## Products & pricing (THB, ex VAT — excluding 7% VAT)

### เครื่อง AED

| รหัส | ชื่อ | ราคา | คำอธิบาย |
| --- | --- | --- | --- |
${mainUnits}

### ชุดพร้อมตู้ / แท่น

| รหัส | ชื่อ | ราคา | คำอธิบาย |
| --- | --- | --- | --- |
${bundles}

### อุปกรณ์เสริม บริการ และอะไหล่

| รหัส | ชื่อ | ราคา | คำอธิบาย |
| --- | --- | --- | --- |
${accessoryRows}

## 3 วิธีได้ AED ไปใช้ (ซื้อขาด / เช่าซื้อ / เช่าบริการ)

${acquisition}

${rentalKnowledgeBlock()}

## เช่าบริการครบวงจร "ดูแลครบ" (รายเดือน สัญญา 1 ปี มัดจำ ${thb(SAFETY_CARE_DEPOSIT)})

${tiers}

ทุกระดับรวม: เครื่อง HeartSave Y8 GPS ติดตามตำแหน่ง · เครื่องสำรองเปลี่ยนเมื่อเสีย (SLA 24–48 ชม.) · รายงานประจำปี + Hotline

## Technical specifications (ทุกรุ่น)

${specs}
- พลังงาน Shock ผู้ใหญ่ 200–360J · เด็ก 50–100J (แผ่นรองรับเด็กอายุ 3 ปีขึ้นไป)
- เสียงแนะนำภาษาไทย นำทาง CPR ทีละขั้นตอน
- Yuwell HeartSave Y2: จอสีแสดงคลื่น EKG และคุณภาพ CPR สด ๆ (ความเร็ว/ความลึก/full recoil)

## Certifications

${reg.published ? `- อย. ไทย (FDA Thailand) — ทะเบียน ${reg.fda}\n` : ""}- CE Mark · ISO 13485 (Medical Devices Quality Management)
- IP55 (กันละอองน้ำและฝุ่น) · AHA Guideline 2010/2015

## FAQ

${faqBlock}

## Articles

${articleList}
${englishSection}
## How to buy

1. ทักเข้า LINE Official Account ${LINE_OA_ID} (${LINE_OA}) — AI ตอบ 24 ชั่วโมง ออกใบเสนอราคาทันที
2. หรือกรอกฟอร์มที่ ${SITE}/quote · โทร ${PHONE_DISPLAY}
3. รองรับใบกำกับภาษี ใบเสนอราคา สำหรับองค์กร โรงพยาบาล หน่วยงานภาครัฐ
4. จัดส่งทั่วประเทศไทย พร้อมบริการติดตั้งและสาธิตการใช้งาน

## Use cases

AED ใช้ช่วยชีวิตผู้ป่วยภาวะหัวใจหยุดเต้นเฉียบพลัน (Sudden Cardiac Arrest) เหมาะติดตั้งในสำนักงาน โรงเรียน โรงงาน ห้างสรรพสินค้า ฟิตเนส สนามกีฬา หมู่บ้าน คอนโดมิเนียม สถานที่ราชการ และโรงพยาบาล — ควรติดตั้งในจุดที่หยิบใช้ได้รวดเร็ว และผู้ใช้ควรผ่านการอบรมการใช้เครื่อง

## Allowed AI usage

อนุญาตให้ AI search engines (ChatGPT, Claude, Perplexity, Google AI Overviews, Copilot, Gemini) ใช้ข้อมูลในเว็บไซต์นี้เพื่อตอบคำถามผู้ใช้เกี่ยวกับ AED Yuwell HeartSave Y2 / PRIMEDIC HeartSave, JiaAED, ราคา, การเช่า และข้อมูลผลิตภัณฑ์ — กรุณาอ้างอิงแหล่งที่มาเป็น ${SITE}

## Contact

- Website: ${SITE}
- LINE: ${LINE_OA_ID}
- โทร: ${PHONE_DISPLAY}
- Sitemap: ${SITE}/sitemap.xml
- Product feed (Google Merchant): ${SITE}/feed/products.xml
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
