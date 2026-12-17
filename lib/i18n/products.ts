// Language-aware views of the product / package catalogue. The numbers and structure stay in lib/aed/*; the wording
// comes from the `products` and `packages` dictionaries. With lang "th" every function reproduces the exact Thai
// strings of its data module (pinned by products-pins.test.ts), so Thai pages are unchanged.
import { usesEnglishContent } from "./pick";
import {
  CONSUMABLE_LIFETIME_YEARS,
  primedicModels,
  yuwellGpsAed,
  type PrimedicModelId,
  type PrimedicSpecRow,
} from "@/lib/aed/primedic";
import { RENT_TO_OWN_TERMS, SAFETY_CARE_DEPOSIT, SAFETY_PREMIUM_PRICING, type AcquisitionPackage } from "@/lib/aed/packages";
import { STANDARD_MONTHLY } from "@/lib/aed/rental-prices";
import { subscriptionMatrix, subscriptionTiers, tiersWith } from "@/lib/aed/subscription";
import type { BundlePart } from "@/lib/aed/bundles";
import type { FaqCategory } from "@/lib/aed/faqs";
import type { BrandRegulatory } from "@/lib/aed/regulatory";
import type { Locale } from "./config";
import type { Dictionary } from "./dictionaries/th";
import { money, tpl } from "./format";

type PrimedicRegulatoryLike = Pick<BrandRegulatory, "published" | "fda" | "adLicense" | "pendingNote">;
type P = Dictionary["products"];
type K = Dictionary["packages"];
type Catalog = Dictionary["common"]["catalog"];

/** Index of the "มาตรฐานรับรอง" row in primedicSharedSpecs — the only row whose value depends on the registration gate. */
const STANDARDS_ROW = 2;

/** primedicSharedSpecs in the page language. */
export function sharedSpecs(t: P["specs"], reg: PrimedicRegulatoryLike): { label: string; value: string }[] {
  const vars = { battery: CONSUMABLE_LIFETIME_YEARS.battery, pads: CONSUMABLE_LIFETIME_YEARS.pads };
  return t.shared.map((row, i) => ({
    label: row.label,
    value: i === STANDARDS_ROW && reg.published && reg.fda ? tpl(t.fdaStandards, { fda: reg.fda }) : tpl(row.value, vars),
  }));
}

/** primedicDiffSpecs in the page language (same rows, same order, values derived from primedicModels). */
export function diffSpecRows(t: P["specs"], shared: P["shared"], lang: Locale): PrimedicSpecRow[] {
  const d = t.diff;
  const all = (v: boolean) => ({ "primedic-y0": v, "primedic-y8": v, "primedic-y2": v }) as PrimedicSpecRow["values"];
  const perModel = (f: (m: (typeof primedicModels)[number]) => string) =>
    Object.fromEntries(primedicModels.map((m) => [m.id, f(m)])) as Record<PrimedicModelId, string>;
  return [
    { label: d.shockVoice, values: all(true) },
    { label: d.child, values: all(true) },
    { label: d.feedback, values: { "primedic-y0": "optional", "primedic-y8": d.voiceOnly, "primedic-y2": d.voiceAndScreen } },
    { label: d.live, values: { "primedic-y0": false, "primedic-y8": false, "primedic-y2": true } },
    { label: d.ekg, values: { "primedic-y0": false, "primedic-y8": false, "primedic-y2": true } },
    { label: d.warranty, values: perModel((m) => tpl(shared.years, { n: m.warrantyYears })) },
    { label: d.price, values: perModel((m) => (m.id === "primedic-y8" ? shared.y8Status : money(m.price, lang))) },
  ];
}

/** Trust badges (primedicCertifications) in the page language. */
export function certifications(t: P["certs"], reg: PrimedicRegulatoryLike): { label: string; sub: string }[] {
  return [
    ...(reg.published && reg.fda ? [{ label: t.fda, sub: reg.fda }] : []),
    { label: "ISO 13485", sub: t.isoSub },
    { label: "CE", sub: t.ceSub },
  ];
}

/** "อย. xxx · ฆพ.yyy" in the page language, or the (Thai) pending note while the registration isn't published. */
export function regLineText(t: P["reg"], reg: PrimedicRegulatoryLike): string {
  if (reg.published && reg.fda) {
    return reg.adLicense ? tpl(t.line, { fda: reg.fda, adLicense: reg.adLicense }) : tpl(t.lineFdaOnly, { fda: reg.fda });
  }
  return reg.pendingNote;
}

/** Wording of one acquisition package in the page language (name/href/ids stay in the data module). */
export function packageText(t: K, lang: Locale, pkg: AcquisitionPackage, priceOnRequest: string) {
  const s = t.shared;
  const it: {
    nameLocal: string;
    tagline: string;
    features: string[];
    bestFor: string;
    imageAlt: string;
    priceLabel?: string;
    priceNote?: string;
    deposit?: string;
    badge?: string;
  } = t.items[pkg.id];
  const m = (n: number) => money(n, lang);
  const training = s.training;
  let priceLabel = it.priceLabel ?? "";
  let priceNote = it.priceNote ?? "";
  let deposit: string | null = it.deposit ?? null;
  let features = it.features;

  if (pkg.id === "pkg-care") {
    priceLabel = tpl(priceLabel, { amount: m(STANDARD_MONTHLY) });
    priceNote = tpl(priceNote, { deposit: m(SAFETY_CARE_DEPOSIT) });
    deposit = tpl(deposit ?? "", { deposit: m(SAFETY_CARE_DEPOSIT) });
  } else if (pkg.id === "pkg-premium") {
    const p = SAFETY_PREMIUM_PRICING;
    const gps = yuwellGpsAed.price === null ? priceOnRequest : tpl(s.gpsUnit, { price: m(yuwellGpsAed.price) });
    const vars = { cash: m(p.cash), cabinet: m(p.cashWithCabinet), credit: m(p.credit), gps, training };
    priceLabel = tpl(priceLabel, vars);
    priceNote = tpl(priceNote, vars);
    features = features.map((f) => tpl(f, vars));
  } else {
    const terms = RENT_TO_OWN_TERMS[pkg.id];
    priceLabel = tpl(s.perMonth, { amount: m(terms.monthly) });
    priceNote = tpl(s.rentToOwnNote, { deposit: m(terms.deposit), monthly: m(terms.monthly), months: terms.months });
    deposit = tpl(s.depositNote, { deposit: m(terms.deposit), eligibility: s.eligibility });
    features = features.map((f) => tpl(f, { training, months: terms.months }));
  }

  return {
    nameLocal: it.nameLocal,
    tagline: it.tagline,
    priceLabel,
    priceNote,
    deposit,
    features,
    bestFor: it.bestFor,
    badge: it.badge ?? null,
    imageAlt: it.imageAlt,
  };
}

/** rentVsBuy (lib/aed/subscription.ts) in the page language. */
export function rentVsBuyRows(t: K["rentVsBuy"], lang: Locale) {
  const vars = {
    cash: money(SAFETY_PREMIUM_PRICING.cash, lang),
    credit: money(SAFETY_PREMIUM_PRICING.credit, lang),
    emailTiers: tiersWith("แจ้งเตือนทางอีเมล (Email Alert)"),
  };
  return t.rows.map((r) => ({ dimension: r.dimension, buy: tpl(r.buy, vars), subscribe: tpl(r.subscribe, vars) }));
}

/** packageFaqCategories (lib/aed/faqs.ts) in the page language. */
export function packageFaqs(t: K, productsShared: P["shared"], catalog: Catalog, lang: Locale): FaqCategory[] {
  const trainingRow = subscriptionMatrix.find((r) => r.feature === "อบรมพนักงาน (ครั้ง/ปี)")!;
  const trainingByTier = subscriptionTiers
    .filter((tier) => trainingRow.values[tier.id] !== false)
    .map((tier) => {
      const v = String(trainingRow.values[tier.id]);
      return `${tier.name} ${usesEnglishContent(lang) ? (catalog.matrixValues[v as keyof Catalog["matrixValues"]] ?? v) : v}`;
    })
    .join(" · ");
  const models = primedicModels
    .map((m) => `${m.id.replace("primedic-", "").toUpperCase()} ${tpl(productsShared.years, { n: m.warrantyYears })}`)
    .join(" · ");
  const vars = {
    trainingByTier,
    gpsTiers: tiersWith("HeartSave Y8 GPS ติดตามตำแหน่ง"),
    ownershipNote: t.shared.ownershipNote,
    warranty: tpl(t.faq.warrantyLine, { models, gps: yuwellGpsAed.warrantyYears }),
  };
  return t.faq.categories.map((c) => ({
    category: c.category,
    items: c.items.map((f) => ({ question: f.question, answer: tpl(f.answer, vars) })),
  }));
}

/** Label of a set's part in the page language (the data's own `label` is the Thai text). */
export function bundlePartLabel(
  part: BundlePart,
  t: K["sets"]["parts"],
  accessories: P["accessories"],
  modelName: (id: PrimedicModelId) => string,
): string {
  const r = part.ref;
  switch (r.type) {
    case "machine":
      return tpl(t.machine, { model: modelName(r.model) });
    case "accessory":
      return accessories[r.id as keyof P["accessories"]].name;
    case "online":
      return tpl(t.online, { n: r.seats });
    case "sign":
      return t.sign;
  }
}
