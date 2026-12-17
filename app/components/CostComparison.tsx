"use client";

import { useState } from "react";
import Link from "next/link";
import { comparisonCosts } from "@/lib/aed/cost-comparison";
import { localizePath, type Locale } from "@/lib/i18n/config";
import { money } from "@/lib/i18n/format";

const copy = {
  th: {title:"เทียบงบเช่าและซื้อ AED",intro:"ประมาณค่าใช้จ่ายจากราคาปัจจุบัน เลือกระยะเวลาและจำนวนเครื่อง",years:"ระยะเวลา (ปี)",units:"จำนวนเครื่อง",rent:"เช่า STANDARD · HeartSave Y8 GPS",buy0:"ซื้อขาด HeartSave Y0",buy2:"ซื้อขาด HeartSave Y2",yearly:"ค่าเช่าต่อปี",rentNote:"รวมบริการตามสัญญา STANDARD",buyNote:"เฉพาะราคาเริ่มต้นของเครื่อง ไม่รวมค่าดูแลเพิ่มเติม",note:"ราคาไม่รวม VAT และเงินประกัน · ประมาณการโดยใช้อัตรารายปีปัจจุบันคงที่ ไม่รวมส่วนลดสัญญา 3 ปี · รุ่นและขอบเขตบริการต่างกัน ไม่ใช่การเปรียบเทียบต้นทุนรวมตลอดอายุเครื่อง · ค่าตู้ แบตเตอรี่ แผ่น การอบรมและค่าบำรุงรักษาเพิ่มเติมให้ยืนยันจากใบเสนอราคา",quote:"ขอใบเสนอราคาจริง",terms:"ดูเงื่อนไขเช่า"},
  en: {title:"Compare AED rental and purchase costs",intro:"Estimate costs using current published rates. Choose years and number of units.",years:"Years",units:"Units",rent:"STANDARD rental · HeartSave Y8 GPS",buy0:"Buy HeartSave Y0",buy2:"Buy HeartSave Y2",yearly:"Annual rental",rentNote:"Services under the STANDARD agreement included",buyNote:"Entry device price only; additional care excluded",note:"VAT and deposit excluded. Assumes current annual rates remain constant; excludes three-year contract discounts. Models and services differ; this is not total cost of ownership. Confirm cabinets, batteries, pads, training and maintenance costs in your quotation.",quote:"Request a confirmed quote",terms:"View rental terms"},
  zh: {title:"比较AED租赁与购买预算",intro:"依据当前公示价格估算，请选择年数及设备数量。",years:"年数",units:"设备数量",rent:"STANDARD租赁 · HeartSave Y8 GPS",buy0:"购买HeartSave Y0",buy2:"购买HeartSave Y2",yearly:"年度租金",rentNote:"包含STANDARD协议服务",buyNote:"仅设备起始价格，不含额外维护",note:"不含增值税及押金。按当前年租价格不变估算，不含三年合同折扣。型号和服务范围不同，并非全生命周期成本比较。机柜、电池、电极片、培训及维护费用以报价为准。",quote:"索取确认报价",terms:"查看租赁条款"},
};

export function CostComparison({lang}: {lang:Locale}) {
  const [years,setYears]=useState(3);
  const [units,setUnits]=useState(1);
  const t=copy[lang];
  const costs=comparisonCosts(years,units);
  return <section className="market-section market-section-cream" id="cost-comparison"><div className="market-container">
    <div className="market-section-head"><h2>{t.title}</h2><p>{t.intro}</p></div>
    <div className="market-calc-controls">
      <label>{t.years}<select value={years} onChange={event=>setYears(Number(event.target.value))}>{[1,2,3,4,5].map(y=><option key={y} value={y}>{y}</option>)}</select></label>
      <label>{t.units}<select value={units} onChange={event=>setUnits(Number(event.target.value))}>{Array.from({length:100},(_,i)=>i+1).map(n=><option key={n} value={n}>{n}</option>)}</select></label>
    </div>
    <div className="market-calc-grid" aria-live="polite">
      <article><h3>{t.rent}</h3><strong>{money(costs.rental,lang)}</strong><p>{t.yearly}: {money(costs.annualRent,lang)}</p><p>{t.rentNote}</p></article>
      <article><h3>{t.buy0}</h3><strong>{money(costs.buyY0,lang)}</strong><p>{t.buyNote}</p></article>
      <article><h3>{t.buy2}</h3><strong>{money(costs.buyY2,lang)}</strong><p>{t.buyNote}</p></article>
    </div>
    <p className="market-note">{t.note}</p>
    <div className="market-mini-nav"><Link href={localizePath("/quote",lang)} data-cta="cost_comparison_quote">{t.quote} ↗</Link><Link href={localizePath("/aed/rental",lang)} data-cta="cost_comparison_terms">{t.terms} ↗</Link></div>
  </div></section>;
}
